import { useState } from "react";
import type { AdminHost } from "../../admin/host";
import { AppButton, appInput } from "../../app/ui";
import { whatsappLink } from "../../lib/whatsapp";
import { German, Pill } from "../student/parts";
import { Cell, Choices, cairoTime, SaveButton, SMALL, Table, TableRow } from "./kit";

export interface Question {
  id: number;
  created: string;
  topic: string;
  name: string;
  phone: string;
  message: string;
  answer: string | null;
  status: string;
}

function QuestionRow({ host, question }: { host: AdminHost; question: Question }) {
  const { id, created, topic, name, phone, message } = question;
  const [answer, setAnswer] = useState(question.answer ?? "");
  const [status, setStatus] = useState(question.status);
  const save = async (as = status) => (await host.send("questions", { id, answer, status: as })).ok;
  return (
    <TableRow>
      <Cell label="التاريخ">
        <span className={SMALL}>{cairoTime(created)}</span>
        <br />
        <Pill>{topic}</Pill>
      </Cell>
      <Cell label="من">
        <b>{name}</b>
        <br />
        <German>{phone}</German>
      </Cell>
      <Cell label="السؤال">
        <div className="max-w-90 whitespace-pre-wrap">{message}</div>
      </Cell>
      <Cell label="الرد">
        <textarea
          id={`a${id}`}
          aria-label="الرد على السؤال"
          rows={3}
          value={answer}
          onChange={({ target }) => setAnswer(target.value)}
          className={appInput}
        />
        <Choices
          id={`s${id}`}
          aria-label="حالة السؤال"
          choices={[
            ["new", "جديد"],
            ["answered", "اترد عليه"],
          ]}
          value={status}
          onChange={({ target }) => setStatus(target.value)}
          className="my-1.5"
        />
        <div className="flex flex-wrap gap-2">
          <SaveButton key={answer + status} data-q={id} onSave={save}>
            حفظ
          </SaveButton>
          <AppButton
            variant="whatsapp"
            data-wa={id}
            onClick={async () => {
              window.open(whatsappLink(phone, answer), "_blank");
              if (await save("answered")) setStatus("answered");
            }}
          >
            رد على واتساب
          </AppButton>
        </div>
      </Cell>
    </TableRow>
  );
}

export const QuestionsPage = ({ host, questions }: { host: AdminHost; questions: Question[] }) => (
  <>
    <h2>الأسئلة</h2>
    <Table head={["التاريخ", "من", "السؤال", "الرد"]} empty="مفيش أسئلة.">
      {questions.map((question) => (
        <QuestionRow key={question.id} host={host} question={question} />
      ))}
    </Table>
  </>
);
