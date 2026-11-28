import { Moon, Sun } from "lucide-react"; // icon library
import { Label } from "../../client/components/ui/label";
import { useColorMode } from "../hooks/useColorMode";
import { cn } from "../utils";
import { ThemeToggler } from "../../components/velora/theme-toggler";
export function DarkModeSwitcher() {
  const [colorMode, setColorMode] = useColorMode(); // "light" | "dark", persisted
  const isInLightMode = colorMode === "light";

  return (
    <div>
        <ThemeToggler
        className="border-none"
        isDark={!isInLightMode}
        onToggle={() => {
            if (typeof setColorMode === "function") {
              setColorMode(isInLightMode ? "dark" : "light");
            }
          }}
      />
    </div>
  );
}

function ModeIcon({ isInLightMode }: { isInLightMode: boolean }) {
  const iconStyle =
    "absolute inset-0 flex items-center justify-center transition-opacity ease-in-out duration-300";
  return (
    <>
      <span
        className={cn(iconStyle, isInLightMode ? "opacity-100" : "opacity-0")}
      >
        <Sun className="size-4 fill-amber-500 stroke-amber-500" />
      </span>
      <span
        className={cn(iconStyle, !isInLightMode ? "opacity-100" : "opacity-0")}
      >
        <Moon className="size-4 fill-slate-600 stroke-slate-600" />
      </span>
    </>
  );
}