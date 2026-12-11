import { copy, processSteps, testimonials } from '@/content/copy';
import { featuredIndustries, industries, industryById } from '@/content/industries';
import { projects } from '@/content/projects';
import { showreel, site } from '@/content/site';
import { AmbientGlow, Grain } from '@/components/atoms';
import {
  BookCallFab,
  ClientMarquee,
  ContactSection,
  CustomCursor,
  GradeCompare,
  HeroReel,
  IndustriesRail,
  IntroTitleCard,
  Manifesto,
  PlayerModal,
  ProcessTimeline,
  ScrollTimecode,
  SiteFooter,
  SiteHeader,
  Testimonials,
  WorkGrid,
  type NavLink,
} from '@/components/organisms';
import { PlayerProvider } from '@/lib/player/PlayerContext';
import { WorkFilterProvider } from '@/lib/work/WorkFilterContext';
import styles from './HomeTemplate.module.css';

const NAV: NavLink[] = [
  { href: '#work', label: 'Work' },
  { href: '#industries', label: 'Industries' },
  { href: '#grade', label: 'Colour grade' },
  { href: '#process', label: 'Process' },
];
const CTA: NavLink = { href: '#contact', label: 'Book a call' };

interface HomeTemplateProps {
  /** Open this video on load (from /work/[slug]). */
  initialVideo?: string;
}

/**
 * The landing page, composed from organisms and fed from /content.
 * A server component: only the interactive organisms ship JavaScript.
 */
export function HomeTemplate({ initialVideo }: HomeTemplateProps) {
  const counts = Object.fromEntries(industries.map((i) => [i.id, projects.filter((p) => p.industry === i.id).length]));
  const clientNames = [...new Set(projects.map((p) => p.client))];

  return (
    <PlayerProvider allIds={projects.map((p) => p.slug)} initialId={initialVideo}>
      <WorkFilterProvider>
        <IntroTitleCard name={site.name} presents="presents" />
        <AmbientGlow />
        <Grain />
        <CustomCursor />
        <SiteHeader name={site.name} links={NAV} cta={CTA} />
        <ScrollTimecode />
        <BookCallFab label={CTA.label} target="contact" />

        <main className={styles.main}>
          <HeroReel showreel={showreel} featured={featuredIndustries} projects={projects} industryById={industryById} copy={copy.hero} />
          <Manifesto {...copy.manifesto} />
          <IndustriesRail industries={industries} counts={counts} copy={copy.industries} />
          <WorkGrid projects={projects} industries={industries} industryById={industryById} copy={copy.work} />
          <GradeCompare industries={industries} copy={copy.grade} />
          <ClientMarquee eyebrow={copy.clients.eyebrow} names={clientNames} />
          <ProcessTimeline steps={processSteps} copy={copy.process} />
          <Testimonials eyebrow={copy.testimonials.eyebrow} items={testimonials} />
          <ContactSection email={site.email} industries={industries.map((i) => i.label)} copy={copy.contact} />
        </main>
        <SiteFooter name={site.name} line={copy.footer.line} email={site.email} year={site.year} />

        <PlayerModal projects={projects} industryById={industryById} featured={featuredIndustries} showreel={showreel} studioName={site.name} />
      </WorkFilterProvider>
    </PlayerProvider>
  );
}
