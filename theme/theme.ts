import { createTheme, createBox, createText } from "@shopify/restyle";
import { colors } from "./colors";
import { spacing } from "./spacing";
import { typography } from "./typography";
import { MotiView } from "moti";
import LinearGradient from "react-native-linear-gradient";

export const theme = createTheme({
    colors,
    spacing,
    borderRadii: {
        none: 0,
        sm: 4,
        md: 8,
        lg: 12,
        xl: 16,
        xxl: 20,
        xxxl: 24,
        full: 9999,
    },
    breakpoints: {},
    textVariants: typography.textVariants,
});

export type Theme = typeof theme;

export const Box = createBox<Theme>();
export const Text = createText<Theme>();
export const AnimatedBox = createBox<Theme>(MotiView);
export const GradientBox = createBox<Theme>(LinearGradient);