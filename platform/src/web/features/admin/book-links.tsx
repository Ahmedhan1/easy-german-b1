import { AppButton } from "../../app/ui";
import { bookPlaces } from "./book-places";

const lookOf = (share: number) => (share === 1 ? "text-[#0a6b35]" : share >= 0.6 ? "text-[#8a5a00]" : "text-[#b42318]");

/** Opens the student's own page of the book with the answers in it, to read only (the page itself listens: desk.js). */
export function BookLinks({ user, reference, text }: { user: number; reference: unknown; text: string }) {
  const places = bookPlaces(reference, text);
  if (!places) return null;
  return (
    <div className="mt-1.5 flex flex-wrap gap-1.5">
      <AppButton variant="soft" data-inbook={places.page} data-u={user}>
        📚 افتح صفحته في الكتاب بإجاباته ↗
      </AppButton>
      {places.exercises.map(({ number, score, share, address }) => (
        <AppButton key={number} variant="soft" data-inbook={address} data-u={user}>
          <span className={share === undefined ? "" : lookOf(share)}>
            تمرين {number} {score ? <bdi dir="ltr">{score}</bdi> : "✍️"}
          </span>
        </AppButton>
      ))}
    </div>
  );
}
