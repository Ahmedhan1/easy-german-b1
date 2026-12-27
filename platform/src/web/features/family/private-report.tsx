import { useCallback, useEffect, useState } from "react";
import { useTexts } from "../../lib/language";
import { getReport, type ReportLink } from "./family-api";
import { Action, Box } from "./parts";
import { Report } from "./report";
import { REPORT_TEXTS } from "./texts";

/** The page behind a private link: the report, or the weekly e-mail being confirmed or stopped. */
export function PrivateReport({ link }: { link: ReportLink }) {
  const texts = useTexts(REPORT_TEXTS);
  const [result, setResult] = useState<Awaited<ReturnType<typeof getReport>>>();
  const load = useCallback(async () => setResult(await getReport(link)), [link]);
  useEffect(() => {
    // mail programs open links to check them: only a click by a person changes the subscription
    if (!link.action) void load();
  }, [link, load]);

  if (link.action && !result) {
    return (
      <Box title={texts.mailTitle}>
        <Action tone="gold" id="go" onClick={() => void load()}>
          {link.action === "ok" ? texts.mailConfirm : texts.mailStop}
        </Action>
      </Box>
    );
  }
  if (!result) return "…";
  if (!result.ok) return <Box>{texts.badLink}</Box>;
  if ("act" in result) return <Box title={result.act === "ok" ? texts.mailConfirmed : texts.mailStopped} />;
  return <Report report={result} />;
}
