import { Check, Copy } from "lucide-react";
import { useTexts } from "../lib/language";
import { useCopy } from "../lib/use-copy";
import { Button } from "./button";

const COPY = { ar: "انسخ", en: "Copy", de: "Kopieren" };

export function CopyButton({ value, label = "" }: { value: string; label?: string }) {
  const copy = useTexts(COPY);
  const { copy: write, done } = useCopy();
  const Icon = done ? Check : Copy;
  return (
    <Button
      variant="soft"
      size="small"
      aria-label={`${copy} ${label}`.trim()}
      data-copy={value}
      onClick={() => void write(value, copy)}
    >
      <Icon aria-hidden className="size-4" />
    </Button>
  );
}
