/**
 * Brand settings for this store. Change the name, tagline and page photos here.
 * Colours live in app/globals.css (the @theme tokens). Product photos: data/photos.json.
 */
import photos from "@data/photos.json";

type PhotoKey = keyof typeof photos.photos;

const url = (key: string, params: string) =>
  `https://images.unsplash.com/${photos.photos[key as PhotoKey].id}${params}`;

export const BRAND = {
  /** Short name used in the wordmark and the assistant */
  name: "Northline",
  /** Second line of the wordmark */
  descriptor: "Moto Gear",
  /** Full name for titles and metadata */
  fullName: "Northline Moto Gear",
  assistantName: "Ask Northline",
  /** Browser tab title */
  siteTitle: "Northline Moto Gear (demo)",
  description: "Concept store for riding gear, apparel and accessories with an AI gear guide. Demo only - fictional products and prices.",
  photoCredit: "Photos: Unsplash (free licence)",
} as const;

/** Page photos (hero, banners, category tiles). Keys come from data/photos.json. */
export const ART = {
  hero: url(photos.site.hero, "?w=2000&h=1125&fit=crop&q=75&auto=format"),
  story: url(photos.site.story, "?w=1200&h=900&fit=crop&q=75&auto=format"),
  monsoon: url(photos.site.monsoon, "?w=1600&h=600&fit=crop&q=70&auto=format"),
  assistant: url(photos.site.assistant, "?w=1200&h=420&fit=crop&q=70&auto=format"),
  tile: (category: string) => {
    const key = (photos.site.tiles as Record<string, string>)[category];
    return key ? url(key, "?w=700&h=700&fit=crop&q=70&auto=format") : "/art/story.svg";
  },
};
