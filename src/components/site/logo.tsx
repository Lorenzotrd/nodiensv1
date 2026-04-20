import Image from "next/image";

import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showMark?: boolean;
  showWordmark?: boolean;
  size?: number;
}

export function LogoMark({
  className,
  size = 28,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <Image
      src="/brand/nodiens-webclip.png"
      alt="Nodiens"
      width={size}
      height={size}
      priority
      className={cn(
        "shrink-0 drop-shadow-[0_0_14px_rgb(153_41_255/0.35)]",
        className,
      )}
    />
  );
}

export function Logo({
  className,
  showMark = true,
  showWordmark = true,
  size = 28,
}: LogoProps) {
  if (showMark && showWordmark) {
    return (
      <span
        className={cn("inline-flex items-center gap-2", className)}
        aria-label="Nodiens"
      >
        <Image
          src="/brand/nodiens-logo.svg"
          alt="Nodiens"
          width={132}
          height={34}
          priority
          className="h-[26px] w-auto drop-shadow-[0_0_14px_rgb(153_41_255/0.25)]"
        />
      </span>
    );
  }

  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      {showMark && <LogoMark size={size} />}
      {showWordmark && (
        <span className="font-heading text-[1.05rem] font-semibold tracking-tight text-foreground">
          Nodiens
        </span>
      )}
    </span>
  );
}
