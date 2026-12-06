const load = (tag, url, onDone) => {
  const box = document.querySelector(tag);
  if (!box) return;
  fetch(url)
    .then((res) => (res.ok ? res.text() : Promise.reject()))
    .then((html) => {
      box.innerHTML = html;
      onDone?.(box);
    });
};
load('header', "static/html/header.html", (box) => {
  new ResizeObserver(() => {
    document.documentElement.style.scrollPaddingTop = `${Math.ceil(box.getBoundingClientRect().height) + 12}px`;
  }).observe(box);
  const path = location.pathname.replace(/(\/index)?\.html$/, "") || "/";
  box.querySelectorAll(".navbar a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === path);
  });
});
load('footer', "static/html/footer.html");