import {
  state,
  bookmarksBtnEl,
  jobListBookmarksEl,
  jobDetailsEl,
} from "../common.js";
import { renderJobList } from "./JobList.js";

const clickHandler = (e) => {
  // don't continue if not clicking on bookmark button
  const btn = e.target.className.includes("bookmark");
  if (!btn) return;

  //update state
  if (
    state.bookmarkJobItems.some(
      (bookmarkJobItem) => bookmarkJobItem.id === state.activeJobItem.id
    )
  ) {
    state.bookmarkJobItems = state.bookmarkJobItems.filter(
      (bookmarkJobItem) => bookmarkJobItem.id !== state.activeJobItem.id
    );
  } else {
    state.bookmarkJobItems.push(state.activeJobItem);
  }

  //persist bookmarks to local storage
  localStorage.setItem(
    "bookmarkJobItems",
    JSON.stringify(state.bookmarkJobItems)
  );

  //update bookmarks icon in job details
  const iconEl = document.querySelector(".job-info__bookmark-icon");
  iconEl.classList.toggle("job-info__bookmark-icon--bookmarked");

  //render Search job list again to update bookmark icons
  renderJobList();
};

function mouseEnterHandler() {
  // make bookmarks button look active
  bookmarksBtnEl.classList.add("bookmarks-btn--active");
  // make job list visible
  jobListBookmarksEl.classList.add("job-list--visible");

  // render bookmarks job list
  renderJobList("bookmarks");
}

const mouseLeaveHandler = () => {
  // remove active look from bookmarks button
  bookmarksBtnEl.classList.remove("bookmarks-btn--active");
  // hide job list
  jobListBookmarksEl.classList.remove("job-list--visible");
};

jobDetailsEl.addEventListener("click", clickHandler);
bookmarksBtnEl.addEventListener("mouseenter", mouseEnterHandler);
jobListBookmarksEl.addEventListener("mouseleave", mouseLeaveHandler);
