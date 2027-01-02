/** A question that opens its answer. */
export const Question = ({ question, answer }: { question: string; answer: string }) => (
  <details className="group mb-2.5 rounded-[14px] border border-line bg-white px-[22px] py-[18px]">
    <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold max-[901px]:min-h-11">
      {question}
      <span aria-hidden className="text-[22px]/none text-muted">
        <span className="group-open:hidden">+</span>
        <span className="hidden group-open:inline">–</span>
      </span>
    </summary>
    <p className="mt-2.5 text-muted">{answer}</p>
  </details>
);
