import crest from "@/assets/atletico-roverdicre-logo.png";
import { initials } from "@/lib/season";
import { cn } from "@/lib/utils";

interface TeamBadgeProps {
  name: string;
  isFalco: boolean;
  size: "md" | "sm";
}

/** Stemma del Falco, oppure un cerchio con le iniziali dell'avversario. */
export const TeamBadge = ({ name, isFalco, size }: TeamBadgeProps) => {
  if (isFalco) {
    return (
      <img
        src={crest}
        alt=""
        className={cn("object-contain", size === "md" ? "h-[58px] w-12" : "h-[43px] w-9")}
      />
    );
  }
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex items-center justify-center rounded-full bg-falco-chip font-semibold text-falco-soft shadow-[inset_0_0_0_1px_rgba(241,237,233,.1)]",
        size === "md" ? "my-[3px] h-[52px] w-[52px] text-[15px]" : "mb-0.5 mt-px h-10 w-10 text-[13px]",
      )}
    >
      {initials(name)}
    </span>
  );
};
