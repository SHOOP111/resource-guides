// The guide works without JavaScript. Keep search terms out of URLs and storage.
(() => {
  const city = document.getElementById("city");
  const input = document.getElementById("query");
  const count = document.getElementById("count");
  const print = document.getElementById("print");
  const enlarge = document.getElementById("enlarge");
  // Match word starts so a search for “men” skips “women” and “rent” skips “parent”.
  function normalize(value) {
    return value.toLowerCase().replace(/['’]/g, "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
  }

  const sections = Array.from(document.querySelectorAll("main section"), section => {
    const title = section.querySelector("h2").textContent;
    const entries = Array.from(section.querySelectorAll("article"), item => {
      const numbers = Array.from(item.querySelectorAll(".calls a"), a => a.textContent.replace(/-/g, ""));
      const text = [title, item.textContent, item.dataset.keywords, ...numbers].join(" ");
      return {item, areas: item.dataset.area.split(" "), words: " " + normalize(text)};
    });
    return {section, entries, link: document.querySelector('nav a[href="#' + section.id + '"]')};
  });

  function filter() {
    const terms = normalize(input.value).split(" ");
    let total = 0;
    for (const {section, entries, link} of sections) {
      let matches = 0;
      for (const {item, areas, words} of entries) {
        const nearby = !city.value || areas.includes("state") || areas.includes(city.value);
        item.hidden = !nearby || !terms.every(term => words.includes(" " + term));
        if (!item.hidden) matches++;
      }
      section.hidden = link.hidden = matches === 0;
      total += matches;
    }
    const area = city.value && city.value !== "state"
      ? city.selectedOptions[0].textContent + " and statewide"
      : city.selectedOptions[0].textContent;
    const message = total
      ? total + (total === 1 ? " listing" : " listings") + " · " + area
      : "No matches. Try fewer words, clear the filters or call 211.";
    // Avoid announcing the same count for each keystroke.
    if (count.textContent !== message) count.textContent = message;
    print.disabled = !total;
  }

  city.addEventListener("change", filter);
  input.addEventListener("input", filter);
  document.getElementById("reset").addEventListener("click", () => {
    city.value = input.value = "";
    input.focus();
    filter();
  });
  print.addEventListener("click", () => window.print());
  enlarge.addEventListener("click", () => {
    const large = document.documentElement.classList.toggle("large");
    enlarge.setAttribute("aria-pressed", String(large));
  });
  // Browsers can restore form values when navigating back to the guide.
  window.addEventListener("pageshow", filter);
  filter();
  document.getElementById("filters").hidden = enlarge.hidden = false;
})();
