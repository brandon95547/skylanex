// The changelog's product filter. Without JavaScript every release is simply listed.
const filter = document.querySelector("[data-changelog-filter]");
if (filter) {
  const select = filter.querySelector("select");
  const show = () => {
    for (const release of document.querySelectorAll("[data-product]")) {
      release.hidden = Boolean(select.value) && release.dataset.product !== select.value;
    }
  };
  filter.hidden = false;
  select.addEventListener("change", show);
  // The browser may bring an earlier choice back with the page.
  show();
}
