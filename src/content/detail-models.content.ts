import { dictionaries } from "@/shared/i18n/dictionaries.i18n.ts";
import type { DetailImage, DetailKind, DetailModel, DetailSlugs, DetailSpec, Dictionary, Language, RawDetail } from "@/shared/types";
import { detailTexts } from "./detail-texts.content.ts";
import { coverName } from "@/shared/utils/cover-name.util.ts";
import { brandEdge, brandGradient, brandInk, brandLight, brandShades } from "@/shared/utils/brand-shades.util.ts";
import { mixWhite, readableInk } from "@/shared/utils/contrast.util.ts";
import { heroShapes } from "@/shared/utils/hero-shapes.util.ts";
import { detailHref } from "@/shared/utils/detail-href.util.ts";
import brandSource from "./brand-colors.json";
import iconSource from "./brand-icons.json";
import imageSource from "./images.json";
import slugSource from "./details.json";

export const detailSlugs: DetailSlugs = slugSource;

const SPECS: Record<DetailKind, DetailSpec> = {
  blog: {
    page: "blog",
    backHref: "/blog",
    entries: (c) => c.posts.map((p) => ({ slug: p.slug, title: p.title, description: p.description, eyebrow: p.meta })),
  },
  work: {
    page: "works",
    backHref: "/works",
    entries: (c) => c.works.map((w) => ({ slug: w.slug, title: w.name, description: w.kind, image: w.image })),
  },
  products: {
    page: "products",
    backHref: "/products",
    entries: (c) => c.products.map((p) => ({ slug: p.slug, title: p.name, description: p.description, image: p.image })),
  },
  services: {
    page: "services",
    backHref: "/services",
    entries: (c) => c.services.map((s) => ({ slug: s.slug, title: s.title, description: s.description })),
  },
};

function toCover(kind: DetailKind, raw: RawDetail): DetailModel["cover"] {
  return raw.image ? { ...raw.image, name: coverName(kind, raw.slug) } : undefined;
}

function galleryOf(kind: DetailKind, slug: string, captions: Readonly<Record<string, string>> = {}): DetailModel["gallery"] {
  const gallery = imageSource.gallery as Partial<Record<DetailKind, Record<string, DetailImage[]>>>;
  return (gallery[kind]?.[slug] ?? []).map((image) => ({ ...image, caption: captions[image.src] }));
}

function nextOf(content: Dictionary, kind: DetailKind, slug: string): DetailModel["next"] {
  const entries = SPECS[kind].entries(content);
  const following = entries[(entries.findIndex((entry) => entry.slug === slug) + 1) % entries.length];
  if (!following || following.slug === slug) return null;
  return { label: content.detailNext[kind], title: following.title, href: detailHref(kind, following.slug), cover: following.image };
}

function brandOf(kind: DetailKind, slug: string): string | undefined {
  const brands = brandSource as Partial<Record<DetailKind, Record<string, string>>>;
  return brands[kind]?.[slug];
}

function iconOf(kind: DetailKind, slug: string): string | undefined {
  const icons = iconSource as Partial<Record<DetailKind, Record<string, string>>>;
  return icons[kind]?.[slug];
}

function inkOn(brand: string, tone: string, colors: readonly string[]): string {
  const surfaces = [tone, ...colors].map((color) => mixWhite(color, 0.15));
  return readableInk(surfaces, [brandInk(brand), "#ffffff"]);
}

type BrandFields = Pick<DetailModel, "brand" | "tone" | "edge" | "shapes" | "icon" | "iconBackground" | "ink">;

function brandFields(kind: DetailKind, slug: string, title: string): BrandFields {
  const brand = brandOf(kind, slug);
  if (!brand) return { shapes: [] };
  const [tone, colors] = [brandLight(brand), brandShades(brand)];
  const look = { tone, edge: brandEdge(brand), iconBackground: brandGradient(brand), ink: inkOn(brand, tone, colors) };
  return { brand, ...look, icon: iconOf(kind, slug), shapes: heroShapes(title, colors) };
}

function toModel(language: Language, content: Dictionary, kind: DetailKind, raw: RawDetail): DetailModel {
  const spec = SPECS[kind];
  const page = content.pages[spec.page];
  const { title, description } = raw;
  const text = detailTexts(language, kind, raw.slug);
  const base = { eyebrow: raw.eyebrow ?? page.eyebrow, title, description, cover: toCover(kind, raw) };
  const story = { facts: text?.facts ?? [], sections: text?.sections ?? [], gallery: galleryOf(kind, raw.slug, text?.captions) };
  return { ...base, ...story, ...brandFields(kind, raw.slug, title), next: nextOf(content, kind, raw.slug), backHref: spec.backHref, backLabel: page.title };
}

export function isKnownDetailSlug(kind: DetailKind, slug: string | undefined): slug is string {
  return typeof slug === "string" && detailSlugs[kind].includes(slug);
}

export function findDetail(language: Language, kind: DetailKind, slug: string): DetailModel | null {
  const content = dictionaries[language];
  const raw = SPECS[kind].entries(content).find((entry) => entry.slug === slug);
  return raw ? toModel(language, content, kind, raw) : null;
}
