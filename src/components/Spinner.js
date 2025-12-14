import { spinnerSearchEl, spinnerJobDetailsEl } from "../common.js";

// --- Spinner Component ---

export const renderSpinner = (whichSpinner) => {
  const spinnerEl =
    whichSpinner === "search" ? spinnerSearchEl : spinnerJobDetailsEl;
  spinnerEl.classList.toggle("spinner--visible");
};
