import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { useTexts } from "../lib/language";
import { Button } from "./button";

const COPY = { ar: "انسخ", en: "Copy", de: "Kopieren" };

export function CopyButton({ value, label = "" }: { value: string; label?: string }) {
  const copy = useTexts(COPY);
  const [done, setDone] = useState(false);
  const write = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setDone(true);
      setTimeout(() => setDone(false), 1500);
    } catch {
      // no permission: the text is offered for copying by hand
      prompt(copy, value);
    }
  };
  const Icon = done ? Check : Copy;
  return (
    <Button
      variant="soft"
      size="small"
      aria-label={`${copy} ${label}`.trim()}
      data-copy={value}
      onClick={() => void write()}
    >
      <Icon aria-hidden className="size-4" />
    </Button>
  );
}
