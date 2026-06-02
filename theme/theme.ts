import { createTheme } from "@shopify/restyle";

export const theme = createTheme({
    colors: {
        background: "#FFFFFF",
        primary: "#030213",
        burgundy: "#5f2f3a",
        gold: "#EFCB4D",
        text: "#030213",
    },

    spacing: {
        xs: 4,
        s: 8,
        m: 16,
        l: 24,
        xl: 32,
    },

    borderRadii: {
        sm: 4,
        md: 8,
        lg: 12,
    },
});

export type Theme = typeof theme;