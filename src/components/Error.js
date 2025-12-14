import { errorEl, errorTextEl, DEFAULT_DISPLAY_TIME } from "../common.js";

// --- Error Component ---

export const renderError = (message = "something went wrong") => {
  errorTextEl.textContent = message;
  errorEl.classList.add("error--visible");

  setTimeout(() => {
    errorEl.classList.remove("error--visible");
  }, DEFAULT_DISPLAY_TIME);
  return;
};
