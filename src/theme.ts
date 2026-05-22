import { extendTheme, type ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "light",
  useSystemColorMode: false,
};

export const theme = extendTheme({
  config,
  fonts: {
    heading:
      '"Inter", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
    body: '"Inter", "Segoe UI", system-ui, -apple-system, BlinkMacSystemFont, sans-serif',
  },
  styles: {
    global: {
      "html, body": {
        scrollBehavior: "smooth",
      },
      body: {
        letterSpacing: "0",
      },
      "::selection": {
        background: "blue.200",
        color: "gray.900",
      },
    },
  },
  radii: {
    panel: "24px",
  },
  shadows: {
    premium:
      "0 24px 70px rgba(15, 23, 42, 0.12), 0 1px 0 rgba(255, 255, 255, 0.7) inset",
  },
});

