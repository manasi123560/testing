/* =====================================================================
   header.js
   Dynamically builds the CU-style header (topbar + logo row + navbar)
   and injects it into <div id="site-header"></div> on ANY page.

   Just include:
     <div id="site-header"></div>
     <script src="header.js"></script>
   on every page and the whole header appears — single source of truth.
===================================================================== */

(function () {

  /* ---------------- 1. CONFIG (edit menu here, reflects everywhere) ---------------- */
  const CONFIG = {
    logoText: { name: "CHANDIGARH UNIVERSITY", tagline: "Discover. Learn. Empower." },
    helplineNumber: "1800-121-288800",
    topLinks: [
      { label: "CAMPUSES", href: "#" },
      { label: "INTERNATIONAL", href: "#" },
      { label: "LIBRARY", href: "#" },
      { label: "STUDENT SERVICES", href: "#" },
      { label: "CAREER", href: "#" },
      { label: "BLOGS", href: "#" },
      { label: "CU PODCAST", href: "#" },
      { label: "CONTACT US", href: "#" }
    ],
    socials: [
      { icon: "bi-facebook", href: "#" },
      { icon: "bi-twitter-x", href: "#" },
      { icon: "bi-linkedin", href: "#" },
      { icon: "bi-instagram", href: "#" },
      { icon: "bi-youtube", href: "#" },
      { icon: "bi-at", href: "#" }
    ],
    slideMessages: [
      { small: "Admission Helpline", big: "1800-121-288800" },
      { small: "Apply Now for 2026", big: "Batch Admissions Open" },
      { small: "Scholarships Available", big: "Up to 100% Tuition Waiver" },
      { small: "Ranked #1 Private University", big: "NIRF 2025" },
      { small: "24x7 Support", big: "Talk to Our Counsellor" }
    ],
    mainNav: [
      {
        label: "ABOUT",
        href: "about.html",
        items: [
          { label: "Our Story", href: "our-story.html" },
          { label: "Leadership", href: "leadership.html" },
          { label: "Accreditations", href: "accreditations.html" },
          { label: "Awards & Rankings", href: "awards-rankings.html" },
          { label: "Media", href: "media.html" }
        ]
      },

      {
        label: "PROGRAMS",
        href: "programs.html",
        items: [
          { label: "Undergraduate", href: "undergraduate.html" },
          { label: "Postgraduate", href: "postgraduate.html" },
          { label: "Doctoral (PhD)", href: "phd.html" },
          { label: "Diploma", href: "diploma.html" },
          { label: "Online Programs", href: "online-programs.html" }
        ]
      },

      {
        label: "ACADEMICS",
        href: "academics.html",
        items: [
          { label: "Schools & Departments", href: "schools-departments.html" },
          { label: "Faculty", href: "faculty.html" },
          { label: "Academic Calendar", href: "academic-calendar.html" },
          { label: "Exam Cell", href: "exam-cell.html" }
        ]
      },

      {
        label: "ADMISSIONS",
        href: "admissions.html",
        items: [
          { label: "UG Admissions", href: "ug-admissions.html" },
          { label: "PG Admissions", href: "pg-admissions.html" },
          { label: "International Admissions", href: "international-admissions.html" },
          { label: "Scholarships", href: "scholarships.html" },
          { label: "Fee Structure", href: "fee-structure.html" }
        ]
      },

      {
        label: "CAMPUS LIFE",
        href: "campus-life.html",
        items: [
          { label: "Hostel", href: "hostel.html" },
          { label: "Clubs & Societies", href: "clubs.html" },
          { label: "Sports", href: "sports.html" },
          { label: "Events", href: "events.html" },
          { label: "Campus Tour", href: "campus-tour.html" }
        ]
      },

      {
        label: "PLACEMENTS",
        href: "placements.html",
        items: [
          { label: "Placement Report", href: "placement-report.html" },
          { label: "Top Recruiters", href: "top-recruiters.html" },
          { label: "Training & Development", href: "training-development.html" }
        ]
      },

      {
        label: "RESEARCH & INNOVATION",
        href: "research.html",
        items: [
          { label: "Research Centers", href: "research-centers.html" },
          { label: "Publications", href: "publications.html" },
          { label: "Patents", href: "patents.html" },
          { label: "Incubation Cell", href: "incubation-cell.html" }
        ]
      },

      {
        label: "CAREERS",
        href: "careers.html",
        items: [
          { label: "Faculty Recruitment", href: "faculty-recruitment.html" },
          { label: "Staff Recruitment", href: "staff-recruitment.html" },
          { label: "Current Openings", href: "current-openings.html" },
          { label: "Apply Online", href: "apply-online.html" }
        ]
      },
      {
        label: "Admissions",
        href: "careers.html",
        items: [
          { label: "Faculty Recruitment", href: "faculty-recruitment.html" },
          { label: "Staff Recruitment", href: "staff-recruitment.html" },
          { label: "Current Openings", href: "current-openings.html" },
          { label: "Apply Online", href: "apply-online.html" }
        ]
      }
    ]
  };

  /* ---------------- 2. BUILD HTML STRINGS ---------------- */

  function buildTopbar() {
    const links = CONFIG.topLinks
      .map((l, i) => `<a href="${l.href}">${l.label}</a>${i < CONFIG.topLinks.length - 1 ? '<span class="cu-divider">|</span>' : ''}`)
      .join("");

    const socials = CONFIG.socials
      .map(s => `<a href="${s.href}" aria-label="social"><i class="bi ${s.icon}"></i></a>`)
      .join("");

    return `
    <div class="cu-topbar" id="cuTopbar">
      <div class="container-fluid d-flex align-items-center justify-content-between h-100 px-3">
        <button class="cu-arrow-btn d-none d-md-inline" aria-label="prev"><i class="bi bi-chevron-left"></i></button>

        <div class="d-none d-lg-flex align-items-center flex-nowrap overflow-hidden">
          ${links}
        </div>

        <div class="d-flex align-items-center gap-2 ms-auto">
          <a href="#" class="d-none d-sm-inline"><i class="bi bi-whatsapp me-1"></i>Whatsapp</a>
          <span class="cu-divider d-none d-sm-inline">|</span>
          <a href="#" class="d-none d-sm-inline"><i class="bi bi-telephone-fill me-1"></i>Call Us</a>
          <span class="cu-divider d-none d-sm-inline">|</span>
          <a href="#" class="d-none d-md-inline"><i class="bi bi-camera-fill me-1"></i>360&deg;</a>
          <div class="cu-social d-none d-md-flex ms-2">${socials}</div>
        </div>

        <button class="cu-arrow-btn d-none d-md-inline" aria-label="next"><i class="bi bi-chevron-right"></i></button>
      </div>
    </div>`;
  }

  function buildSlideTrack() {
    // duplicate first message at the end for seamless loop illusion
    const msgs = [...CONFIG.slideMessages, CONFIG.slideMessages[0]];
    const rows = msgs.map(m => `<div><small>${m.small}</small><strong>${m.big}</strong></div>`).join("");
    return rows;
  }

  function buildMainRow() {
    return `
    <div class="cu-mainrow">
      <div class="container-fluid px-3 px-lg-4">
        <div class="row align-items-center gy-2">

          <div id="cuHeaderLeft" class="col-6 col-lg-3">
            <a href="index.html" class="d-flex align-items-center text-decoration-none cu-logo">
              <div class="cu-brand-text">
                <div class="cu-name">CU</div>
                <div class="cu-tagline">${CONFIG.logoText.tagline}</div>
              </div>
            </a>
          </div>

          <div class="col-lg-6 d-none d-lg-flex justify-content-center cu-toplinks">
            ${CONFIG.topLinks.map(l => `<a href="${l.href}">${l.label}</a>`).join("")}
          </div>

          <div class="col-6 col-lg-3 d-flex justify-content-end align-items-center">
            <div class="cu-helpline-wrap">
              <div class="cu-helpline">
                <div class="cu-phone-icon"><i class="bi bi-telephone-fill"></i></div>
                <div class="cu-slide-text">
                  <div class="cu-slide-track" id="cuSlideTrack">
                    ${buildSlideTrack()}
                  </div>
                </div>
                <div class="cu-hamburger" role="button" aria-label="menu">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </div>
            <button class="cu-search-btn d-none d-lg-inline" aria-label="search"><i class="bi bi-search"></i></button>
          </div>

        </div>
      </div>
    </div>`;
  }

  function buildNavItem(item, idx) {
    const id = `cuDrop${idx}`;
    if (!item.items || !item.items.length) {
      return `<li class="nav-item"><a class="nav-link" href="${item.href}">${item.label}</a></li>`;
    }
    return `
    <li class="nav-item dropdown">
      <a class="nav-link dropdown-toggle" href="${item.href}" id="${id}" role="button"
         data-bs-toggle="dropdown" aria-expanded="false">${item.label}</a>
      <ul class="dropdown-menu" aria-labelledby="${id}">
        ${item.items.map(sub => `<li><a class="dropdown-item" href="#">${sub}</a></li>`).join("")}
      </ul>
    </li>`;
  }

  function buildMainNav() {
    const items = CONFIG.mainNav.map(buildNavItem).join("");
    return `
    <nav class="navbar navbar-expand-lg cu-mainnav" id="cuMainNav">
      <div class="container-fluid px-3 px-lg-4">
        <button class="navbar-toggler text-white border-0" type="button"
                data-bs-toggle="collapse" data-bs-target="#cuNavCollapse"
                aria-controls="cuNavCollapse" aria-expanded="false" aria-label="Toggle navigation">
          <i class="bi bi-list text-white fs-3"></i>
        </button>
        <div class="collapse navbar-collapse" id="cuNavCollapse">
          <ul class="navbar-nav w-100">
            ${items}
          </ul>
        </div>
      </div>
    </nav>`;
  }

  function buildHeader() {
    return `
      <div class="cu-header">
        ${buildTopbar()}
        ${buildMainRow()}
        ${buildMainNav()}
      </div>
    `;
  }

  /* ---------------- 3. INJECT ---------------- */
  function initNavbar() {
    const mount = document.getElementById("site-header");
    if (!mount || mount.dataset.navbarInitialized === "true") {
      return;
    }

    mount.dataset.navbarInitialized = "true";
    mount.innerHTML = buildHeader();

    const headerEl = mount.querySelector('.cu-header');

    /* make setBodyPadding available to other helpers */
    let setBodyPadding = null;

    /* ---------------- 4. BEHAVIOR: scroll collapses topbar + sticky nav ---------------- */
    const topbar = document.getElementById("cuTopbar");
    const mainNav = document.getElementById("cuMainNav");

    if (topbar && mainNav) {
      window.addEventListener("scroll", function () {
        const y = window.scrollY;

        // Collapse topbar after scrolling down a bit
        if (y > 60) {
          topbar.classList.add("cu-collapsed");
          mainNav.classList.add("cu-sticky");
        } else {
          topbar.classList.remove("cu-collapsed");
          mainNav.classList.remove("cu-sticky");
        }
      }, { passive: true });
    }

    if (headerEl) {
      setBodyPadding = () => { document.body.style.paddingTop = headerEl.offsetHeight + 'px'; };
      setBodyPadding();
      window.addEventListener('resize', setBodyPadding, { passive: true });

      window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
          headerEl.classList.add('header-scrolled');
        } else {
          headerEl.classList.remove('header-scrolled');
        }
        setBodyPadding();
      }, { passive: true });

      // left side dynamic placeholder initialization
      const leftMount = mount.querySelector('#cuHeaderLeft');
      if (leftMount) {
        // allow server-side or page author to set initial HTML via data attribute
        if (mount.dataset.leftHtml) {
          leftMount.innerHTML = mount.dataset.leftHtml;
        } else if (mount.dataset.leftUrl) {
          fetch(mount.dataset.leftUrl)
            .then(r => r.text())
            .then(html => { leftMount.innerHTML = html; setBodyPadding && setBodyPadding(); })
            .catch(() => {});
        }

        // expose API to replace left side dynamically
        window.setHeaderLeft = function (html) {
          if (!leftMount) return;
          leftMount.innerHTML = html;
          setBodyPadding && setBodyPadding();
        };
      }
    }

    /* ---------------- 5. Topbar left/right arrow manual scroll (mobile-ish nicety) ---------------- */
    const prevBtn = document.querySelector(".cu-arrow-btn[aria-label='prev']");
    const nextBtn = document.querySelector(".cu-arrow-btn[aria-label='next']");
    const linkRow = document.querySelector(".cu-topbar .d-lg-flex");
    if (prevBtn && nextBtn && linkRow) {
      prevBtn.addEventListener("click", () => linkRow.scrollBy({ left: -150, behavior: "smooth" }));
      nextBtn.addEventListener("click", () => linkRow.scrollBy({ left: 150, behavior: "smooth" }));
    }
  }

  window.initNavbar = initNavbar;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initNavbar);
  } else {
    initNavbar();
  }

})();



