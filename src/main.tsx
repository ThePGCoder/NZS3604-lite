import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

import '@fontsource-variable/inter';
import '@fontsource/krona-one';
import '@fontsource/corinthia';
import '@fontsource-variable/open-sans';
import '@fontsource/codystar';

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>
);
