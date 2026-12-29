(function () {
  function setText(id, text) {
    const element = document.getElementById(id);
    if (element) element.textContent = text;
  }

  function setHtml(id, html) {
    const element = document.getElementById(id);
    if (element) element.innerHTML = html;
  }

  function redirectTo404() {
    if (window.location.protocol === "file:") {
      window.location.replace("404.html");
      return;
    }

    const path = window.location.pathname
      .replace(/\/+$/, "")
      .replace(/\/[^/]*$/, "/");
    window.location.replace(`${path}404.html`);
  }

  function renderDetail() {
    const countryData = window.CountryData;
    if (!countryData) {
      redirectTo404();
      return;
    }

    const item = new URLSearchParams(window.location.search).get("item");
    const detail = item ? countryData[item] : undefined;
    if (!detail) {
      redirectTo404();
      return;
    }

    setText("banner_title", detail.title.toUpperCase());
    setText("banner_description", `Chuyên mục: ${detail.country}`);
    setText("country_label", detail.country);
    setText("main_title", detail.title);

    const image = document.getElementById("main_image");
    if (image) {
      image.src = detail.image;
      image.alt = detail.title;
      image.loading = "eager";
      image.decoding = "async";
    }

    setHtml("overview", detail.overview);
    setText("title_1", detail.title_1);
    setHtml("content_1", detail.content_1);
    setText("title_2", detail.title_2);
    setHtml("content_2", detail.content_2);
    setText("title_3", detail.title_3);
    setHtml("content_3", detail.content_3);
    setText("festival_activity", detail.festival_activity);

    const backLink = document.getElementById("back_link");
    if (backLink && detail.back_page) {
      const page = detail.back_page
        .replace(/^\/+/, "")
        .replace(/\.html$/, "");
      backLink.href = window.location.protocol === "file:" ? `${page}.html` : page;
    }

    const backPage = detail.back_page
      .replace(/^\/+/, "")
      .replace(/\.html$/, "");
    document.querySelectorAll(".navbar a").forEach((link) => {
      const target = link.getAttribute("href");
      link.classList.toggle("active",
        target === backPage ||
        target === `${backPage}.html`);
    });
  }

  renderDetail();
})();
