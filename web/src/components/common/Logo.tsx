import logo from "@/assets/logo.png";
import { cn } from "@/lib/utils";

interface LogoProps {
  justImg?: boolean;
  justTxt?: boolean;
  className?: string;
}

export const Logo = ({ justImg, justTxt, className }: LogoProps) => {
  return (
    <div
      className={cn(
        "flex flex-row justify-center items-center gap-2",
        className,
      )}
    >
      {!justTxt && <img src={logo} alt="Logo" className="h-8" />}
      {!justImg && (
        <span className="text-xl font-semibold">
          Expen<span className="text-primary">See</span>
        </span>
      )}
    </div>
  );
};
