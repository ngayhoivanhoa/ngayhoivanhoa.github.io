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
    return segments.pop() || "";
  }

  function renderHeader() {
    const header = document.querySelector("header");
    if (!header) return;

    const page = currentPage();
    const links = navItems.map(([file, label]) => {
      const classes = [];
      if (file === page) classes.push("active");
      if (file === "signup") classes.push("nav-signup");
      const classAttribute = classes.length ? ` class="${classes.join(" ")}"` : "";
      return `<li><a href="${file}"${classAttribute}>${label}</a></li>`;
    }).join("");

    header.innerHTML = `
      <a class="logo" href="${window.location.protocol === "file:" ? "index.html" : "/"}" aria-label="Về trang chủ">NGÀY HỘI VĂN HÓA</a>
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
          <a href="/">Trang chủ</a>
          <a href="signup">Đăng ký tham gia</a>
        </div>
        <div class="footer-column">
          <h3>Quốc gia</h3>
          <a href="vietnam">Việt Nam</a>
          <a href="china">Trung Quốc</a>
          <a href="korea">Hàn Quốc</a>
          <a href="japan">Nhật Bản</a>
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
    if (window.location.protocol !== "file:") return;

    document.querySelectorAll('a[href], form[action]').forEach((element) => {
      const attribute = element.tagName === "FORM" ? "action" : "href";
      const value = element.getAttribute(attribute);
      if (value && (value.startsWith("#") || value.includes("://") || value.startsWith("mailto:"))) return;

      if (value === "" || value === "/" || value === "index") {
        element.setAttribute(attribute, "index.html");
        return;
      }

      const [path, query] = value.split("?");
      const knownPages = ["vietnam", "china", "korea", "japan", "signup", "success", "explore"];
      if (knownPages.includes(path)) {
        element.setAttribute(attribute, `${path}.html${query ? `?${query}` : ""}`);
      }
    });
  }

  renderHeader();
  renderFooter();
  normalizeLocalLinks();

})();
