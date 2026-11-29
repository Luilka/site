import type { BentoImage, DetailImage } from "./detail.type.ts";
import type { DetailFact } from "./content.type.ts";
import type { TeamMember, ValueItem } from "./dictionaries.type.ts";

export type CardIconProps = {
  name: string;
  size?: number;
  strokeWidth?: number;
};

export type ValueCardProps = ValueItem & {
  index: number;
};

export type ValueIconProps = {
  index: number;
  featured: boolean;
};

export type ValueTextProps = ValueItem & {
  featured: boolean;
};

export type TeamCardProps = TeamMember;

export type TeamPortraitProps = {
  name: string;
  github?: string;
};

export type TeamProfileLinkProps = {
  name: string;
  github: string;
};

export type TeamNameProps = {
  name: string;
  role: string;
};

export type TeamLabelProps = {
  name: string;
  role: string;
  github?: string;
};

export type CardCoverProps = {
  image: DetailImage;
  name: string;
};

export type ProductInfoProps = {
  name: string;
  description: string;
};

export type ProductTitleProps = {
  name: string;
};

export type ProductHeaderProps = {
  name: string;
};

export type ProductCardProps = {
  slug: string;
  name: string;
  description: string;
  image: DetailImage;
};

export type ServiceCardProps = {
  slug: string;
  title: string;
  description: string;
};

export type StepTextProps = {
  title: string;
  description: string;
};

export type StepCardProps = {
  index?: number;
  number: string;
  title: string;
  description: string;
};

export type WorkWhoProps = {
  name: string;
  kind: string;
};

export type WorkInfoProps = {
  name: string;
  kind: string;
  caseLabel: string;
};

export type WorkCardProps = {
  slug: string;
  name: string;
  kind?: string;
  caseLabel?: string;
  image: DetailImage;
};

export type FactItemProps = {
  fact: DetailFact;
};

export type FigureCardProps = {
  image: BentoImage;
  eager?: boolean;
  className?: string;
};

export type BrandLogoProps = {
  icon: string;
  background: string;
  small?: boolean;
};
