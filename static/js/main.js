history.scrollRestoration = "manual";
function select(tab, button) {
  document.querySelectorAll(".tab-box.active, .tab-btn.active").forEach(el => {
    el.classList.remove("active");
  });
  document.getElementById(tab)?.classList.add("active");
  button?.classList.add("active");
}
