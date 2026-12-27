import { createRootRoute, Outlet } from "@tanstack/react-router";
import { OfferBar } from "../components/offer-bar";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { LanguageProvider, useLanguage } from "../lib/language";
import { SiteConfigProvider } from "../lib/site-config";

function Layout() {
  const { language } = useLanguage();
  return (
    <div className={language === "ar" ? "font-arabic" : "font-latin"}>
      <OfferBar />
      <SiteHeader />
      <main>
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
