import { useState } from "react";
import type { AdminHost } from "../../../admin/host";
import { ArticleEditor } from "./article-editor";
import { ArticlesTab } from "./articles-tab";
import { BriefsTab, ReportsTab } from "./briefs-tab";
import { MagazineTab, TopicText } from "./magazine-tab";
import { type Tab, TabBar, type TabProps } from "./parts";
import { SettingsTab } from "./settings-tab";

const TITLES: Partial<Record<Tab, string>> = {
  edit: "مقال جديد",
  briefs: "الملخصات والتشغيل اليومي",
  reports: "بلاغات الكلمات والفيديوهات",
  set: "إعدادات القراءة اليومية",
};
const PAGES = { mag: MagazineTab, list: ArticlesTab, briefs: BriefsTab, reports: ReportsTab, set: SettingsTab };

/** Daily reading: the magazine, the articles and their editor, what the program writes, reports of words, and settings. */
export function ReadingPage({ host, categories }: { host: AdminHost; categories: string[] }) {
  const [{ tab, item }, setPlace] = useState<{ tab: Tab; item?: string | number | undefined }>({ tab: "mag" });
  const go: TabProps["go"] = (next, one) => {
    setPlace({ tab: next, item: one });
    scrollTo(0, 0);
  };
  if (tab === "mag" && item) return <TopicText host={host} topic={String(item)} onBack={() => go("mag")} />;
  const shared: TabProps = { host, categories, go };
  const Page = tab === "edit" ? undefined : PAGES[tab];
  return (
    <>
      <h2>📰 {tab === "edit" && item ? "تعديل مقال" : (TITLES[tab] ?? "القراءة اليومية")}</h2>
      <TabBar tab={tab} go={go} />
      {Page ? <Page {...shared} /> : <ArticleEditor key={item} id={Number(item) || undefined} {...shared} />}
    </>
  );
}
