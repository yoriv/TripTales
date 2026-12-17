import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { ThemeProvider } from "./context/ThemeProvider";
import { ToastProvider } from "./context/ToastProvider";
import { TripStoreProvider } from "./context/TripStore";
import "./styles/index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <TripStoreProvider>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </TripStoreProvider>
      </ToastProvider>
    </ThemeProvider>
  </StrictMode>
);
