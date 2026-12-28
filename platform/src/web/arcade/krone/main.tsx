import "../../../../../10_platform/public/arcade/krone/kingdom.css";
import { ArcadeAccess, startGame } from "../game-page";
import { Krone } from "./krone";
import { useKroneTexts } from "./parts";

function Closed() {
  const texts = useKroneTexts();
  return (
    <main id="panel">
      {texts.needsArcade} · <a href="/arcade/">Arcade</a>
    </main>
  );
}

startGame(<ArcadeAccess>{(isOpen) => (isOpen ? <Krone /> : <Closed />)}</ArcadeAccess>);
