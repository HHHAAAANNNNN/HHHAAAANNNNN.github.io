// Resolver aset gambar yang berada di folder `content/images`.
// Path di JSON relatif terhadap folder `content/`, mis. "images/projects/foo.svg".
// Vite akan memproses file gambar tersebut saat build (hash + optimasi URL).

const contentAssets = import.meta.glob("../../content/images/**/*", {
  eager: true,
  query: "?url",
  import: "default",
});

export function assetUrl(path) {
  if (!path) return "";
  if (/^(https?:)?\/\//.test(path) || path.startsWith("/") || path.startsWith("data:")) {
    return path;
  }

  const key = `../../content/${path.replace(/^\.?\//, "")}`;
  return contentAssets[key] ?? path;
}
