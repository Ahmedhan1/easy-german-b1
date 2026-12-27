import { Check, CircleCheck, Link2, Plus, Users } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { signOut } from "../../lib/api";
import { useLanguage, useTexts } from "../../lib/language";
import { ChildView, SignInHelp } from "./child-view";
import { type Child, changeFamily, type Family, getFamily } from "./family-api";
import { LinkForm, NewChildForm, type Send } from "./forms";
import { Action, actionClass, Box, FoldedBox, Hero } from "./parts";
import { FAMILY_TEXTS } from "./texts";

function Welcome() {
  const texts = useTexts(FAMILY_TEXTS);
  return (
    <>
      <Hero
        title={
          <>
            <Users aria-hidden className="size-7" /> {texts.title}
          </>
        }
      >
        <p className="m-0">{texts.intro}</p>
      </Hero>
      <Box>
        <ul className="m-0 grid list-none gap-3 p-0">
          {texts.benefits.map((benefit) => (
            <li key={benefit} className="flex gap-2">
              <Check aria-hidden className="mt-1 size-5 flex-none text-[#1f7a4d]" /> {benefit}
            </li>
          ))}
        </ul>
        <p className="mt-3.5 mb-0 flex flex-wrap gap-2.5">
          <a href="/account/?as=parent#register" className={actionClass("gold")}>
            {texts.register}
          </a>
          <a href="/account/?as=parent#login" className={actionClass("soft")}>
            {texts.signIn}
          </a>
        </p>
      </Box>
    </>
  );
}

const TAB =
  "min-h-[52px] cursor-pointer rounded-2xl border-2 border-[#cbd5e3] bg-white px-[18px] py-1.5 font-bold text-navy focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-gold aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white";

interface ParentProps {
  name: string;
  items: Child[];
  /** Reads the family again and gives the children. */
  reload: () => Promise<Child[]>;
}

function Parent({ name, items, reload }: ParentProps) {
  const texts = useTexts(FAMILY_TEXTS);
  const { language } = useLanguage();
  const [chosen, setChosen] = useState<number>();
  const [created, setCreated] = useState<{ name: string; login: string }>();
  const [savedFor, setSavedFor] = useState<number>();
  const child = items.find((item) => item.id === chosen) ?? items[0];

  const show = (id: number | undefined) => {
    setChosen(id);
    setCreated(undefined);
    setSavedFor(undefined);
  };
  const addChild: Send = async (fields) => {
    const result = await changeFamily(language, { act: "child", ...fields });
    if (!result.ok) return result.error || texts.loadError;
    await reload();
    show(result.id);
    setCreated({ name: fields.name ?? "", login: result.login ?? "" });
    scrollTo(0, 0);
  };
  const linkChild: Send = async (fields) => {
    const result = await changeFamily(language, { act: "link", ...fields });
    if (!result.ok) return result.error || texts.loadError;
    show((await reload()).at(-1)?.id);
    scrollTo(0, 0);
  };
  const setPassword: Send = async (fields) => {
    const result = await changeFamily(language, { act: "pass", child: child?.id, ...fields });
    if (!result.ok) return result.error || texts.loadError;
    setSavedFor(child?.id);
  };
  const unfollow = async () => {
    if (!confirm(texts.unfollowQuestion)) return;
    if (!(await changeFamily(language, { act: "unlink", child: child?.id })).ok) return;
    show(undefined);
    await reload();
  };
  const leave = async () => {
    await signOut();
    location.replace("/");
  };

  return (
    <>
      <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2.5 print:hidden">
        <h1 className="m-0 text-[clamp(22px,5vw,30px)] font-bold">{texts.hello(name.split(" ")[0] ?? "")}</h1>
        <span className="flex flex-wrap gap-2.5">
          <a href="/shop/orders/" className={actionClass("soft")}>
            {texts.orders}
          </a>
          <a href="/app/" className={actionClass("soft")}>
            {texts.platform}
          </a>
          <Action tone="soft" id="out" onClick={() => void leave()}>
            {texts.signOut}
          </Action>
        </span>
      </div>
      {created && (
        <div role="status" className="ok mb-3.5 rounded-[14px] border border-[#9ad8b5] bg-[#e8f7ee] p-3.5">
          <b className="flex items-center gap-1.5">
            <CircleCheck aria-hidden className="size-5 text-[#1f7a4d]" /> {texts.childReady(created.name)}
          </b>
          <p className="mt-1.5 mb-0">
            <SignInHelp login={created.login} />
          </p>
        </div>
      )}
      {items.length > 0 && (
        // biome-ignore lint/a11y/useSemanticElements: a fieldset would announce a form
        <div role="group" className="tabs mb-3.5 flex flex-wrap gap-2 print:hidden">
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              data-c={item.id}
              aria-pressed={item === child}
              onClick={() => show(item.id)}
              className={TAB}
            >
              <bdi>{item.name}</bdi>
              {item.age && <small> · {texts.years(item.age)}</small>}
            </button>
          ))}
        </div>
      )}
      {child && (
        <ChildView
          key={child.id}
          child={child}
          passwordSaved={savedFor === child.id}
          onPassword={setPassword}
          onUnfollow={() => void unfollow()}
        />
      )}
      {child ? (
        <FoldedBox
          key={items.length}
          title={
            <>
              <Plus aria-hidden className="size-5" /> {texts.addChild}
            </>
          }
        >
          <NewChildForm send={addChild} />
        </FoldedBox>
      ) : (
        <Box title={texts.firstChild}>
          <NewChildForm send={addChild} />
        </Box>
      )}
      <FoldedBox
        key={`link-${items.length}`}
        title={
          <>
            <Link2 aria-hidden className="size-5" /> {texts.linkTitle}
          </>
        }
      >
        <LinkForm send={linkChild} />
      </FoldedBox>
    </>
  );
}

/** The parent's own page: every child with today's lessons, the report, the subscription and the sign-in details. */
export function FamilyPage() {
  const texts = useTexts(FAMILY_TEXTS);
  const { language } = useLanguage();
  const [family, setFamily] = useState<Family>();
  useEffect(() => {
    document.title = `${texts.title} | dabei Deutsch`;
  }, [texts]);
  const reload = useCallback(async () => {
    const next = await getFamily(language);
    setFamily(next);
    return next.ok ? next.children : [];
  }, [language]);
  useEffect(() => void reload(), [reload]);

  if (!family) {
    return (
      <>
        <h1 className="sr-only">{texts.title}</h1>…
      </>
    );
  }
  if (!family.ok) {
    if (family.error === "login") return <Welcome />;
    return <Box>{family.error === "student" ? texts.parentsOnly : texts.loadError}</Box>;
  }
  if (family.kind === "child") {
    return (
      <Box>
        <p>{texts.childPage}</p>
        <a href="/app/" className={actionClass("gold")}>
          {texts.backToLessons}
        </a>
      </Box>
    );
  }
  return <Parent name={family.name} items={family.children} reload={reload} />;
}
