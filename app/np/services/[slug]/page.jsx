import { notFound } from "next/navigation";
import ServiceView from "@/components/views/ServiceView";
import { services, getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getService(slug, "np");
  if (!s) return {};
  return pageMetadata({
    lang: "np",
    path: `/services/${slug}`,
    title: `${s.name}: चाहिने कागजात र प्रक्रिया — Sajilo Sathi`,
    description: s.short,
  });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const s = getService(slug, "np");
  if (!s) notFound();
  return <ServiceView lang="np" s={s} />;
}
