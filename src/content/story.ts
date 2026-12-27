import storyData from "./data/story.json";
import { asRecord, records, text, number } from "./normalize";

const raw = asRecord(storyData);
const rawQuote = asRecord(raw.quote);

export type GalleryImage = {
  src: string;
  alt: string;
  ratio: string;
  caption: string;
};

export type MarqueeImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export const quote = {
  text: text(rawQuote.text),
  attribution: text(rawQuote.attribution),
  eyebrow: text(rawQuote.eyebrow, "Quote"),
  label: text(rawQuote.label, "Quote"),
};

export const gallery: GalleryImage[] = records(raw.gallery)
  .map((item): GalleryImage => ({
    src: text(item.src),
    alt: text(item.alt, "Portfolio gallery image"),
    ratio: text(item.ratio, "landscape"),
    caption: text(item.caption, text(item.alt)),
  }))
  .filter((item) => item.src !== "");

export const imageMarquee: MarqueeImage[] = records(raw.imageMarquee)
  .map((item): MarqueeImage => ({
    src: text(item.src),
    alt: text(item.alt, "Portfolio image"),
    width: Math.max(1, number(item.width, 480)),
    height: Math.max(1, number(item.height, 600)),
  }))
  .filter((item) => item.src !== "");
