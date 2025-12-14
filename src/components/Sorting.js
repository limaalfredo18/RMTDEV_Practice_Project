import {
  state,
  sortingEl,
  sortingBtnRecentEl,
  sortingBtnRelevantEl,
} from "../common.js";
import { renderJobList } from "./JobList.js";
import { renderPaginationBtns } from "./Pagination.js";

const clickHandler = (e) => {
  //get clicked button element
  const clickedBtnEl = e.target.closest(".sorting__button");

  //stop function if no button clicked
  if (!clickedBtnEl) return;

  //update state (reset to page 1)
  state.currentPage = 1;

  //check if intention is recent or relevant sorting
  const recent = clickedBtnEl.className.includes("--recent") ? true : false;

  //update active button styling
  if (recent) {
    sortingBtnRecentEl.classList.add("sorting__button--active");
    sortingBtnRelevantEl.classList.remove("sorting__button--active");
  } else {
    sortingBtnRecentEl.classList.remove("sorting__button--active");
    sortingBtnRelevantEl.classList.add("sorting__button--active");
  }

  // sort job items
  if (recent) {
    state.searchJobItems.sort((a, b) => a.daysAgo - b.daysAgo); // newest first
  } else {
    state.searchJobItems.sort((a, b) => b.relevanceScore - a.relevanceScore); // most relevant first
  }
  //render and reset pagination buttons
  renderPaginationBtns();

  //render sorted items
  renderJobList();
};

sortingEl.addEventListener("click", clickHandler);
