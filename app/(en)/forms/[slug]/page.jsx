import { notFound } from "next/navigation";
import FormDetailView from "@/components/views/FormDetailView";
import { forms, getForm } from "@/data/forms";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => forms.map((f) => ({ slug: f.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const form = getForm(slug, "en");
  if (!form) return {};
  return pageMetadata({
    lang: "en",
    path: `/forms/${slug}`,
    title: form.seoTitle,
    description: form.seoDesc,
    keywords: form.keywords,
    type: "article",
  });
}

export default async function FormDetailPage({ params }) {
  const { slug } = await params;
  const form = getForm(slug, "en");
  if (!form) notFound();
  return <FormDetailView lang="en" form={form} />;
}
