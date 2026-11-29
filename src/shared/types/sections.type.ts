import type { DetailFact, DetailSection, DetailStage } from "./content.type.ts";
import type { AboutImages, FilmCopy, InfoCard, PageIntro, TeamCopy, TeamMember, ValueItem, ValuesCopy } from "./dictionaries.type.ts";
import type { DetailPreview, CaptionedImage, BentoImage, HeroShape, DetailCover, DetailImage, DetailNext, DetailKind, DetailModel, DetailRouteProps } from "./detail.type.ts";
import type { SectionProps } from "./section-props.type.ts";
import type { SectionAction } from "./dictionaries.type.ts";
import type { Href } from "@/shared/ui/links.tsx";
import type { ReactNode, RefObject } from "react";

export type BandProps = {
  children: ReactNode;
  className?: string;
};

export type AboutHeroProps = PageIntro & {
  image: DetailImage;
};

export type FilmSectionProps = {
  title: string;
  description: string;
  film: FilmCopy;
};

export type FilmPlayerProps = {
  title: string;
  film: FilmCopy;
};

export type FilmTranscriptProps = {
  film: FilmCopy;
};

export type MissionSectionProps = {
  title: string;
  paragraphs: readonly string[];
  images: AboutImages;
};

export type MissionDetailsProps = {
  images: AboutImages;
};

export type ValuesSectionProps = ValuesCopy;

export type ValueGridProps = {
  items: readonly ValueItem[];
};

export type TeamSectionProps = TeamCopy;

export type TeamGridProps = {
  members: readonly TeamMember[];
};

export type AboutTextProps = {
  title?: string;
  paragraphs: readonly string[];
  action?: SectionAction;
};

export type AboutArtProps = {
  image: DetailImage;
};

export type AboutSectionProps = {
  id?: string;
  title?: string;
  paragraphs: readonly string[];
  action?: SectionAction;
  image: DetailImage;
};

export type InfoCardBodyProps = {
  title: string;
  meta: string;
  description: string;
};

export type InfoCardProps = {
  title: string;
  meta: string;
  description: string;
  href?: Href;
};

export type InfoSectionProps = SectionProps & {
  items: readonly InfoCard[];
  detail?: DetailKind;
};

export type ProcessSectionProps = {
  id?: string;
};

export type HeadingTextProps = {
  title: string;
  description?: string;
};

export type SectionHeadingProps = {
  title?: string;
  description?: string;
  action?: SectionAction;
};

export type CardGridProps<T> = {
  className: string;
  items: readonly T[];
  getKey: (item: T) => string;
  render: (item: T) => ReactNode;
};

export type CollectionSectionProps<T> = SectionProps & {
  className: string;
  gridClassName: string;
  items: readonly T[];
  getKey: (item: T) => string;
  render: (item: T) => ReactNode;
};

export type DetailBackLinkProps = {
  detail: DetailModel;
};

export type DetailMediaProps = {
  cover: DetailCover;
};

export type DetailBodyProps = {
  detail: DetailModel;
};

export type DetailPageProps = {
  detail: DetailModel;
};

export type DetailRouteViewProps = DetailRouteProps & {
  kind: DetailKind;
};

export type ParagraphsProps = {
  items: readonly string[];
};

export type PointsProps = {
  items: readonly string[];
};

export type InfoBlockProps = {
  section: DetailSection;
};

export type DetailAboutProps = {
  sections: readonly DetailSection[];
};

export type HeroShapesProps = {
  shapes: readonly HeroShape[];
};

export type DetailFactsProps = {
  facts: readonly DetailFact[];
};

export type NextDetailProps = {
  next: DetailNext;
};

export type StagePanelProps = {
  group: DetailStage;
  images: readonly BentoImage[];
};

export type StageSectionProps = {
  id: string;
  label: string;
  children: ReactNode;
};

export type StageImagesProps = {
  images: readonly BentoImage[];
};

export type StageIndexItem = {
  id: string;
  label: string;
};

export type DetailIndexProps = {
  groups: readonly DetailStage[];
};

export type StageListProps = {
  groups: readonly DetailStage[];
  gallery: readonly CaptionedImage[];
};

export type DetailIndexLinkProps = {
  item: StageIndexItem;
  active: boolean;
};

export type CarouselState = {
  track: RefObject<HTMLDivElement | null>;
  index: number;
  go: (to: number) => void;
  onScroll: () => void;
};

export type CarouselControlsProps = {
  carousel: CarouselState;
  count: number;
};

export type CarouselSlideProps = {
  image: BentoImage;
  position: number;
  count: number;
};

export type CarouselTrackProps = {
  images: readonly BentoImage[];
  carousel: CarouselState;
};

export type DetailSiteLinkProps = {
  site: string;
};

export type NextPreviewProps = {
  preview: DetailPreview;
};
