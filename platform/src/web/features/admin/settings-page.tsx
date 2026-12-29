import { type ReactNode, useState } from "react";
import { cairoClock, cairoMoment } from "../../../shared/cairo";
import type { Language } from "../../../shared/languages";
import type { AdminHost } from "../../admin/host";
import { AppButton, AppCard, appInput } from "../../app/ui";
import { CleaningRules } from "./cleaning";
import { type Texts, textIn, withText } from "./content";
import { Check, Field, type Note, Notice, noteOf, SaveBar, SMALL, TextField, TWO, useContentLanguage } from "./kit";
import { PlanSections } from "./plan-sections";
import type { Package } from "./plan-text";
import { changedSettings, type Phone, type PhoneList, type Settings, type Tier } from "./settings";
import {
  checkedLinks,
  FAQS,
  type Format,
  isAddress,
  SOCIAL_MEDIA,
  type SocialMedium,
  STATS,
  TESTIMONIALS,
} from "./settings-text";

/** The parts of the page, in order, with their short names for the row of buttons on top. */
const PARTS = {
  offer: "🔥 العرض / الفلاش سيل",
  exam: "🎓 امتحان المستوى بيفتح إمتى؟",
  alerts: "🚨 إيميل التنبيهات",
  books: "📚 رابط تطبيق الكتب",
  social: "📣 صفحات السوشيال ميديا",
  sales: "💳 أرقام المبيعات",
  support: "🛠️ الدعم الفني",
  trainer: "👤 الترينر",
  messages: "💬 رسايل الواتساب",
  home: "🏠 الصفحة الرئيسية",
  work: "💼 الشغل و ✈️ السفر",
  faqs: "❓ الأسئلة الشائعة",
  opinions: "⭐ آراء الطلاب",
  trial: "🎁 الفصل المجاني",
  end: "⏳ انتهاء الاشتراك",
  games: "🎮 الألعاب (Dabei Arcade)",
  cleaning: "🧹 تنضيف الحاجات المؤقتة",
};
type Part = keyof typeof PARTS;

const PartCard = ({
  part,
  more,
  about,
  children,
}: {
  part: Part;
  more?: string;
  about?: string;
  children: ReactNode;
}) => (
  <AppCard id={`setC-${part}`} className="mb-3 scroll-mt-16 max-[861px]:scroll-mt-32">
    <b>
      {PARTS[part]} {more}
    </b>
    {about && <p className={`mt-0 text-muted ${SMALL}`}>{about}</p>}
    {children}
  </AppCard>
);

const jump = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
const JumpBar = ({ parts }: { parts: Part[] }) => (
  <nav
    id="setNav"
    aria-label="أقسام الإعدادات"
    className="sticky top-0 z-5 mb-2.5 flex gap-1.5 overflow-x-auto bg-[#eef1f7] py-2 *:flex-none *:whitespace-nowrap max-[861px]:top-16"
  >
    <AppButton variant="soft" onClick={() => jump("paCard")}>
      صلاحيات الباقات
    </AppButton>
    {parts.map((part) => (
      <AppButton key={part} variant="soft" data-jump={part} onClick={() => jump(`setC-${part}`)}>
        {PARTS[part].replace(/\(.*\)/, "")}
      </AppButton>
    ))}
  </nav>
);

/** A list that is edited as text. It is read against what was there when the editing began, so that no translation is lost while a line is being rewritten. */
function ListText<T>({
  list = [],
  format,
  language,
  onChange,
  ...field
}: {
  list: T[] | undefined;
  format: Format<T>;
  language: Language;
  onChange: (list: T[]) => void;
  id: string;
  label: string;
  rows: number;
}) {
  const [start] = useState(list);
  const [text, setText] = useState(() => format.write(list, language));
  return (
    <TextField
      {...field}
      dir="auto"
      value={text}
      onChange={({ target }) => {
        setText(target.value);
        onChange(format.read(target.value, start, language));
      }}
    />
  );
}

function Phones({ list, phones, onChange }: { list: PhoneList; phones: Phone[]; onChange: (phones: Phone[]) => void }) {
  const change = (phone: Phone, part: Partial<Phone>) =>
    onChange(phones.map((other) => (other === phone ? { ...phone, ...part } : other)));
  return (
    <>
      <div id={`ph_${list}`}>
        {phones.map((phone, place) => (
          <div
            key={place}
            className="phr mt-2 grid grid-cols-[1fr_2fr_auto_auto] items-center gap-3 max-[641px]:grid-cols-1"
          >
            <input
              aria-label="الوصف"
              placeholder="الوصف"
              value={phone.label}
              onChange={({ target }) => change(phone, { label: target.value })}
              className={appInput}
            />
            <input
              aria-label="الرقم"
              placeholder="01xxxxxxxxx"
              dir="ltr"
              value={phone.number}
              onChange={({ target }) => change(phone, { number: target.value })}
              className={`${appInput} font-latin`}
            />
            <Check checked={phone.whatsapp} onChange={({ target }) => change(phone, { whatsapp: target.checked })}>
              واتساب
            </Check>
            <AppButton
              variant="soft"
              aria-label="شيل الرقم"
              data-rmph
              onClick={() => onChange(phones.filter((other) => other !== phone))}
            >
              ×
            </AppButton>
          </div>
        ))}
      </div>
      <div className="mt-2">
        <AppButton
          variant="soft"
          data-addph={list}
          onClick={() => onChange([...phones, { label: "", number: "", whatsapp: false }])}
        >
          + رقم
        </AppButton>
      </div>
    </>
  );
}

const LIMITS: [tier: Tier, id: string, name: string][] = [
  ["entry", "arT1", "جلسات في اليوم – أساسي"],
  ["middle", "arT2", "جلسات في اليوم – متوسط"],
  ["top", "arT3", "جلسات في اليوم – متقدم"],
];

/** What is sent: numbers within their limits, addresses that are none left out. `left` names them. */
function readyToSend(settings: Settings, saved: Settings): { ready: Settings; left: string[] } {
  const { links, wrong } = checkedLinks(settings.links ?? {}, saved.links?.books);
  const email = settings.alerts?.email?.trim() ?? "";
  const phones = Object.fromEntries(
    Object.entries(settings.phones).map(([list, numbers]) => [
      list,
      numbers.map((phone) => ({ ...phone, number: phone.number.trim() })).filter(({ number }) => number),
    ]),
  );
  const ready = {
    ...settings,
    links,
    phones,
    ...(settings.alerts && { alerts: { ...settings.alerts, email: isAddress(email) ? email : "" } }),
  };
  return { ready, left: email && !isAddress(email) ? [...wrong, "إيميل التنبيهات"] : wrong };
}
const within = (value: string, least: number, most: number) =>
  Math.min(most, Math.max(least, Math.round(Number(value))));

export function SettingsPage({ host, start, plans }: { host: AdminHost; start: Settings; plans: Package[] }) {
  const [settings, setSettings] = useState(start);
  /** As it was read or saved last. */
  const [saved, setSaved] = useState(start);
  const [language, languageBar] = useContentLanguage();
  const [note, setNote] = useState<Note>();
  const [busy, setBusy] = useState(false);
  const { flash = {}, hero, jobs, travel, links = {}, access = {}, arcade = {}, phones } = settings;

  const change = (part: Partial<Settings>, text = "تعديلات لم تُحفظ") => {
    setSettings((now) => ({ ...now, ...part }));
    setNote({ good: true, text });
  };
  /** A text in the language that is edited. */
  const words = (value: Texts<string> | undefined, set: (text: Texts<string>) => Partial<Settings>) => ({
    dir: language === "ar" ? undefined : "ltr",
    value: textIn(value, language) ?? "",
    onChange: ({ target }: { target: HTMLInputElement | HTMLTextAreaElement }) =>
      change(set(withText(value, language, target.value))),
  });
  /** A number; an empty field stays empty while it is edited, and counts as `usual`. */
  const number = (
    value: number | undefined,
    [least, usual, most]: [number, number, number],
    set: (value: number) => Partial<Settings>,
  ) => ({
    type: "number",
    min: least,
    max: most,
    defaultValue: value ?? usual,
    className: "max-w-35",
    onChange: ({ target }: { target: HTMLInputElement }) =>
      change(set(target.value === "" ? usual : within(target.value, least, most))),
  });

  async function save() {
    setBusy(true);
    const { ready, left } = readyToSend(settings, saved);
    const changed = changedSettings(readyToSend(saved, saved).ready, ready);
    const result = Object.keys(changed).length ? await host.send("settings", changed, "PUT") : { ok: true };
    setBusy(false);
    if (result.ok) {
      setSettings(ready);
      setSaved(ready);
    }
    const gone = left.length ? ` · مش مظبوط واتشال: ${left.join("، ")}` : "";
    setNote({
      ...noteOf(result, `تم حفظ الإعدادات ✓${gone}`),
      ...(!result.ok && !result.error && { text: "تعذّر الحفظ" }),
    });
  }

  const phoneCard = (list: PhoneList, more?: string) => (
    <PartCard part={list} {...(more && { more })}>
      <Phones
        list={list}
        phones={phones[list] ?? []}
        onChange={(numbers) => change({ phones: { ...phones, [list]: numbers } })}
      />
    </PartCard>
  );
  const parts = (Object.keys(PARTS) as Part[]).filter((part) => part !== "cleaning" || host.isAdmin);
  return (
    <>
      <h2>إعدادات المنصة</h2>
      <JumpBar parts={parts} />
      <PlanSections host={host} plans={plans} settings={settings} onChange={change} />
      <h3>المحتوى وبيانات التواصل</h3>
      {languageBar}
      <PartCard part="offer">
        <div className={TWO}>
          <Check
            id="fA"
            checked={!!flash.active}
            onChange={({ target }) => change({ flash: { ...flash, active: target.checked } })}
          >
            العرض شغال (شريط فوق + عدّاد)
          </Check>
          <div />
          <Field label="اسم العرض" id="fL" {...words(flash.label, (label) => ({ flash: { ...flash, label } }))} />
          <Field label="جملة تحت العرض" id="fN" {...words(flash.note, (note) => ({ flash: { ...flash, note } }))} />
          <Field
            label="ينتهي (توقيت القاهرة) – فاضي = من غير عدّاد"
            type="datetime-local"
            id="fE"
            defaultValue={cairoClock(flash.ends_at)}
            onChange={({ target }) => {
              const [day = "", time = ""] = target.value.split("T");
              change({ flash: { ...flash, ends_at: cairoMoment(day, time)?.toISOString() ?? "" } });
            }}
          />
          <Field label="العملة" id="cur" {...words(settings.currency, (currency) => ({ currency }))} />
        </div>
      </PartCard>
      <PartCard
        part="exam"
        about="الأصل: أول ما الطالب يسلّم كل واجبات المستوى. لو علّمت هنا، لازم الترينر يكون راجع كل الواجبات الأول (يعني الطالب هيستنى التصحيح)."
      >
        <Check
          id="ruX"
          checked={!!settings.rules?.exam_review}
          onChange={({ target }) => change({ rules: { ...settings.rules, exam_review: target.checked } })}
        >
          الامتحان يفتح بعد مراجعة الترينر لكل الواجبات
        </Check>
      </PartCard>
      <PartCard
        part="alerts"
        about="لما أي حد من حدود المنصة يوصل 80%، أو واجب أو رسالة تستنى أكتر من يومين، أو يحصل عطل، بيوصلك إيميل هنا (مرة في اليوم)."
      >
        <input
          id="alE"
          type="email"
          aria-label="إيميل التنبيهات"
          dir="ltr"
          placeholder="you@example.com"
          value={settings.alerts?.email ?? ""}
          onChange={({ target }) => change({ alerts: { ...settings.alerts, email: target.value } })}
          className={`${appInput} font-latin`}
        />
      </PartCard>
      <PartCard part="books" about="اللي بيفتح لما الطالب يدوس «افتح كتبي». لو ربطت books.dabeideutsch.com حطه هنا.">
        <input
          id="lkB"
          aria-label="رابط تطبيق الكتب"
          dir="ltr"
          placeholder="https://books.dabeideutsch.com/"
          value={links.books ?? ""}
          onChange={({ target }) => change({ links: { ...links, books: target.value } })}
          className={`${appInput} font-latin`}
        />
      </PartCard>
      <PartCard
        part="social"
        about="اللينكات دي بتظهر في آخر كل صفحة في الموقع («تابعنا»). سيب الخانة فاضية لو مفيش صفحة."
      >
        {(Object.entries(SOCIAL_MEDIA) as [SocialMedium, { name: string; example: string }][]).map(
          ([medium, { name, example }]) => (
            <Field
              key={medium}
              label={name}
              german
              id={`sc_${medium}`}
              placeholder={example}
              value={links[medium] ?? ""}
              onChange={({ target }) => change({ links: { ...links, [medium]: target.value } })}
            />
          ),
        )}
      </PartCard>
      {phoneCard("sales", "(زرار الاشتراك بيفتح أول رقم عليه واتساب)")}
      {phoneCard("support")}
      {phoneCard("trainer")}
      <PartCard part="messages">
        <TextField
          label="رسالة الاشتراك ({package} {price} {name} {level})"
          rows={3}
          id="waB"
          {...words(settings.wa_buy, (wa_buy) => ({ wa_buy }))}
        />
        <Field label="رسالة السؤال العام" id="waA" {...words(settings.wa_ask, (wa_ask) => ({ wa_ask }))} />
      </PartCard>
      <PartCard part="home">
        <Field
          label="العنوان (الجزء بعد … بيتلوّن)"
          id="hT"
          {...words(hero.title, (title) => ({ hero: { ...hero, title } }))}
        />
        <TextField label="الوصف" rows={3} id="hS" {...words(hero.sub, (sub) => ({ hero: { ...hero, sub } }))} />
        <ListText
          key={language}
          label="الأرقام (كل سطر: رقم | وصف)"
          rows={4}
          id="st"
          format={STATS}
          language={language}
          list={settings.stats}
          onChange={(stats) => change({ stats })}
        />
      </PartCard>
      <PartCard part="work">
        <div className={TWO}>
          <div>
            <Field label="عنوان الشغل" id="jT" {...words(jobs.title, (title) => ({ jobs: { ...jobs, title } }))} />
            <TextField
              label="نص الشغل"
              rows={3}
              id="jP"
              {...words(jobs.text, (text) => ({ jobs: { ...jobs, text } }))}
            />
          </div>
          <div>
            <Field
              label="عنوان السفر"
              id="tT"
              {...words(travel.title, (title) => ({ travel: { ...travel, title } }))}
            />
            <TextField
              label="نص السفر"
              rows={3}
              id="tP"
              {...words(travel.text, (text) => ({ travel: { ...travel, text } }))}
            />
          </div>
        </div>
      </PartCard>
      <PartCard part="faqs">
        <ListText
          key={language}
          label="كل سؤال في سطر يبدأ بـ س: (أو Q:) وإجابته في السطر اللي بعده بـ ج: (أو A:)"
          rows={10}
          id="fq"
          format={FAQS}
          language={language}
          list={settings.faqs}
          onChange={(faqs) => change({ faqs })}
        />
      </PartCard>
      <PartCard part="opinions">
        <ListText
          key={language}
          label="كل رأي في سطر: الاسم | الوصف | الرأي (آراء حقيقية بس)"
          rows={5}
          id="te"
          format={TESTIMONIALS}
          language={language}
          list={settings.testimonials}
          onChange={(testimonials) => change({ testimonials })}
        />
      </PartCard>
      <PartCard part="trial">
        <Field
          label="مدته (ساعات) بعد اختبار المستوى"
          id="trH"
          {...number(settings.trial?.hours, [1, 24, 8760], (hours) => ({ trial: { ...settings.trial, hours } }))}
        />
        <p className={`text-muted ${SMALL}`}>
          التجربة المجانية: عينة A1.1 بس (الكتاب الأول + دروسه في التطبيق). رقم الموبايل ياخدها مرة واحدة بس.
        </p>
      </PartCard>
      <PartCard part="end">
        <div className="mt-2">
          <Check
            id="acE"
            checked={access.enforce_end !== false}
            onChange={({ target }) => change({ access: { grace_days: 7, ...access, enforce_end: target.checked } })}
          >
            اقفل المحتوى المدفوع لما مدة الاشتراك تخلص
          </Check>
        </div>
        <Field
          label="أيام سماح بعد تاريخ النهاية"
          id="acG"
          {...number(access.grace_days, [0, 7, 3650], (grace_days) => ({
            access: { enforce_end: true, ...access, grace_days },
          }))}
        />
        <p className={`text-muted ${SMALL}`}>
          مفيش حاجة بتتمسح: الطالب بيفضل حسابه وتقدمه وواجباته، وبيشوف رسالة «اشتراكك خلص – جدّد». لما تفعّل له باقة جديدة
          كل حاجة بترجع.
        </p>
      </PartCard>
      <PartCard
        part="games"
        about="مفتوحة لكل المشتركين من غير حد يومي ومن غير مهمة قبلها. لو حبيت تحط حد: اكتب عدد المهام قبل اللعب (0 = مفيش) وعدد الجلسات في اليوم (99 = من غير حد). غير المشتركين ليهم تجربة واحدة 24 ساعة للفصل الأول."
      >
        <div className="grid gap-1.5">
          <Check
            id="arE"
            checked={!!arcade.enabled}
            onChange={({ target }) => change({ arcade: { ...arcade, enabled: target.checked } })}
          >
            الألعاب شغالة
          </Check>
          <Check
            id="arAll"
            checked={arcade.staff_only === false}
            onChange={({ target }) => change({ arcade: { ...arcade, staff_only: !target.checked } })}
          >
            لكل الطلاب (مش للفريق بس)
          </Check>
        </div>
        <div className={TWO}>
          <Field
            label="مهمة اليوم: عدد الأنشطة قبل اللعب"
            id="arM"
            {...number(arcade.mission_goal, [0, 0, 20], (mission_goal) => ({ arcade: { ...arcade, mission_goal } }))}
          />
          <Field
            label="مدة التجربة المجانية (ساعات)"
            id="arH"
            {...number(arcade.demo?.hours, [1, 24, 72], (hours) => ({
              arcade: { ...arcade, demo: { ...arcade.demo, hours } },
            }))}
          />
          {LIMITS.map(([tier, id, name]) => (
            <Field
              key={tier}
              label={name}
              id={id}
              {...number(arcade.tiers?.[tier]?.daily, [0, 99, 99], (daily) => ({
                arcade: { ...arcade, tiers: { ...arcade.tiers, [tier]: { ...arcade.tiers?.[tier], daily } } },
              }))}
            />
          ))}
        </div>
        <p className={`text-muted ${SMALL}`}>
          جرّبها الأول من «عرض المنصة» ←{" "}
          <a href="/arcade/" target="_blank" rel="noopener">
            /arcade/
          </a>
        </p>
      </PartCard>
      {host.isAdmin && (
        <PartCard part="cleaning">
          <CleaningRules host={host} />
        </PartCard>
      )}
      <SaveBar>
        <AppButton variant="gold" id="saveS" disabled={busy} onClick={save}>
          حفظ الإعدادات
        </AppButton>
        <Notice id="sm" note={note} />
      </SaveBar>
    </>
  );
}
