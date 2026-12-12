import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import ResumeBuilder from "../app/resume-builder";
import { getResumeView } from "../app/resume-view";
import { getYuchenMetadata } from "../app/yuchen-manager";
import "../app/globals.css";

const params = new URLSearchParams(window.location.search);
const view = getResumeView(Object.fromEntries(params), window.location.hash === "#edit");
if (view.edition) {
  const metadata = getYuchenMetadata(view.edition);
  document.title = metadata.title;
  document.querySelector('meta[name="description"]')?.setAttribute("content", metadata.description);
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ResumeBuilder {...view} />
  </StrictMode>,
);
