import { createRootRoute, Outlet, useLocation, useMatches } from "@tanstack/react-router";
import { NotFound } from "../components/not-found";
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
  const { pathname } = useLocation();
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
      <SiteHeader at={pathname} />
      <main id="main">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  );
}

export const Route = createRootRoute({
  notFoundComponent: NotFound,
  component: () => (
    <LanguageProvider>
      <SiteConfigProvider>
        <Layout />
      </SiteConfigProvider>
    </LanguageProvider>
  ),
});
