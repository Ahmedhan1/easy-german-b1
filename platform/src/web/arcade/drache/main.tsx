import "../../../../../10_platform/public/arcade/drache/game.css";
import { ArcadeOnly, startGame } from "../game-page";
import { Drache } from "./drache";

startGame(
  <ArcadeOnly>
    <Drache />
  </ArcadeOnly>,
);
