import { Newspaper } from "lucide-react";
import { AppCard, ViewTitle } from "../../app/ui";
import { useLanguage, useTexts } from "../../lib/language";
import { Pill } from "../student/parts";
import { DialogueLesson } from "./dialogue-lesson";
import { LessonCards } from "./lesson-locks";
import { countOf, type Dialogue, type Explained, type LessonKeeper, type ListedDialogue } from "./lessons";
import { GoTo, Picture } from "./parts";
import { CARD_PICTURE, Done, LISTS, ListIntro } from "./practice-parts";
import { LESSON_TEXTS } from "./texts";
import { PRACTICE_TEXTS } from "./texts-practice";

interface LoadedListening {
  level: string;
  howTo: Explained;
  dialogues: ListedDialogue[];
  dialogue?: Dialogue;
}

export async function loadListening(
  keeper: LessonKeeper,
  wantedLevel: string | undefined,
  id: string | undefined,
): Promise<LoadedListening> {
  await keeper.ready();
  const level = keeper.levelOf(wantedLevel);
  const { how, items } = await keeper.contents<{ how: Explained; items: ListedDialogue[] }>("listening");
  const dialogue = items.find((one) => one.id === id);
  return { level, howTo: how, dialogues: items, ...(dialogue && !dialogue.lock ? { dialogue } : {}) };
}

export const ListeningPage = ({ keeper, loaded }: { keeper: LessonKeeper; loaded: LoadedListening }) =>
  loaded.dialogue ? (
    <DialogueLesson keeper={keeper} kind="hear" dialogue={loaded.dialogue} back={["hear", loaded.level]} />
  ) : (
    <DialogueList keeper={keeper} loaded={loaded} />
  );

function DialogueList({ keeper, loaded }: { keeper: LessonKeeper; loaded: LoadedListening }) {
  const { language } = useLanguage();
  const lessons = useTexts(LESSON_TEXTS);
  const texts = useTexts(PRACTICE_TEXTS);
  return (
    <>
      <ViewTitle>{texts.hear.title}</ViewTitle>
      <ListIntro keeper={keeper} level={loaded.level} view="hear" about={texts.hear.about} />
      <AppCard className="mb-3.5">
        <b>{texts.howTo}:</b> {loaded.howTo[language] ?? loaded.howTo.en}
      </AppCard>
      <LessonCards
        className={LISTS}
        lessons={loaded.dialogues.filter((dialogue) => dialogue.lv === loaded.level)}
        placeOf={(dialogue) => ["hear", loaded.level, dialogue.id]}
      >
        {(dialogue) => (
          <AppCard key={dialogue.id} className="pc *:flex-none [&:not([hidden])]:flex flex-col flex-nowrap items-start">
            <Picture src={keeper.picture(dialogue.id)} className={CARD_PICTURE} />
            <h3
              lang="de"
              dir="ltr"
              className="de mt-0 mb-1.5 flex items-center gap-1.5 font-latin text-[17px] font-bold"
            >
              {dialogue.kind === "nachrichten" && <Newspaper aria-hidden className="size-4" />} {dialogue.t}
            </h3>
            {dialogue.kind && <Pill>{texts.hear.kinds[dialogue.kind] ?? dialogue.kind}</Pill>}
            {dialogue.sit && (
              <p className="my-1.5 text-[15px] text-muted">{dialogue.sit[language] ?? dialogue.sit.en}</p>
            )}
            <p className="mt-0 mb-2 flex flex-wrap items-center gap-2 text-[14px] text-muted">
              {texts.sentences(countOf(dialogue, "lines"))} · {lessons.questions(countOf(dialogue, "q"))}
              <Done score={keeper.best("hear", dialogue.id)} />
            </p>
            <span className="mt-auto">
              <GoTo to={["hear", loaded.level, dialogue.id]} variant="soft">
                {texts.start}
              </GoTo>
            </span>
          </AppCard>
        )}
      </LessonCards>
    </>
  );
}
