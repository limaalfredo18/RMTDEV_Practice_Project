//-- JobList Component --
import {
  BASE_API_URL,
  JOBS_PER_PAGE,
  state,
  jobListSearchEl,
  jobDetailsContentEl,
  getData,
  jobListBookmarksEl,
} from "../common.js";
import { renderSpinner } from "./Spinner.js";
import renderJobDetails from "./JobDetails.js";
import { renderError } from "./Error.js";

export const renderJobList = (whichJobList = "search") => {
  // determine correct selector for job list (search results list or bookmarks list)
  const jobListEl =
    whichJobList === "search" ? jobListSearchEl : jobListBookmarksEl;

  // remove previous job items
  jobListEl.innerHTML = "";

  //determine correct job items that should be rendered
  let jobItemsToRender;
  if (whichJobList === "search") {
    jobItemsToRender = state.searchJobItems.slice(
      state.currentPage * JOBS_PER_PAGE - JOBS_PER_PAGE,
      state.currentPage * JOBS_PER_PAGE
    );
  } else if (whichJobList === "bookmarks") {
    jobItemsToRender = state.bookmarkJobItems;
  }

  // render job items (from state)
  jobItemsToRender.forEach((jobItem) => {
    const newJobItemHTML = `
        <li class="job-item ${
          state.activeJobItem.id === jobItem.id && "job-item--active"
        }">
          <a class="job-item__link" href='${jobItem.id}'>
            <div class="job-item__badge">${jobItem.badgeLetters}</div>
            <div class="job-item__middle">
              <h3 class="third-heading">${jobItem.title}</h3>
              <p class="job-item__company">${jobItem.company}</p>
              <div class="job-item__extras">
                <p class="job-item__extra">
                  <i class="fa-solid fa-clock job-item__extra-icon"></i>
                 ${jobItem.duration}
                </p>
                <p class="job-item__extra">
                  <i class="fa-solid fa-money-bill job-item__extra-icon"></i>
                  ${jobItem.salary}
                </p>
                <p class="job-item__extra">
                  <i class="fa-solid fa-location-dot job-item__extra-icon"></i>
                  ${jobItem.location}
                </p>
              </div>
            </div>
            <div class="job-item__right">
              <i class="fa-solid fa-bookmark job-item__bookmark-icon ${
                state.bookmarkJobItems.some(
                  (bookmarkJobItem) => bookmarkJobItem.id === jobItem.id
                ) && "job-item__bookmark-icon--bookmarked"
              }"></i>
              <time class="job-item__time">${jobItem.daysAgo}d</time>
            </div>
          </a>
        </li>
      `;
    jobListEl.insertAdjacentHTML("beforeend", newJobItemHTML);
  });
};

const clickHandler = async (e) => {
  //prevent default behavior (page reload )
  e.preventDefault();

  //get the clicked job item element
  const jobItemEl = e.target.closest(".job-item");

  //remove active class from previous active job items
  const previousActiveJobItemEls =
    document.querySelectorAll(".job-item--active");
  previousActiveJobItemEls.forEach((jobIemElWithActiveClass) =>
    jobIemElWithActiveClass.classList.remove("job-item--active")
  );

  //empty the job details section1
  jobDetailsContentEl.innerHTML = "";

  //render spinner
  renderSpinner("job-details");

  // get the job id from the clicked job item
  //const jobId = jobItemEl?.querySelector(".job-item__link").getAttribute("href");
  const id = jobItemEl.children[0].getAttribute("href");

  //update state active job item
  const allJobItems = [...state.searchJobItems, ...state.bookmarkJobItems];
  state.activeJobItem = allJobItems.find((jobItem) => jobItem.id === +id);

  //render Job List again to update bookmark icons
  renderJobList();

  //add id to the URL hash
  window.history.pushState(null, "", `#${id}`);

  //fetch the job details using the job id

  try {
    //fetch job item data
    const data = await getData(`${BASE_API_URL}/jobs/${id}`);
    //extract job item
    const { jobItem } = data;

    //remove spinner
    renderSpinner("job-details");
    //render job details
    renderJobDetails(jobItem);
  } catch (err) {
    renderSpinner("job-details");
    renderError(err.message);
  }
};

jobListSearchEl.addEventListener("click", clickHandler);
jobListBookmarksEl.addEventListener("click", clickHandler);
