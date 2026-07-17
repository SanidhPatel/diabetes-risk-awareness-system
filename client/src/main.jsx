import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";

import "./index.css";
import App from "./App.jsx";
import muiTheme from "./theme/muiTheme";
import applyDesignTokens from "./theme/applyDesignTokens";
import { AuthProvider } from "./context/AuthContext.jsx";

// Apply the design config as CSS variables before the first render.
applyDesignTokens();

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider theme={muiTheme}>
      <BrowserRouter>
        <AuthProvider>
          <App />
        </AuthProvider>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>
);
