import { Hono } from "hono";
import { type Api, upkeep } from "../api/context";
import { signInWithGoogle } from "./google";
import { askForPassword, choosePassword, confirmEmail } from "./mail-links";
import { registerAccount } from "./register";
import { signIn, signOut, signOutEverywhere } from "./sign-in";

/** Everything below /api/auth: how students and parents get into their account. */
export const authRoutes = new Hono<Api>()
  .use(upkeep)
  .post("/register", registerAccount)
  .post("/login", signIn)
  .post("/google", signInWithGoogle)
  .get("/verify", confirmEmail)
  .post("/forgot", askForPassword)
  .post("/reset", choosePassword)
  .all("/logout", signOut)
  .post("/logout-all", signOutEverywhere);
