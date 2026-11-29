import type { DetailFact, DetailSection } from "./content.type.ts";
import type { PageHref } from "./site.type.ts";

export type DetailKind = "blog" | "work" | "products" | "services";

export type DetailRouteProps = {
  lang?: string;
  slug?: string;
};

export type DetailImage = {
  src: string;
  width: number;
  height: number;
};

export type DetailCover = DetailImage & {
  name: string;
};

export type CaptionedImage = DetailImage & {
  caption?: string;
};

export type DetailPreview = BrandFields & {
  description: string;
};

export type DetailNext = {
  label: string;
  title: string;
  href: string;
  preview: DetailPreview;
};

export type DetailModel = {
  brand?: string;
  site?: string;
  tone?: string;
  edge?: string;
  icon?: string;
  ink?: string;
  iconBackground?: string;
  shapes: readonly HeroShape[];
  facts: readonly DetailFact[];
  sections: readonly DetailSection[];
  eyebrow: string;
  title: string;
  description: string;
  cover?: DetailCover;
  gallery: readonly CaptionedImage[];
  next: DetailNext | null;
  backHref: PageHref;
  backLabel: string;
};

export type DetailSlugs = Record<DetailKind, readonly string[]>;

export type BentoImage = CaptionedImage & {
  name?: string;
};

export type HeroShape = {
  color: string;
  left: number;
  top: number;
  size: number;
  radius: string;
  rotate: number;
};

export type BrandFields = Pick<DetailModel, "brand" | "tone" | "edge" | "shapes" | "icon" | "iconBackground" | "ink">;
