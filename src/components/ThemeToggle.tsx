import { IconButton, Tooltip, useColorMode } from "@chakra-ui/react";
import { MoonStar, SunMedium } from "lucide-react";

export function ThemeToggle() {
  const { colorMode, toggleColorMode } = useColorMode();
  const isDark = colorMode === "dark";
  const label = isDark ? "Ativar modo claro" : "Ativar modo escuro";
  const Icon = isDark ? SunMedium : MoonStar;

  return (
    <Tooltip label={label}>
      <IconButton
        aria-label={label}
        borderRadius="full"
        icon={<Icon size={18} />}
        onClick={toggleColorMode}
        size="sm"
        variant="ghost"
      />
    </Tooltip>
  );
}

