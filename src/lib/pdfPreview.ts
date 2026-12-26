import { asset } from "./asset";

type PdfViewport = {
  width: number;
  height: number;
};

type PdfRenderTask = {
  promise: Promise<void>;
};

type PdfPage = {
  getViewport(params: { scale: number }): PdfViewport;
  render(params: {
    canvasContext: CanvasRenderingContext2D;
    viewport: PdfViewport;
  }): PdfRenderTask;
  cleanup?(): void;
};

type PdfDocument = {
  numPages: number;
  getPage(pageNumber: number): Promise<PdfPage>;
};

type PdfLoadingTask = {
  promise: Promise<PdfDocument>;
  destroy(): Promise<void>;
  onPassword?: (callback: () => void) => void;
};

type PdfJsModule = {
  GlobalWorkerOptions: { workerSrc: string };
  getDocument(source: Record<string, unknown>): PdfLoadingTask;
};

export type PdfPreview = {
  pages: string[];
  aspect: number;
  pageCount: number;
};

const MAX_PREVIEW_PAGES = 12;
const MAX_DIMENSION = 1800;

async function importPdfJs(): Promise<PdfJsModule> {
  const moduleUrl = asset("/vendor/pdfjs/legacy/build/pdf.min.mjs");
  return (await import(
    /* webpackIgnore: true */ /* turbopackIgnore: true */ moduleUrl
  )) as PdfJsModule;
}

/**
 * Lazily render a PDF (from a single PDF URL) into page images for preview.
 * Called only when the CV preview is opened. Throws on failure so callers can
 * fall back to the legacy preview images or a text message.
 */
export async function loadPdfPreview(url: string): Promise<PdfPreview> {
  if (!url) throw new Error("Missing PDF URL");

  const pdfjs = await importPdfJs();
  pdfjs.GlobalWorkerOptions.workerSrc = asset(
    "/vendor/pdfjs/legacy/build/pdf.worker.min.mjs",
  );

  const task = pdfjs.getDocument({
    url,
    isEvalSupported: false,
  });

  // Encrypted PDFs are not supported; reject instead of hanging.
  task.onPassword = () => {
    void task.destroy().catch(() => undefined);
  };

  const pdf = await task.promise;

  try {
    const pageCount = Math.min(
      Math.max(0, pdf.numPages),
      MAX_PREVIEW_PAGES,
    );
    if (pageCount === 0) throw new Error("Empty PDF");

    const pages: string[] = [];
    let aspect = 0;

    for (let pageNumber = 1; pageNumber <= pageCount; pageNumber += 1) {
      const page = await pdf.getPage(pageNumber);
      const baseViewport = page.getViewport({ scale: 1 });
      if (pageNumber === 1 && baseViewport.height > 0) {
        aspect = baseViewport.width / baseViewport.height;
      }

      const scale = Math.min(
        4,
        MAX_DIMENSION / Math.max(baseViewport.width, baseViewport.height),
      );
      const viewport = page.getViewport({ scale });

      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.ceil(viewport.width));
      canvas.height = Math.max(1, Math.ceil(viewport.height));

      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas 2D context unavailable");

      context.fillStyle = "#ffffff";
      context.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({ canvasContext: context, viewport }).promise;
      pages.push(canvas.toDataURL("image/png"));
      page.cleanup?.();
    }

    return { pages, aspect, pageCount: pdf.numPages };
  } finally {
    await task.destroy().catch(() => undefined);
  }
}
