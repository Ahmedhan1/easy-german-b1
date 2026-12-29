import { useState } from "react";
import { AppButton, AppCard, appInput } from "../../../app/ui";
import { Field, SMALL, TextField, TWO } from "../kit";
import { Loaded } from "../loaded";
import { CategoryField, LevelField, SourceFields, sendReading, type TabProps } from "./parts";
import { type Article, EMPTY_QUESTION, type Quiz, questionsToSave, questionToEdit, textOf } from "./reading";

function Question({
  question,
  place,
  onChange,
}: {
  question: Quiz;
  place: number;
  onChange: (question: Quiz) => void;
}) {
  const change = (part: Partial<Quiz>) => onChange({ ...question, ...part });
  return (
    <fieldset className="card rq my-2 min-w-0 rounded-[14px] border border-solid border-line bg-white p-2.5">
      <legend>سؤال {place + 1}</legend>
      <Field
        label="السؤال (بالألماني)"
        german
        lang="de"
        className="qq"
        value={question.q}
        onChange={({ target }) => change({ q: target.value })}
      />
      <div className="mt-2 grid gap-1.5">
        {question.o.map((answer, number) => (
          // the answers keep their order while they are written
          <div key={`${number + 1}`} className="flex items-center gap-1.5">
            <input
              type="radio"
              name={`qa${place}`}
              className="qa size-4.5 flex-none max-[901px]:size-6"
              checked={question.a === number}
              onChange={() => change({ a: number })}
              aria-label={`الإجابة الصح ${number + 1}`}
            />
            <input
              className={`qo ${appInput} font-latin`}
              lang="de"
              dir="ltr"
              aria-label={`اختيار ${number + 1}`}
              value={answer}
              onChange={({ target }) =>
                change({ o: question.o.map((old, one) => (one === number ? target.value : old)) })
              }
            />
          </div>
        ))}
      </div>
      <Field
        label="الشرح (اختياري)"
        german
        lang="de"
        className="qx"
        value={question.x}
        onChange={({ target }) => change({ x: target.value })}
      />
    </fieldset>
  );
}

function Editor({
  host,
  categories,
  go,
  article,
  refresh,
}: TabProps & { article?: Article; refresh?: () => Promise<void> }) {
  const id = article?.id;
  const [draft, setDraft] = useState({
    ...{ lv: article?.lv ?? "A2", cat: article?.cat ?? "Gesellschaft", title: article?.title ?? "" },
    ...{ summary: article?.summary ?? "", text: textOf(article?.paras ?? []), src: article?.src ?? {} },
    ...{ img: article?.img ?? "", alt: article?.alt ?? "" },
  });
  const [questions, setQuestions] = useState(() =>
    article?.quiz.length ? article.quiz.map(questionToEdit) : [EMPTY_QUESTION, EMPTY_QUESTION, EMPTY_QUESTION],
  );
  const change = (part: Partial<typeof draft>) => setDraft({ ...draft, ...part });
  async function save() {
    const result = await host.send<{ id: number; stats: { known: number; words: number } }>("reading", {
      ...{ action: "save", id, ...draft, img: draft.img.trim(), quiz: questionsToSave(questions) },
    });
    if (!result.ok) return host.notify(`✗ ${result.error ?? "مااتحفظش"}`, false);
    host.notify(`اتحفظ ✓ — ${result.stats.known} من ${result.stats.words} كلمة ليها معنى`);
    if (id) await refresh?.();
    else go("edit", result.id);
  }
  async function publish() {
    const result = await sendReading(host, { action: "publish", id }, "تم ✓");
    if (result.ok) go("list");
  }
  return (
    <AppCard>
      <div className={TWO}>
        <LevelField id="reL" value={draft.lv} onChoose={(lv) => change({ lv })} />
        <CategoryField id="reC" categories={categories} value={draft.cat} onChoose={(cat) => change({ cat })} />
      </div>
      <Field
        label="العنوان (بالألماني)"
        german
        lang="de"
        id="reT"
        value={draft.title}
        onChange={({ target }) => change({ title: target.value })}
      />
      <Field
        label="ملخص قصير"
        german
        lang="de"
        id="reS"
        value={draft.summary}
        onChange={({ target }) => change({ summary: target.value })}
      />
      <TextField
        label="النص (فقرة فاضية بين كل فقرة والتانية)"
        german
        lang="de"
        id="reX"
        rows={12}
        value={draft.text}
        onChange={({ target }) => change({ text: target.value })}
      />
      <h3>المصدر والرخصة</h3>
      <SourceFields source={draft.src} onChange={(src) => change({ src })} />
      <div className={TWO}>
        <Field
          label="رابط الصورة (اختياري)"
          german
          id="reI"
          value={draft.img}
          onChange={({ target }) => change({ img: target.value })}
        />
        <Field
          label="وصف الصورة (alt)"
          german
          lang="de"
          id="reA"
          value={draft.alt}
          onChange={({ target }) => change({ alt: target.value })}
        />
      </div>
      <h3>أسئلة الفهم</h3>
      <div id="reQ">
        {questions.map((question, place) => (
          <Question
            key={`${place + 1}`}
            place={place}
            question={question}
            onChange={(next) => setQuestions(questions.map((old, one) => (one === place ? next : old)))}
          />
        ))}
      </div>
      <AppButton variant="soft" id="reQA" onClick={() => setQuestions([...questions, EMPTY_QUESTION])}>
        + سؤال
      </AppButton>
      {article && (
        <p className={`text-muted ${SMALL}`}>
          التحليل:{" "}
          {!!article.checks?.words && `${article.checks.known} من ${article.checks.words} كلمة ليها معنى من القاموس`}
        </p>
      )}
      {article?.checks?.issues?.map((issue) => (
        <div key={issue} className={`text-[#9a3412] ${SMALL}`}>
          {issue}
        </div>
      ))}
      <div className="mt-3 flex flex-wrap gap-2">
        <AppButton variant="navy" id="reSave" onClick={save}>
          احفظ (مسودة)
        </AppButton>
        {article?.status === "draft" && (
          <AppButton variant="gold" data-ra="publish" data-id={id} onClick={publish}>
            انشر
          </AppButton>
        )}
      </div>
    </AppCard>
  );
}

/** Without an id a new article is written. */
export const ArticleEditor = ({ id, ...props }: TabProps & { id: number | undefined }) =>
  id ? (
    <Loaded<{ a: Article }> host={props.host} path={`reading?id=${id}`}>
      {({ a }, refresh) => <Editor {...props} article={a} refresh={refresh} />}
    </Loaded>
  ) : (
    <Editor {...props} />
  );
