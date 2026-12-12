import { notFound } from "next/navigation";
import FormDetailView from "@/components/views/FormDetailView";
import { forms, getForm } from "@/data/forms";
import { pageMetadata } from "@/lib/seo";

export const dynamicParams = false;
export const generateStaticParams = () => forms.map((f) => ({ slug: f.slug }));

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const form = getForm(slug, "np");
  if (!form) return {};
  return pageMetadata({
    lang: "np",
    path: `/forms/${slug}`,
    title: form.seoTitle,
    description: form.seoDesc,
    keywords: form.keywords,
    type: "article",
  });
}

export default async function NepaliFormDetailPage({ params }) {
  const { slug } = await params;
  const form = getForm(slug, "np");
  if (!form) notFound();
  return <FormDetailView lang="np" form={form} />;
}
