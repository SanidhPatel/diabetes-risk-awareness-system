import { createTheme } from "@mui/material/styles";
import designConfig from "../config/designConfig";

// Build the Material UI theme from the same single design config,
// so MUI components match the rest of the app automatically.
const c = designConfig;

const muiTheme = createTheme({
  palette: {
    primary: { main: c.colors.primary, dark: c.colors.primaryDark },
    secondary: { main: c.colors.secondary, dark: c.colors.secondaryDark },
    success: { main: c.colors.success },
    error: { main: c.colors.danger },
    warning: { main: c.colors.warning },
    info: { main: c.colors.info },
    background: { default: c.colors.background, paper: c.colors.surface },
    text: { primary: c.colors.text, secondary: c.colors.textMuted },
  },
  typography: {
    fontFamily: c.font.family,
    button: { textTransform: "none", fontWeight: c.font.weight.semibold },
  },
  shape: { borderRadius: 14 },
  components: {
    // Rounded, premium-looking buttons and inputs by default.
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: c.radius.md, paddingInline: "1.25rem", paddingBlock: "0.6rem" },
      },
    },
    MuiOutlinedInput: {
      styleOverrides: { root: { borderRadius: c.radius.md } },
    },
    MuiPaper: {
      styleOverrides: { rounded: { borderRadius: c.radius.lg } },
    },
  },
});

export default muiTheme;
