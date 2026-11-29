import type { CSSProperties } from "react";
import { Container } from "@/shared/ui/containers.tsx";
import { ActionLink, Breadcrumb, ContactButton, ContactPanel, PageLead, PageTitle, NotFoundPanel } from "@/components/patterns.tsx";
import type { SectionProps } from "@/shared/types/section-props.type.ts";
import { infoHref } from "@/shared/utils/info-href.util.ts";
import type { BentoImage, AboutArtProps, StagePanelProps, StageSectionProps, StageImagesProps, DetailIndexProps, DetailIndexLinkProps, StageListProps, DetailSiteLinkProps, NextPreviewProps, CarouselControlsProps, CarouselSlideProps, CarouselTrackProps, InfoBlockProps, DetailAboutProps, DetailFactsProps, HeroShapesProps, NextDetailProps, ParagraphsProps, PointsProps, AboutHeroProps, FilmPlayerProps, FilmSectionProps, FilmTranscriptProps, AboutSectionProps, AboutTextProps, BandProps, CardGridProps, CollectionSectionProps, DetailBackLinkProps, DetailBodyProps, DetailPageProps, DetailRouteViewProps, HeadingTextProps, InfoCard, InfoCardBodyProps, InfoCardProps, InfoSectionProps, MissionDetailsProps, MissionSectionProps, ProcessSectionProps, SectionHeadingProps, TeamGridProps, TeamSectionProps, ValueGridProps, ValuesSectionProps } from "@/shared/types";
import { buttonClasses } from "@/shared/ui/buttons.tsx";
import { Link } from "@/shared/ui/links.tsx";
import type { Href } from "@/shared/ui/links.tsx";
import { Card } from "@/shared/ui/cards.tsx";
import { Picture } from "@/shared/ui/images.tsx";
import { groupByStage } from "@/shared/utils/group-by-stage.util.ts";
import { arePhoneScreens } from "@/shared/utils/image-shape.util.ts";
import { spreadImages } from "@/shared/utils/spread-images.util.ts";
import { useCarousel } from "@/shared/hooks/use-carousel.hook.ts";
import { useActiveSection } from "@/shared/hooks/use-active-section.hook.ts";
import { FigureCard, BrandLogo, FactItem, StepCard, ProductCard, ServiceCard, TeamCard, ValueCard, WorkCard } from "@/components/cards.tsx";
import { useContent } from "@/shared/i18n";
import { Badge } from "@/shared/ui/badges.tsx";
import { Fragment } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useDetail } from "@/shared/hooks/use-detail.hook.ts";

const LIST_SPACING = "pt-0 pb-20 has-[h2]:pt-20";
const SHOWCASE_SPACING = "pt-0 pb-[90px] has-[h2]:pt-[80px]";
const STACK = "max-[1000px]:grid-cols-[1fr_1fr] max-[640px]:grid-cols-[1fr]";
const INFO_CARD = "min-w-0 p-[1.5rem] border border-[color-mix(in_srgb,var(--text)_12%,var(--paper))] rounded-[1.125rem] bg-paper";
const INFO_TITLE = "mt-3 mb-2 text-(length:--text-xl)";
const INFO_TEXT = "text-sm text-muted leading-[1.6]";
const BAND = "py-[clamp(2.5rem,6vw,5rem)]";
const SPLIT = "grid grid-cols-2 items-center gap-16 max-[1000px]:grid-cols-[1fr] max-[1000px]:gap-10";
const ROUNDED = "rounded-[28px]";
const MISSION_TEXT = "mt-5 text-(length:--text-base) text-muted leading-[1.6]";
const VALUE_GRID = "mt-16 grid grid-cols-1 gap-4 min-[641px]:grid-cols-2 min-[1001px]:grid-cols-3 min-[1001px]:auto-rows-[minmax(16.5rem,auto)]";
const TEAM_GRID = "mt-16 grid grid-cols-3 gap-4 max-[1000px]:grid-cols-2 max-[640px]:grid-cols-1";

function AboutArt({ image }: AboutArtProps) {
  return (
    <div className="relative min-h-[400px] overflow-hidden rounded-[22px] bg-gray">
      <Picture className="absolute inset-0 size-full" image={image} />
    </div>
  );
}

function AboutText({ title, paragraphs, action }: AboutTextProps) {
  return (
    <div className="flex flex-col justify-center">
      {title ? <h2 className="text-(length:--text-2xl) font-semibold mb-[28px]">{title}</h2> : null}
      {paragraphs.map((paragraph) => <p key={paragraph} className="text-(length:--text-base) text-muted leading-[1.6] mb-[22px] max-w-[520px]">{paragraph}</p>)}
      {action ? <ActionLink action={action} className="w-fit" /> : null}
    </div>
  );
}

export function AboutSection({ id, image, ...text }: AboutSectionProps) {
  return (
    <section className="pt-[12px] pb-[90px]" id={id}>
      <Container className="grid items-stretch grid-cols-[540px_1fr] gap-[64px] max-[1000px]:grid-cols-[1fr]">
        <AboutArt image={image} />
        <AboutText {...text} />
      </Container>
    </section>
  );
}

function InfoCardBody({ title, meta, description }: InfoCardBodyProps) {
  return (
    <>
      <Badge>{meta}</Badge>
      <h3 className={INFO_TITLE}>{title}</h3>
      <p className={INFO_TEXT}>{description}</p>
    </>
  );
}

function InfoCard({ href, ...copy }: InfoCardProps) {
  if (!href) return <Card className={INFO_CARD}><InfoCardBody {...copy} /></Card>;
  return <Link className={INFO_CARD} href={href}><InfoCardBody {...copy} /></Link>;
}

export function InfoSection({ items, detail, ...section }: InfoSectionProps) {
  return (
    <CollectionSection {...section} className={LIST_SPACING} gridClassName={`not-first:mt-10 grid grid-cols-3 gap-4 ${STACK}`} items={items}
      getKey={(item) => item.title} render={(item) => <InfoCard {...item} href={infoHref(detail, item)} />} />
  );
}

export function ProcessSection({ id }: ProcessSectionProps) {
  const { steps } = useContent();
  return (
    <section className="pt-[70px] pb-[20px]" id={id}>
      <Container className={`grid grid-cols-4 gap-4 ${STACK}`}>
        {steps.map((step, index) => <StepCard key={step.number} {...step} index={index} />)}
      </Container>
    </section>
  );
}

function Band({ children, className }: BandProps) {
  return (
    <section className={BAND}>
      <Container className={className}>{children}</Container>
    </section>
  );
}

export function AboutHero({ eyebrow, title, description, image }: AboutHeroProps) {
  return (
    <section className="pt-[clamp(3rem,7vw,5rem)] pb-[clamp(2rem,5vw,3.5rem)]">
      <Container className={SPLIT}>
        <div><Breadcrumb current={eyebrow} /><PageTitle className="mt-8">{title}</PageTitle><PageLead>{description}</PageLead></div>
        <Picture className={ROUNDED} image={image} loading="eager" fetchPriority="high" />
      </Container>
    </section>
  );
}

function MissionDetails({ images }: MissionDetailsProps) {
  return (
    <div className="mt-8 grid grid-cols-2 gap-4">
      <Picture className={ROUNDED} image={images.detailA} />
      <Picture className={ROUNDED} image={images.detailB} />
    </div>
  );
}

function MissionCopy({ title, paragraphs, images }: MissionSectionProps) {
  return (
    <div>
      <h2 className="text-(length:--text-2xl) font-semibold">{title}</h2>
      {paragraphs.map((paragraph) => <p key={paragraph} className={MISSION_TEXT}>{paragraph}</p>)}
      <MissionDetails images={images} />
    </div>
  );
}

export function MissionSection(props: MissionSectionProps) {
  return (
    <Band className={SPLIT}>
      <MissionCopy {...props} />
      <Picture className={`${ROUNDED} min-[1001px]:order-first`} image={props.images.mission} />
    </Band>
  );
}

function ValueGrid({ items }: ValueGridProps) {
  return (
    <div className={VALUE_GRID}>
      {items.map((item, index) => <ValueCard key={item.title} {...item} index={index} />)}
    </div>
  );
}

function FilmPlayer({ title, film }: FilmPlayerProps) {
  const track = film.captions;
  return (
    <video className="mt-10 aspect-video w-full rounded-[28px] bg-night" controls preload="none" playsInline poster={film.poster} aria-label={title}>
      <source src={film.src} type="video/mp4" />
      {track && <track kind="captions" src={track.src} srcLang={track.lang} label={track.label} default />}
    </video>
  );
}

function FilmTranscript({ film }: FilmTranscriptProps) {
  return (
    <details className="mt-6 max-w-[44rem] text-muted">
      <summary className="cursor-pointer py-2 font-medium text-text">{film.transcriptLabel}</summary>
      {film.transcript.map((line) => <p key={line} className="mt-3 leading-[1.6]">{line}</p>)}
    </details>
  );
}

export function FilmSection({ title, description, film }: FilmSectionProps) {
  return (
    <Band>
      <HeadingText title={title} description={description} />
      <FilmPlayer title={title} film={film} />
      <p className="mt-4 text-(length:--text-sm) text-muted">{film.note}</p>
      <FilmTranscript film={film} />
    </Band>
  );
}

export function ValuesSection({ title, description, items }: ValuesSectionProps) {
  if (items.length === 0) return null;
  return (
    <Band>
      <HeadingText title={title} description={description} />
      <ValueGrid items={items} />
    </Band>
  );
}

function TeamGrid({ members }: TeamGridProps) {
  return (
    <div className={TEAM_GRID}>
      {members.map((member) => <TeamCard key={member.name} {...member} />)}
    </div>
  );
}

export function TeamSection({ title, description, members }: TeamSectionProps) {
  if (members.length === 0) return null;
  return (
    <Band>
      <HeadingText title={title} description={description} />
      <TeamGrid members={members} />
    </Band>
  );
}

export function ProductsSection(props: SectionProps) {
  const { products } = useContent();
  return (
    <CollectionSection {...props} className={SHOWCASE_SPACING} gridClassName={`grid grid-cols-3 gap-4 not-first:mt-[40px] ${STACK}`} items={products}
      getKey={(product) => product.slug} render={(product) => <ProductCard {...product} />} />
  );
}

export function ServicesSection(props: SectionProps) {
  const { services } = useContent();
  return (
    <CollectionSection {...props} className={LIST_SPACING} gridClassName={`grid grid-cols-4 not-first:mt-[80px] ${STACK}`} items={services}
      getKey={(service) => service.slug} render={(service) => <ServiceCard {...service} />} />
  );
}

export function WorksSection(props: SectionProps) {
  const { works } = useContent();
  return (
    <CollectionSection {...props} className={SHOWCASE_SPACING} gridClassName="grid grid-cols-2 gap-4 not-first:mt-[40px] max-[1000px]:grid-cols-[1fr]" items={works}
      getKey={(work) => work.slug} render={(work) => <WorkCard {...work} />} />
  );
}

function HeadingText({ title, description }: HeadingTextProps) {
  return (
    <div>
      <h2 className="text-2xl font-semibold">{title}</h2>
      {description ? <p className="text-(length:--text-base) text-muted max-w-[520px] mt-[22px] leading-[1.6]">{description}</p> : null}
    </div>
  );
}

function SectionHeading({ title, description, action }: SectionHeadingProps) {
  if (!title) return null;
  return (
    <div className="flex items-start justify-between">
      <HeadingText title={title} description={description} />
      {action ? <ActionLink action={action} className="mt-0" /> : null}
    </div>
  );
}

function CardGrid<T>({ className, items, getKey, render }: CardGridProps<T>) {
  return (
    <div className={className}>
      {items.map((item) => <Fragment key={getKey(item)}>{render(item)}</Fragment>)}
    </div>
  );
}

export function CollectionSection<T>({ id, className, gridClassName, items, getKey, render, ...heading }: CollectionSectionProps<T>) {
  return (
    <section className={className} id={id}>
      <Container>
        <SectionHeading {...heading} />
        <CardGrid className={gridClassName} items={items} getKey={getKey} render={render} />
      </Container>
    </section>
  );
}

function Paragraphs({ items }: ParagraphsProps) {
  return <>{items.map((text) => <p key={text} className="mb-3 text-(length:--text-lg) text-muted leading-[1.6]">{text}</p>)}</>;
}

function Points({ items }: PointsProps) {
  return <ul className="flex list-disc flex-col gap-2 pl-5 text-(length:--text-lg) text-muted leading-[1.6]">{items.map((text) => <li key={text}>{text}</li>)}</ul>;
}

function DetailBlock({ section }: InfoBlockProps) {
  return (
    <div data-part="detail-block" className="flex flex-col gap-4 border-t border-t-[var(--border-ui)] py-10">
      <h2 className="text-(length:--text-2xl) font-semibold tracking-[-0.01em]">{section.title}</h2>
      <div><Paragraphs items={section.paragraphs} />{section.points ? <Points items={section.points} /> : null}</div>
    </div>
  );
}

function DetailBlocks({ sections }: DetailAboutProps) {
  if (sections.length === 0) return null;
  return <div>{sections.map((section) => <DetailBlock key={section.title} section={section} />)}</div>;
}

function DetailFacts({ facts }: DetailFactsProps) {
  if (facts.length === 0) return null;
  return (
    <Container data-part="fact-strip" className="pt-[32px]">
      <dl className="m-0 flex flex-wrap gap-x-10 gap-y-4">{facts.map((fact) => <FactItem key={fact.label} fact={fact} />)}</dl>
    </Container>
  );
}

function DetailCover({ detail }: DetailBodyProps) {
  if (!detail.cover) return null;
  return <Container data-part="cover" className="pt-[32px]"><FigureCard image={detail.cover} eager className="aspect-[21/9] max-[800px]:aspect-[16/10]" /></Container>;
}

const ARROW = "inline-flex size-11 cursor-pointer items-center justify-center rounded-full border border-[var(--border-ui)] bg-paper text-text disabled:cursor-default disabled:opacity-40";

function CarouselControls({ carousel, count }: CarouselControlsProps) {
  const { detailCarousel } = useContent();
  return (
    <div className="mt-4 flex items-center justify-end gap-3">
      <span className="mr-auto text-(length:--text-sm) text-muted">{carousel.index + 1} / {count}</span>
      <button type="button" className={ARROW} aria-label={detailCarousel.previous} disabled={carousel.index === 0} onClick={() => carousel.go(carousel.index - 1)}><ArrowLeft size={18} aria-hidden="true" /></button>
      <button type="button" className={ARROW} aria-label={detailCarousel.next} disabled={carousel.index === count - 1} onClick={() => carousel.go(carousel.index + 1)}><ArrowRight size={18} aria-hidden="true" /></button>
    </div>
  );
}

function CarouselSlide({ image, position, count }: CarouselSlideProps) {
  const { detailCarousel } = useContent();
  return (
    <div role="group" aria-roledescription="slide" aria-label={`${detailCarousel.slide} ${position + 1} ${detailCarousel.of} ${count}`} className="shrink-0 snap-start basis-[85%]">
      <FigureCard image={image} />
    </div>
  );
}

function CarouselTrack({ images, carousel }: CarouselTrackProps) {
  return (
    <div ref={carousel.track} data-part="carousel-track" onScroll={carousel.onScroll} className="flex snap-x snap-mandatory gap-4 overflow-x-auto">
      {images.map((image, position) => <CarouselSlide key={image.src} image={image} position={position} count={images.length} />)}
    </div>
  );
}

function StageCarousel({ images }: StageImagesProps) {
  const { detailCarousel } = useContent();
  const carousel = useCarousel(images.length);
  return (
    <div role="group" aria-roledescription="carousel" aria-label={detailCarousel.label} className="mt-6">
      <CarouselTrack images={images} carousel={carousel} />
      <CarouselControls carousel={carousel} count={images.length} />
    </div>
  );
}

function PhoneGrid({ images }: StageImagesProps) {
  return (
    <div data-part="phone-grid" className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(120px,180px))] gap-4">
      {images.map((image) => <FigureCard key={image.src} image={image} />)}
    </div>
  );
}

export function StageImages({ images }: StageImagesProps) {
  if (images.length === 0) return null;
  if (arePhoneScreens(images)) return <PhoneGrid images={images} />;
  if (images.length > 1) return <StageCarousel images={images} />;
  return <div data-part="stage-images" className="mt-6"><FigureCard image={images[0] as BentoImage} /></div>;
}

function DetailBackLink({ detail }: DetailBackLinkProps) {
  return (
    <Link className={buttonClasses("outline")} href={detail.backHref}>
      <ArrowLeft size={14} strokeWidth={1.8} aria-hidden="true" />{detail.backLabel}
    </Link>
  );
}

function DetailSiteLink({ site }: DetailSiteLinkProps) {
  const { detailMeta } = useContent();
  return (
    <a className={buttonClasses("outline")} href={site} target="_blank" rel="noopener noreferrer">
      {detailMeta.site}<ArrowUpRight size={14} strokeWidth={1.8} aria-hidden="true" />
    </a>
  );
}

function DetailActions({ detail }: DetailBodyProps) {
  return (
    <div data-part="detail-actions" className="flex shrink-0 flex-wrap gap-3">
      <ContactButton variant="dark" />
      {detail.site ? <DetailSiteLink site={detail.site} /> : null}
      <DetailBackLink detail={detail} />
    </div>
  );
}

function DetailHeroText({ detail }: DetailBodyProps) {
  return (
    <div className="min-w-0 flex-1">
      <PageTitle>{detail.title}</PageTitle>
      <p className="mt-3 max-w-[40rem] text-(length:--text-base) leading-[1.6]">{detail.description}</p>
    </div>
  );
}

const HERO_GLASS = "relative flex min-h-[260px] items-center gap-6 bg-white/15 bg-grid p-[clamp(1.5rem,4vw,3rem)] backdrop-blur-2xl max-[900px]:flex-col max-[900px]:items-start";

function HeroGlass({ detail }: DetailBodyProps) {
  return (
    <div data-part="detail-glass" className={HERO_GLASS} style={{ "--grid-line": detail.tone, color: detail.ink } as CSSProperties}>
      {detail.icon && detail.iconBackground ? <BrandLogo icon={detail.icon} background={detail.iconBackground} /> : null}
      <DetailHeroText detail={detail} />
      <DetailActions detail={detail} />
    </div>
  );
}

function HeroShapes({ shapes }: HeroShapesProps) {
  return (
    <div data-part="detail-shapes" aria-hidden="true" className="absolute inset-0">
      {shapes.map((shape) => <span key={`${shape.left}-${shape.top}`} className="absolute" style={{ background: shape.color, left: `${shape.left}%`, top: `${shape.top}%`, width: shape.size, height: shape.size, borderRadius: shape.radius, transform: `rotate(${shape.rotate}deg)` }} />)}
    </div>
  );
}

function HeroPanel({ detail }: DetailBodyProps) {
  return (
    <div data-part="detail-hero" className={`relative overflow-hidden rounded-[22px] border ${detail.tone ? "" : "bg-gray border-[var(--border-ui)]"}`} style={{ background: detail.tone, borderColor: detail.edge }}>
      {detail.shapes.length > 0 ? <HeroShapes shapes={detail.shapes} /> : null}
      <HeroGlass detail={detail} />
    </div>
  );
}

function DetailHero({ detail }: DetailBodyProps) {
  return <Container className="pt-[clamp(1.5rem,4vw,3rem)]"><HeroPanel detail={detail} /></Container>;
}

function NextText({ next }: NextDetailProps) {
  return (
    <span>
      <span className="block text-(length:--text-xs) font-semibold uppercase tracking-[0.08em] text-paper/70">{next.label}</span>
      <span className="mt-2 flex items-center gap-2 text-(length:--text-2xl) font-semibold">{next.title}<ArrowUpRight size={22} strokeWidth={1.8} aria-hidden="true" /></span>
    </span>
  );
}

function NextPreviewGlass({ preview }: NextPreviewProps) {
  const grid = { "--grid-line": preview.tone, color: preview.ink } as CSSProperties;
  return (
    <span className="relative flex items-center gap-4 bg-white/15 bg-grid p-5 backdrop-blur-2xl" style={grid}>
      {preview.icon && preview.iconBackground ? <BrandLogo small icon={preview.icon} background={preview.iconBackground} /> : null}
      <span className="line-clamp-3 text-(length:--text-sm) leading-[1.5]">{preview.description}</span>
    </span>
  );
}

function NextPreview({ preview }: NextPreviewProps) {
  return (
    <span data-part="next-preview" className={`relative block w-[380px] shrink-0 overflow-hidden rounded-[16px] border max-[640px]:w-full ${preview.tone ? "" : "bg-gray border-[var(--border-ui)]"}`} style={{ background: preview.tone, borderColor: preview.edge }}>
      {preview.shapes.length > 0 ? <HeroShapes shapes={preview.shapes} /> : null}
      <NextPreviewGlass preview={preview} />
    </span>
  );
}

function NextDetail({ next }: NextDetailProps) {
  return (
    <Link className="flex w-full items-center justify-between gap-6 rounded-[22px] bg-night p-8 text-paper max-[640px]:flex-col max-[640px]:items-start" href={next.href}>
      <NextText next={next} />
      <NextPreview preview={next.preview} />
    </Link>
  );
}

function DetailEnd({ detail }: DetailBodyProps) {
  if (!detail.next) return null;
  return <Container className="py-[40px]"><NextDetail next={detail.next} /></Container>;
}

const STAGE_LABEL = "pt-[48px] text-(length:--text-sm) font-semibold uppercase tracking-[0.08em] text-muted";

function StageSection({ id, label, children }: StageSectionProps) {
  return (
    <section id={id} aria-label={label} data-part="stage" className="scroll-mt-[96px]">
      <p data-part="stage-label" className={STAGE_LABEL}>{label}</p>
      {children}
    </section>
  );
}

function StagePanel({ group, images }: StagePanelProps) {
  const { detailStages } = useContent();
  return (
    <StageSection id={`stage-${group.stage}`} label={detailStages[group.stage]}>
      <DetailBlocks sections={group.sections} />
      <StageImages images={images} />
    </StageSection>
  );
}

function DetailIndex({ groups }: DetailIndexProps) {
  const { detailStages } = useContent();
  const items = Array.from(groups, (group) => ({ id: `stage-${group.stage}`, label: detailStages[group.stage] }));
  const active = useActiveSection(Array.from(items, (item) => item.id));
  return (
    <nav aria-label={detailStages.index} className="sticky top-[96px] self-start pt-[48px] max-[1100px]:hidden">
      <ul className="m-0 flex list-none flex-col gap-2 p-0">{items.map((item) => <DetailIndexLink key={item.id} item={item} active={item.id === active} />)}</ul>
    </nav>
  );
}

function DetailIndexLink({ item, active }: DetailIndexLinkProps) {
  const tone = active ? "border-l-night font-semibold text-text" : "border-l-transparent text-muted hover:text-text";
  return <li aria-current={active ? "true" : undefined}><Link href={`#${item.id}` as Href} className={`block border-l-2 py-1 pl-3 text-(length:--text-sm) ${tone}`}>{item.label}</Link></li>;
}

function StageList({ groups, gallery }: StageListProps) {
  const images = spreadImages(gallery, groups.length);
  return <div>{groups.map((group, position) => <StagePanel key={group.stage} group={group} images={images[position] ?? []} />)}</div>;
}

function DetailStages({ detail }: DetailBodyProps) {
  const groups = groupByStage(detail.sections);
  if (groups.length === 0) return null;
  return (
    <Container className="grid grid-cols-[170px_minmax(0,1fr)] gap-12 max-[1100px]:grid-cols-1">
      <DetailIndex groups={groups} />
      <StageList groups={groups} gallery={detail.gallery} />
    </Container>
  );
}

function DetailContent({ detail }: DetailBodyProps) {
  return (
    <>
      <DetailFacts facts={detail.facts} />
      <DetailCover detail={detail} />
      <DetailStages detail={detail} />
    </>
  );
}

export function DetailPage({ detail }: DetailPageProps) {
  return (
    <>
      <DetailHero detail={detail} />
      <DetailContent detail={detail} />
      <DetailEnd detail={detail} />
      <ContactPanel />
    </>
  );
}

export function DetailRoute({ kind, lang, slug }: DetailRouteViewProps) {
  const detail = useDetail(kind, lang, slug);
  return detail ? <DetailPage detail={detail} /> : <NotFoundPanel />;
}
