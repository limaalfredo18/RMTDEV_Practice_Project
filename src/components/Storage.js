import { state } from "../common.js";

// Load bookmarks from local storage

const loadBookmarksFromStorage = () => {
  try {
    const storageJobItemsData = JSON.parse(
      localStorage.getItem("bookmarkJobItems") || "[]"
    );
    state.bookmarkJobItems = storageJobItemsData;
  } catch (error) {
    console.error("Error loading bookmarks:", error);
    state.bookmarkJobItems = [];
  }
};
loadBookmarksFromStorage();
