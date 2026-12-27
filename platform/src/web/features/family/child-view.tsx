import { CircleCheck, Gift, Settings } from "lucide-react";
import { fullDateAndTime, timeOfDay } from "../../lib/dates";
import { useLanguage, useTexts } from "../../lib/language";
import type { Child } from "./family-api";
import { PasswordForm, type Send } from "./forms";
import { Action, actionClass, Box, FoldedBox, German, Hint, Row, Rows } from "./parts";
import { Report, unitName } from "./report";
import { FAMILY_TEXTS } from "./texts";

/** Where and with which name a child signs in. */
export function SignInHelp({ login }: { login: string }) {
  const [open, enter, end] = useTexts(FAMILY_TEXTS).how;
  return (
    <>
      {open}
      <b dir="ltr">dabeideutsch.com/account</b>
      {enter}
      <b dir="ltr">{login}</b>
      {end}
    </>
  );
}

function Subscription({ child }: { child: Child }) {
  const texts = useTexts(FAMILY_TEXTS);
  const { language } = useLanguage();
  const Icon = child.active ? CircleCheck : Gift;
  return (
    <Box>
      <div className="flex flex-wrap items-center justify-between gap-2.5">
        <span>
          <b className="flex items-center gap-1.5">
            <Icon aria-hidden className={`size-5 ${child.active ? "text-[#1f7a4d]" : "text-[#b45309]"}`} />
            {child.active ? texts.active : texts.free}
          </b>
          <span className="text-[14px] text-[#4b5568]">
            {child.seen
              ? `${texts.lastVisit}: ${fullDateAndTime(new Date(child.seen).toISOString(), language)}`
              : texts.neverSeen}
          </span>
        </span>
        {!child.active && (
          <a href={`/app/?child=${child.id}${child.mine ? "&plan=kids" : ""}#shop`} className={actionClass("gold")}>
            {child.mine ? texts.buyKids : texts.buy}
          </a>
        )}
      </div>
      {!child.active && child.mine && <Hint>{texts.freeHint}</Hint>}
    </Box>
  );
}

function Today({ events }: { events: Child["today"] }) {
  const texts = useTexts(FAMILY_TEXTS);
  const keyOf = (event: Child["today"][number]) => `${event.k}|${event.id}|${event.st ?? ""}`;
  // the same exercise done twice is one line
  const shown = events.filter((event, index) => events.findIndex((other) => keyOf(other) === keyOf(event)) === index);
  const names: Record<string, string> = texts.activities;
  return (
    <Box title={texts.today}>
      {shown.length ? (
        <Rows>
          {shown.map((event) => (
            <Row
              key={keyOf(event)}
              label={
                <>
                  {names[event.k] ?? event.k}
                  {event.id && (
                    <>
                      {" · "}
                      <German>{unitName(event.id).replace(/-/g, " ")}</German>
                    </>
                  )}
                </>
              }
            >
              {event.score != null && `${event.score}% `}
              <span className="text-[14px] font-normal text-[#4b5568]">{timeOfDay(event.at)}</span>
            </Row>
          ))}
        </Rows>
      ) : (
        <Hint>{texts.nothingToday}</Hint>
      )}
    </Box>
  );
}

interface ChildViewProps {
  child: Child;
  passwordSaved: boolean;
  onPassword: Send;
  onUnfollow: () => void;
}

export function ChildView({ child, passwordSaved, onPassword, onUnfollow }: ChildViewProps) {
  const texts = useTexts(FAMILY_TEXTS);
  return (
    <>
      <Subscription child={child} />
      <Today events={child.today} />
      {child.report && <Report report={child.report} />}
      <FoldedBox
        title={
          <>
            <Settings aria-hidden className="size-5" /> {texts.settings}
          </>
        }
      >
        {child.mine ? (
          <>
            <p>
              <b>{texts.howTitle}</b>
              <br />
              <SignInHelp login={child.login} />
            </p>
            <PasswordForm send={onPassword} />
            <p role="status" className="font-bold">
              {passwordSaved && texts.saved}
            </p>
          </>
        ) : (
          <p>
            <Action tone="soft" id="un" onClick={onUnfollow}>
              {texts.unfollow}
            </Action>
          </p>
        )}
      </FoldedBox>
    </>
  );
}
