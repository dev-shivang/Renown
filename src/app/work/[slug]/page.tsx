import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { industryById } from '@/content/industries';
import { projectBySlug, projects } from '@/content/projects';
import { showreel, site } from '@/content/site';
import { REEL_ID } from '@/lib/player/ids';
import { HomeTemplate } from '@/components/templates';

/**
 * Shareable link for one video: /work/dew-state (or /work/reel). Renders the
 * landing page with that video open in the player, and gives link previews
 * (Slack, WhatsApp, LinkedIn) the video's own title and description.
 */
export function generateStaticParams() {
  return [{ slug: REEL_ID }, ...projects.map((p) => ({ slug: p.slug }))];
}

function describe(slug: string) {
  if (slug === REEL_ID) {
    return { title: `${showreel.title}, ${site.name}`, description: site.description, poster: showreel.media?.poster };
  }
  const p = projectBySlug[slug];
  if (!p) return null;
  return {
    title: `${p.title} for ${p.client}`,
    description: `${p.summary} ${industryById[p.industry]?.label ?? ''} video, ${p.year}.`,
    poster: p.media?.poster,
  };
}

export async function generateMetadata({ params }: PageProps<'/work/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const d = describe(slug);
  if (!d) return {};
  return {
    title: d.title,
    description: d.description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      title: d.title,
      description: d.description,
      type: 'video.other',
      ...(d.poster ? { images: [{ url: d.poster }] } : {}),
    },
  };
}

export default async function WorkPage({ params }: PageProps<'/work/[slug]'>) {
  const { slug } = await params;
  if (!describe(slug)) notFound();
  return <HomeTemplate initialVideo={slug} />;
}
