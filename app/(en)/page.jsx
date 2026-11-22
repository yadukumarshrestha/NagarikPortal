import HomeView from "@/components/views/HomeView";
import { dict } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  lang: "en",
  path: "/",
  title: { absolute: dict.en.seo.homeTitle },
  description: dict.en.seo.homeDesc,
});

export default function Page() {
  return <HomeView lang="en" />;
}
