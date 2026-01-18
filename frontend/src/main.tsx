import "@/index.css";
import "@/i18n";

import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";

import { App } from "@/App";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
