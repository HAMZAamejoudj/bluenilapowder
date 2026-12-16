import { Box, Camera, Layers, Package } from "lucide-react";

type PlaceholderType =
  | "stone-hero"
  | "stone-texture"
  | "packaging-bulk"
  | "packaging-retail"
  | "format-comparison";

export function ProductPlaceholderVisual({
  type = "stone-hero",
  label,
}: {
  type?: PlaceholderType;
  label: string;
}) {
  const Icon =
    type === "packaging-bulk" || type === "packaging-retail"
      ? Package
      : type === "format-comparison"
        ? Layers
        : Box;

  return (
    <div className="flex h-full w-full flex-col items-center justify-center bg-surface-secondary p-6 text-center text-indigo-primary">
      <div className="flex h-14 w-14 items-center justify-center rounded-full border border-indigo-primary/20 bg-white">
        <Icon className="h-6 w-6 text-indigo-primary" />
      </div>
      <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-text-secondary">
        <Camera className="h-3.5 w-3.5 text-nila-accent" />
        <span>Specification Placeholder</span>
      </div>
      <p className="mt-3 max-w-xs text-xs font-medium leading-relaxed text-text-secondary">
        {label}
      </p>
    </div>
  );
}
