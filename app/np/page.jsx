import HomeView from "@/components/views/HomeView";
import { dict } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  lang: "np",
  path: "/",
  title: { absolute: dict.np.seo.homeTitle },
  description: dict.np.seo.homeDesc,
});

export default function Page() {
  return <HomeView lang="np" />;
}
