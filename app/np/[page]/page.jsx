import { notFound } from "next/navigation";
import StaticView from "@/components/views/StaticView";
import { pages, pageSlugs } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { getStaticPageTags } from "@/data/searchIndex";

export const dynamicParams = false;
export const generateStaticParams = () => pageSlugs.map((page) => ({ page }));

export async function generateMetadata({ params }) {
  const { page } = await params;
  const p = pages.np[page];
  if (!p) return {};
  return pageMetadata({ lang: "np", path: `/${page}`, title: `${p.title} — NagarikPortal`, description: p.desc, keywords: getStaticPageTags(page) });
}

export default async function Page({ params }) {
  const { page } = await params;
  if (!pages.np[page]) notFound();
  return <StaticView lang="np" slug={page} />;
}
