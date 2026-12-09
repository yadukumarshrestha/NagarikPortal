import { notFound } from "next/navigation";
import ServiceView from "@/components/views/ServiceView";
import { services, getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug, "en");
  if (!s) return {};
  return pageMetadata({
    lang: "en",
    path: `/services/${slug}`,
    title: s.seoTitle || `${s.name} Nepal: Documents, Steps & Forms — NagarikPortal`,
    description:
      s.seoDesc ||
      `${s.short} Check required documents, application steps, and the official ${s.office} portal.`,
    keywords: [...(s.keywords || []), ...getTopicTags(slug === "national-id" ? "nid-hub" : slug)],
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const s = getService(slug, "en");
  if (!s) notFound();
  return <ServiceView lang="en" s={s} />;
}
