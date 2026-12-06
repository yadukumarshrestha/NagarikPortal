import HomeView from "@/components/views/HomeView";
import { dict } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { GLOBAL_SEO_TAGS } from "@/data/searchIndex";

export const metadata = pageMetadata({
  lang: "en",
  path: "/",
  title: { absolute: dict.en.seo.homeTitle },
  description: dict.en.seo.homeDesc,
  keywords: GLOBAL_SEO_TAGS.en,
});

export default function Page() {
  return <HomeView lang="en" />;
}
