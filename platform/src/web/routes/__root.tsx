import { createRootRoute, Outlet, useMatches } from "@tanstack/react-router";
import { OfferBar } from "../components/offer-bar";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { LanguageProvider, useLanguage } from "../lib/language";
import { SiteConfigProvider } from "../lib/site-config";

declare module "@tanstack/react-router" {
  interface StaticDataRouteOption {
    /** A page without the header and footer of the site. */
    standalone?: true;
  }
}

function Layout() {
  const { language } = useLanguage();
  const font = language === "ar" ? "font-arabic" : "font-latin";
  if (useMatches().some((match) => match.staticData.standalone)) {
    return (
      <div className={font}>
        <Outlet />
      </div>
    );
  }
  return (
    <div className={font}>
      <OfferBar />
      <SiteHeader />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}

export const Route = createRootRoute({
  component: () => (
    <LanguageProvider>
      <SiteConfigProvider>
        <Layout />
      </SiteConfigProvider>
    </LanguageProvider>
  ),
});
