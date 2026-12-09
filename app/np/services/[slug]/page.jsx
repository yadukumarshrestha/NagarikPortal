import { notFound } from "next/navigation";
import ServiceView from "@/components/views/ServiceView";
import { services, getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";
import { getTopicTags } from "@/data/searchIndex";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug, "np");
  if (!s) return {};
  return pageMetadata({
    lang: "np",
    path: `/services/${slug}`,
    title: s.seoTitle || `${s.name}: आवश्यक कागजात र प्रक्रिया — NagarikPortal`,
    description:
      s.seoDesc ||
      `${s.short} ${s.office} को आधिकारिक पोर्टल, कागजात सूची र चरणबद्ध प्रक्रिया हेर्नुहोस्।`,
    keywords: [...(s.keywords || []), ...getTopicTags(slug === "national-id" ? "nid-hub" : slug)],
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const s = getService(slug, "np");
  if (!s) notFound();
  return <ServiceView lang="np" s={s} />;
}
