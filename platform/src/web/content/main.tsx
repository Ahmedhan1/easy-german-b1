import { hydrateRoot } from "react-dom/client";
import { decideLanguage } from "../lib/first-language";
import { forget } from "../lib/storage";
import { reportError } from "../lib/telemetry";
import { listenToExamples } from "./examples";
import { PageBottom, PageTop } from "./frame";
import { pageLanguage } from "./pages";

addEventListener("error", (event) => reportError(event.error ?? event.message));
addEventListener("unhandledrejection", (event) => reportError(event.reason));

const page = pageLanguage();
decideLanguage(page);
const [top, bottom] = ["top", "bottom"].map((id) => document.getElementById(id));
if (!top || !bottom) throw new Error("the page has no place for its header and footer");
hydrateRoot(top, <PageTop page={page} />);
hydrateRoot(bottom, <PageBottom page={page} />);
listenToExamples();
// two courses have more to do than to be read
if (document.querySelector(".ph")) void import("./pronunciation").then((course) => course.startPronunciation(page));
if (document.getElementById("tf")) void import("./job-forms").then((forms) => forms.startJobForms(page));
forget(() => sessionStorage, "dd_retry");
