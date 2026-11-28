const accessKey = "Iy-l1En4B9NXtcsmb6Z83tgqUiiLA9zE-nbLERTKgYw";
const formEl = document.querySelector("form");
const searchInputEl = document.getElementById("search-input");
const searchResultsEl = document.querySelector(".search-results");
const showMoreButtonEl = document.getElementById("show-more-button");

let inputData = "";
let page = 1;

async function searchImages() {
  inputData = searchInputEl.value.trim().toLowerCase();

  // ✅ Corrected: use backticks for template literal
  const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accessKey}`;

  try {
    const response = await fetch(url);
    const data = await response.json();

    // Clear previous results
    if (page === 1) {
      searchResultsEl.innerHTML = "";
    }

    const results = data.results;

    // Filter results that are actually related to the keyword
    const filteredResults = results.filter((result) => {
      const alt = result.alt_description?.toLowerCase() || "";
      const desc = result.description?.toLowerCase() || "";
      return alt.includes(inputData) || desc.includes(inputData);
    });

    // If no relevant results found
    if (filteredResults.length === 0) {
      const notFoundMessage = document.createElement("p");
      notFoundMessage.textContent = "Search Not Found";
      notFoundMessage.style.color = "red";
      notFoundMessage.style.fontSize = "18px";
      notFoundMessage.style.marginTop = "20px";
      searchResultsEl.appendChild(notFoundMessage);
      showMoreButtonEl.style.display = "none";
      return;
    }

    // Show filtered image results
    filteredResults.forEach((result) => {
      const imageWrapper = document.createElement("div");
      imageWrapper.classList.add("search-result");

      const image = document.createElement("img");
      image.src = result.urls.small;
      image.alt = result.alt_description || "Unsplash Image";

      const imageLink = document.createElement("a");
      imageLink.href = result.links.html;
      imageLink.target = "_blank";
      imageLink.textContent = result.alt_description || "View Image";

      imageWrapper.appendChild(image);
      imageWrapper.appendChild(imageLink);
      searchResultsEl.appendChild(imageWrapper);
    });

    page++;
    showMoreButtonEl.style.display = "block";
  } catch (error) {
    console.error("Error fetching images:", error);
    alert("Something went wrong while fetching images.");
  }
}

formEl.addEventListener("submit", (event) => {
  event.preventDefault();
  if (searchInputEl.value.trim() === "") {
    alert("Please enter a search term.");
    return;
  }
  page = 1;
  searchImages();
});

showMoreButtonEl.addEventListener("click", () => {
  searchImages();
});
