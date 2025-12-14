import {
  state,
  paginationEl,
  paginationBtnBackEl,
  paginationBtnNextEl,
  paginationNumberBackEl,
  paginationNumberNextEl,
  JOBS_PER_PAGE,
} from "../common.js";
import { renderJobList } from "./JobList.js";

export const renderPaginationBtns = () => {
  //show/hide back button
  state.currentPage > 1
    ? paginationBtnBackEl.classList.remove("pagination__button--hidden")
    : paginationBtnBackEl.classList.add("pagination__button--hidden");

  //show/hide next button
  state.searchJobItems.length - state.currentPage * JOBS_PER_PAGE <= 0
    ? paginationBtnNextEl.classList.add("pagination__button--hidden")
    : paginationBtnNextEl.classList.remove("pagination__button--hidden");

  //update page numbers on buttons
  paginationNumberNextEl.textContent = state.currentPage + 1;
  paginationNumberBackEl.textContent = state.currentPage - 1;

  //unfocus (blur) buttons
  paginationBtnNextEl.blur();
  paginationBtnBackEl.blur();
};

const handlerClick = (e) => {
  //get clicked button element
  const clickedBtnEl = e.target.closest(".pagination__button");

  //stop function if no button clicked
  if (!clickedBtnEl) return;

  //determine if back or next button clicked
  const nextPage = clickedBtnEl.className.includes("--next") ? true : false;

  //update state
  nextPage ? state.currentPage++ : state.currentPage--;

  //render pagination buttons
  renderPaginationBtns();

  // render job items
  renderJobList();
};

paginationEl.addEventListener("click", handlerClick);
