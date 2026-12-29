import { appButton } from "../app/ui";
import { useTexts } from "../lib/language";
import { ACCOUNT_TEXTS } from "./frame-texts";
import { WindowAbove } from "./window-above";

/** The free lessons are done: the packages, once. */
export function TasterWindow({ onClose }: { onClose: () => void }) {
  const texts = useTexts(ACCOUNT_TEXTS).taster;
  return (
    <WindowAbove id="tasterDlg" labelledBy="tasterT" onClose={onClose} className="text-center">
      <h3 id="tasterT" className="m-0 text-[17px] font-bold">
        {texts.title}
      </h3>
      <p className="my-3">{texts.about}</p>
      <div className="flex flex-wrap justify-center gap-2">
        <button
          type="button"
          data-go="shop"
          data-tclose=""
          onClick={onClose}
          className={`btn gold ${appButton("gold")}`}
        >
          {texts.packages}
        </button>
        <button type="button" data-tclose="" onClick={onClose} className={`btn soft ${appButton("soft")}`}>
          {texts.later}
        </button>
      </div>
    </WindowAbove>
  );
}
