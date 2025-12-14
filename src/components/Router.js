import {
  BASE_API_URL,
  state,
  jobDetailsContentEl,
  getData,
} from "../common.js";

import { renderError } from "./Error.js";
import { renderSpinner } from "./Spinner.js";
import { renderJobList } from "./JobList.js";
import renderJobDetails from "./JobDetails.js";

const loadChangeHandler = async () => {
  //remove active class from previous active job items
  const previousActiveJobItemEls =
    document.querySelectorAll(".job-item--active");
  previousActiveJobItemEls.forEach((jobIemElWithActiveClass) =>
    jobIemElWithActiveClass.classList.remove("job-item--active")
  );

  // get id from url
  //const id = window.location.hash.slice(1);
  const id = window.location.hash.substring(1);

  if (id) {
    // remove previous job details content
    jobDetailsContentEl.innerHTML = "";

    // render spinner
    renderSpinner("job-details");

    // fetch job details
    try {
      //fetch job item data
      const data = await getData(`${BASE_API_URL}/jobs/${id}`);

      //extract job item
      const { jobItem } = data;

      //update state active job item
      state.activeJobItem = jobItem;

      //render Search job list again to update bookmark icons
      renderJobList();

      //remove spinner
      renderSpinner("job-details");
      //render job details
      renderJobDetails(jobItem);
    } catch (err) {
      renderSpinner("job-details");
      renderError(err.message);
    }
  }
};

window.addEventListener("DOMContentLoaded", loadChangeHandler);
window.addEventListener("hashchange", loadChangeHandler);
