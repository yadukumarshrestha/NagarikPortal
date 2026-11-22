import { notFound } from "next/navigation";
import ServiceView from "@/components/views/ServiceView";
import { services, getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug, "en");
  if (!s) return {};
  return pageMetadata({
    lang: "en",
    path: `/services/${slug}`,
    title: `${s.name} in Nepal: documents and steps — Sajilo Sathi`,
    description: s.short,
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const s = getService(slug, "en");
  if (!s) notFound();
  return <ServiceView lang="en" s={s} />;
}
