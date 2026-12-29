(function () {
  const navItems = [
    ["index", "Trang chủ"],
    ["vietnam", "Việt Nam"],
    ["china", "Trung Quốc"],
    ["korea", "Hàn Quốc"],
    ["japan", "Nhật Bản"],
    ["signup", "Đăng ký tham gia"]
  ];

  function currentPage() {
    if (window.location.protocol === "file:") {
      const fileName = window.location.pathname.split("/").pop().toLowerCase();
      return fileName.replace(/\.html$/, "") || "";
    }
    const segments = window.location.pathname.split("/").filter(Boolean);
    if (segments.length === 0) return "index";
    const route = (segments.pop() || "").replace(/\.html$/, "");
    const knownPages = ["index", "vietnam", "china", "korea", "japan", "signup", "success", "explore", "404"];
    return knownPages.includes(route) ? route : "404";
  }

  function siteBase() {
    const path = window.location.pathname;
    const page = currentPage();
    if (page === "index") {
      const match = path.match(/^(.*\/)index(?:\.html)?$/);
      if (match) return match[1];
      return path.endsWith("/") ? path : "/";
    }

    const suffix = path.endsWith(`/${page}.html`)
      ? `/${page}.html`
      : path.endsWith(`/${page}`)
        ? `/${page}`
        : "";
    return suffix ? path.slice(0, -suffix.length) + "/" : "/";
  }

  function pageUrl(page) {
    if (window.location.protocol === "file:") {
      return page === "index" ? "index.html" : `${page}.html`;
    }
    const base = siteBase();
    return page === "index" ? base : `${base}${page}`;
  }

  function cleanAddressBar() {
    if (window.location.protocol === "file:") return;

    let cleanPath = window.location.pathname;
    if (document.querySelector(".error-card")) {
      const base = cleanPath.replace(/\/[^/]*\/?$/, "/");
      cleanPath = `${base}404`;
    }
    cleanPath = cleanPath.replace(/\/index(?:\.html)?$/, "/");
    cleanPath = cleanPath.replace(/\.html$/, "");
    if (cleanPath === window.location.pathname) return;
    history.replaceState(null, "", `${cleanPath}${window.location.search}${window.location.hash}`);
  }

  function renderHeader() {
    const header = document.querySelector("header");
    if (!header) return;

    const page = currentPage();
    const links = navItems.map(([file, label]) => {
      const classes = [];
      const isActive = file === page;
      if (isActive) classes.push("active");
      if (file === "signup") classes.push("nav-signup");
      const classAttribute = classes.length ? ` class="${classes.join(" ")}"` : "";
      const ariaCurrent = isActive ? ' aria-current="page"' : "";
      return `<li><a href="${pageUrl(file)}"${classAttribute}${ariaCurrent}>${label}</a></li>`;
    }).join("");

    header.innerHTML = `
      <a class="logo" href="${pageUrl("index")}" aria-label="Về trang chủ">NGÀY HỘI VĂN HÓA</a>
      <nav class="navbar"><ul>${links}</ul></nav>
    `;

    if ("ResizeObserver" in window) {
      new ResizeObserver(() => {
        document.documentElement.style.scrollPaddingTop =
          `${Math.ceil(header.getBoundingClientRect().height) + 12}px`;
      }).observe(header);
    }

    if (page === "explore") {
      document.querySelectorAll(".navbar a").forEach((link) => {
        link.classList.remove("active");
      });
    }
  }

  function renderFooter() {
    const footer = document.querySelector("footer");
    if (!footer) return;

    footer.innerHTML = `
      <div class="footer-content">
        <div class="footer-column">
          <h3>Điều hướng</h3>
            <a href="${pageUrl("index")}">Trang chủ</a>
            <a href="${pageUrl("signup")}">Đăng ký tham gia</a>
        </div>
        <div class="footer-column">
          <h3>Quốc gia</h3>
            <a href="${pageUrl("vietnam")}">Việt Nam</a>
            <a href="${pageUrl("china")}">Trung Quốc</a>
            <a href="${pageUrl("korea")}">Hàn Quốc</a>
            <a href="${pageUrl("japan")}">Nhật Bản</a>
        </div>
        <div class="footer-column">
          <h3>Tài nguyên</h3>
          <a href="https://vietnam.travel/" target="_blank" rel="noopener noreferrer">Cổng Du lịch Việt Nam</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2026 Tổ 4 · 12CTIN · Ngày Hội Văn Hóa</p>
        <p>
          <a href="https://ngayhoivanhoa.github.io/" target="_blank" rel="noopener noreferrer">Website</a>
          <span aria-hidden="true">|</span>
          <a href="https://github.com/ngayhoivanhoa/ngayhoivanhoa.github.io"
            target="_blank" rel="noopener noreferrer">GitHub</a>
        </p>
      </div>
    `;
  }

  function scrollToAnchor(anchor) {
    const hash = anchor.getAttribute("href");
    if (!hash || !hash.startsWith("#")) return false;

    const target = document.querySelector(hash);
    if (!target) return false;

    animateScrollTo(target);

    if (target.classList.contains("tab-box") && typeof window.selectTab === "function") {
      const button = document.querySelector(`.tab-btn[data-tab="${target.id}"]`);
      window.selectTab(target.id, button);
    }

    anchor.blur();
    history.pushState(null, "", hash);
    return true;
  }

  function animateScrollTo(target) {
    const header = document.querySelector("header");
    const headerHeight = header ? header.getBoundingClientRect().height : 0;
    const targetTop = target.getBoundingClientRect().top + window.scrollY - headerHeight - 16;
    const startTop = window.scrollY;
    const distance = targetTop - startTop;
    const duration = 1200;

    if (Math.abs(distance) < 5) {
      window.scrollTo(0, targetTop);
      return;
    }

    const startTime = performance.now();

    function step(currentTime) {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      window.scrollTo(0, startTop + distance * eased);

      if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
  }

  document.addEventListener("click", (event) => {
    const anchor = event.target.closest('a[href^="#"]');
    if (anchor && scrollToAnchor(anchor)) event.preventDefault();
  });

  window.addEventListener("load", () => {
    if (!window.location.hash) return;
    const target = document.querySelector(window.location.hash);
    if (target) {
      requestAnimationFrame(() => animateScrollTo(target));
    }
  });

  function normalizeLocalLinks() {
    document.querySelectorAll('a[href], form[action]').forEach((element) => {
      const attribute = element.tagName === "FORM" ? "action" : "href";
      const value = element.getAttribute(attribute);
      if (value && (value.startsWith("#") || value.includes("://") || value.startsWith("mailto:"))) return;

      if (window.location.protocol !== "file:") {
        if (value === "" || value === "/" || value === "index" || value === "index.html") {
          element.setAttribute(attribute, pageUrl("index"));
          return;
        }
        const [path, query] = value.split("?");
        const cleanPath = path.replace(/\.html$/, "").replace(/^\/+/, "");
        const knownPages = ["vietnam", "china", "korea", "japan", "signup", "success", "explore", "404"];
        if (knownPages.includes(cleanPath)) {
          element.setAttribute(attribute, `${pageUrl(cleanPath)}${query ? `?${query}` : ""}`);
        }
        return;
      }

      if (value === "" || value === "/" || value === "index") {
        element.setAttribute(attribute, "index.html");
        return;
      }

      const [path, query] = value.split("?");
      const knownPages = ["vietnam", "china", "korea", "japan", "signup", "success", "explore", "404"];
      if (knownPages.includes(path)) {
        element.setAttribute(attribute, `${path}.html${query ? `?${query}` : ""}`);
      }
    });
  }

  renderHeader();
  renderFooter();
  normalizeLocalLinks();
  cleanAddressBar();

})();
