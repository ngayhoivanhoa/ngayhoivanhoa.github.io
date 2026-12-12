(function () {
  function selectTab(tabId, button) {
    document.querySelectorAll(".tab-box.active, .tab-btn.active").forEach((element) => {
      element.classList.remove("active");
    });

    const tab = document.getElementById(tabId);
    tab?.classList.add("active");
    button?.classList.add("active");
  }

  window.selectTab = selectTab;

  document.addEventListener("click", (event) => {
    const button = event.target.closest(".tab-btn[data-tab]");
    if (button) selectTab(button.dataset.tab, button);
  });
})();
