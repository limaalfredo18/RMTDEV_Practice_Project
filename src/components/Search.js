// --- Search Component ---
import {
  state,
  searchInputEl,
  searchFormEl,
  jobListSearchEl,
  numberEl,
  BASE_API_URL,
  getData,
  sortingBtnRecentEl,
  sortingBtnRelevantEl,
  jobDetailsContentEl,
} from "../common.js";
import { renderError } from "./Error.js";
import { renderJobList } from "./JobList.js";
import { renderSpinner } from "./Spinner.js";
import { renderPaginationBtns } from "./Pagination.js";

const submitHandler = async (e) => {
  e.preventDefault();

  // Get the search text
  const searchText = searchInputEl.value;

  // Validation(regular expression)
  const forbiddenPattern = /[0-9]/;
  const patternMatch = forbiddenPattern.test(searchText);
  if (patternMatch) {
    renderError("Your search may not include numbers");
    return;
  }

  // blur the input field
  searchInputEl.blur();

  // clear previous results
  jobListSearchEl.innerHTML = "";
  numberEl.textContent = "0";

  // reset sorting buttons to default (recent)
  sortingBtnRecentEl.classList.remove("sorting__button--active");
  sortingBtnRelevantEl.classList.add("sorting__button--active");

  // render spinner
  renderSpinner("search");

  // fetch search results

  try {
    const data = await getData(`${BASE_API_URL}/jobs?search=${searchText}`);
    // destructure jobItems from data and extract it
    const { jobItems } = data;

    // update state
    state.searchJobItems = jobItems;
    // reset to page 1
    state.currentPage = 1;

    // remove spinner
    renderSpinner("search");
    searchInputEl.value = "";

    // render number of results
    numberEl.textContent = jobItems.length;

    //render and reset pagination buttons
    renderPaginationBtns();

    // render job items in search job list
    renderJobList();
  } catch (err) {
    renderSpinner("search");
    renderError(err.message);
  }
};

searchFormEl.addEventListener("submit", submitHandler);
