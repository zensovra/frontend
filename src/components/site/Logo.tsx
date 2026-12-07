import logoImg from "@/assets/logo.png";
import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <img
      src={logoImg}
      alt="Zensvora"
      className={cn("h-auto w-40 object-contain object-left", className)}
    />
  );
}
