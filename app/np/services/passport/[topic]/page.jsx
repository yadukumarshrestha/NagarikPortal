import { notFound } from "next/navigation";
import PassportTopicView from "@/components/PassportTopicView";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const passport = getService("passport", "np");
export const dynamicParams = false;
export const generateStaticParams = () => (passport?.categories || []).map((category) => ({ topic: category.slug }));

export async function generateMetadata({ params }) {
  const { topic } = await params;
  const category = passport?.categories.find((item) => item.slug === topic);
  if (!category) return {};
  return pageMetadata({
    lang: "np",
    path: `/services/passport/${topic}`,
    title: category.seoTitle || `${category.title}: Nepal e-Passport Guide | NagarikPortal`,
    description: category.seoDesc || category.summary,
    keywords: ["Nepal passport", "e-passport Nepal", category.title, category.summary],
  });
}

export default async function Page({ params }) {
  const { topic } = await params;
  const category = passport?.categories.find((item) => item.slug === topic);
  if (!category) notFound();
  return <PassportTopicView lang="np" category={category} />;
}
