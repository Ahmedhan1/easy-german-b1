import "../../../../../10_platform/public/arcade/kurier/kurier.css";
import { ArcadeAccess, startGame } from "../game-page";
import { Kurier } from "./kurier";

startGame(<ArcadeAccess>{(isOpen) => <Kurier isOpen={isOpen} />}</ArcadeAccess>);
