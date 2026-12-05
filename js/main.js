/**
 * Arif Khumaini - Portfolio Main JavaScript (v6.0)
 * Dark Tech Glassmorphism Interactive Layer
 */

document.addEventListener('DOMContentLoaded', () => {
  initCurrentYear();
  initScrollProgress();
  initScrollReveal();
  initSpotlightGlow();
  initNavbar();
  initCounters();
  initSkillBars();
  initResumeTabs();
  initProjectFilters();
  initProjectModals();
  initCopyEmail();
  initImageLightbox();
  initContactForm();
  initBackToTop();
  initMaselTabs();
  initCommandPalette();
});

// 0. Dynamic Copyright Year
function initCurrentYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

// 1. Top Scroll Progress Bar
function initScrollProgress() {
  const bar = document.getElementById('scrollProgress');
  if (!bar) return;

  const updateProgress = () => {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
    bar.style.width = `${pct}%`;
  };

  window.addEventListener('scroll', updateProgress, { passive: true });
  updateProgress();
}

// 2. Subtle Staggered Scroll Reveal
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('visible'));
    return;
  }

  const revealInViewport = () => {
    const triggerBottom = window.innerHeight * 1.15;
    elements.forEach((el) => {
      if (!el.classList.contains('visible')) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerBottom) {
          el.classList.add('visible');
        }
      }
    });
  };

  window.revealInViewport = revealInViewport;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.04, rootMargin: '0px 0px 80px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
  revealInViewport();
  window.addEventListener('scroll', revealInViewport, { passive: true });
  window.addEventListener('resize', revealInViewport, { passive: true });
  window.addEventListener('load', revealInViewport);
  window.addEventListener('hashchange', () => setTimeout(revealInViewport, 80));
  setTimeout(revealInViewport, 250);
  setTimeout(revealInViewport, 700);
}

// 2b. Subtle Pointer-Tracked Radial Gold Spotlight (Desktop Fine Pointer)
function initSpotlightGlow() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (prefersReduced || !finePointer) return;

  const targets = document.querySelectorAll('.hero, .spotlight-card');
  targets.forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      el.style.setProperty('--spot-x', `${x}px`);
      el.style.setProperty('--spot-y', `${y}px`);
    });
  });
}

// 3. Navbar Sticky, ScrollSpy & Mobile Drawer
function initNavbar() {
  const navbar = document.querySelector('.ftco-navbar');
  const navToggler = document.querySelector('.navbar-toggler');
  const navMenu = document.querySelector('.navbar-nav');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  const updateScrollState = () => {
    if (navbar) {
      if (window.scrollY > 40) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    }

    let current = '';
    const scrollPosition = window.scrollY + 180;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        current = section.getAttribute('id') || '';
      }
    });

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      current = 'contact-section';
    }

    navLinks.forEach((link) => {
      link.parentElement.classList.remove('active');
      if (current && link.getAttribute('href') === `#${current}`) {
        link.parentElement.classList.add('active');
      }
    });

    const dockItems = document.querySelectorAll('.mobile-bottom-dock .dock-item[data-dock-target]');
    if (dockItems.length) {
      let dockCurrent = 'home-section';
      if (current === 'resume-section' || current === 'leadership-section') {
        dockCurrent = 'resume-section';
      } else if (current === 'projects-section' || current === 'testimony-section' || current === 'contact-section') {
        dockCurrent = 'projects-section';
      }
      dockItems.forEach((item) => {
        item.classList.toggle('active', item.getAttribute('data-dock-target') === dockCurrent);
      });
    }
  };

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', () => {
      if (typeof window.revealInViewport === 'function') {
        setTimeout(window.revealInViewport, 200);
        setTimeout(window.revealInViewport, 600);
      }
    });
  });

  if (navToggler && navMenu) {
    const togglerIcon = navToggler.querySelector('i');

    const closeMobileMenu = () => {
      navMenu.classList.remove('show');
      navToggler.setAttribute('aria-expanded', 'false');
      if (togglerIcon) {
        togglerIcon.classList.remove('fa-xmark');
        togglerIcon.classList.add('fa-bars');
      }
    };

    navToggler.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navMenu.classList.toggle('show');
      navToggler.setAttribute('aria-expanded', String(isOpen));
      if (togglerIcon) {
        togglerIcon.classList.toggle('fa-bars', !isOpen);
        togglerIcon.classList.toggle('fa-xmark', isOpen);
      }
    });

    navLinks.forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    const mobileCvBtn = navMenu.querySelector('.nav-mobile-cv-btn');
    if (mobileCvBtn) {
      mobileCvBtn.addEventListener('click', closeMobileMenu);
    }

    document.addEventListener('click', (e) => {
      if (!navMenu.contains(e.target) && !navToggler.contains(e.target) && navMenu.classList.contains('show')) {
        closeMobileMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navMenu.classList.contains('show')) {
        closeMobileMenu();
      }
    });
  }
}

// 4. Animated Counter Stats (Ease-Out requestAnimationFrame)
function initCounters() {
  const counterSection = document.getElementById('section-counter');
  const counters = document.querySelectorAll('.counter-val');
  if (!counterSection || !counters.length) return;

  let animated = false;

  const runCounters = () => {
    if (animated) return;
    animated = true;

    const duration = 900;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);

      counters.forEach((counter) => {
        const target = parseInt(counter.getAttribute('data-target') || '0', 10);
        const suffix = counter.getAttribute('data-suffix') || '';
        const value = progress < 1 ? Math.max(1, Math.round(eased * target)) : target;
        counter.textContent = `${value}${suffix}`;
      });

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    runCounters();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounters();
          observer.disconnect();
        }
      });
    },
    { threshold: 0.15 }
  );

  observer.observe(counterSection);
  const rect = counterSection.getBoundingClientRect();
  if (rect.top <= window.innerHeight) {
    runCounters();
    observer.disconnect();
  }
}

// 5. Modern Skill Bars & Proficiency Counter Animation
function initSkillBars() {
  const skillCards = document.querySelectorAll('.skill-card');
  if (!skillCards.length) return;

  const animateCard = (card) => {
    if (card.dataset.animated === 'true') return;
    card.dataset.animated = 'true';

    const fill = card.querySelector('.skill-bar-fill');
    const percentText = card.querySelector('.percent-num');
    const targetVal = parseInt(card.getAttribute('data-value') || '0', 10);

    if (fill && targetVal) {
      fill.style.width = `${targetVal}%`;
    }

    if (percentText && targetVal) {
      const duration = 950;
      const startTime = performance.now();

      const updateNum = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        percentText.textContent = String(Math.round(eased * targetVal));
        if (progress < 1) {
          requestAnimationFrame(updateNum);
        }
      };

      requestAnimationFrame(updateNum);
    }
  };

  if (!('IntersectionObserver' in window)) {
    skillCards.forEach(animateCard);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCard(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  skillCards.forEach((card) => observer.observe(card));
}

// 6. Resume & Timeline Filter Tabs
function initResumeTabs() {
  const tabBtns = document.querySelectorAll('.resume-tabs .tab-btn');
  const tabContents = document.querySelectorAll('.timeline-group');
  if (!tabBtns.length || !tabContents.length) return;

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const targetTab = btn.getAttribute('data-tab');

      tabContents.forEach((content) => {
        const group = content.getAttribute('data-group');
        const show = targetTab === 'all' || group === targetTab;
        content.style.display = show ? 'block' : 'none';
        if (show) {
          content.querySelectorAll('.reveal').forEach((el) => el.classList.add('visible'));
        }
      });
    });
  });
}

// 7. Project Category Filtering
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.project-filters .filter-btn');
  const projectItems = document.querySelectorAll('.project-item');
  if (!filterBtns.length || !projectItems.length) return;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.getAttribute('data-filter');

      projectItems.forEach((item) => {
        const category = item.getAttribute('data-category');
        if (filter === 'all' || category === filter) {
          item.style.display = 'flex';
          item.classList.add('visible');
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

// 8. Project Details Modal Data & Handlers
const projectData = {
  1: {
    title: "AI-Based Network Anomaly Detection System for Real-Time Cybersecurity Monitoring",
    badge: "Final Year Project • Bachelor of Software Engineering",
    category: "AI, Cybersecurity & Cloud",
    image: "images/project1_anomaly.jpg",
    tags: ["Python", "Google Gemini API", "Ollama", "Google Cloud Platform", "AWS", "Network Security", "SOC Architecture"],
    highlights: [
      "Developing an AI-driven cybersecurity monitoring system inspired by Security Operations Centre (SOC) workflows.",
      "Integrating Google Gemini API and Ollama local LLMs to deliver automated, intelligent analysis and actionable recommendations for detected anomalies.",
      "Designing an interactive dashboard providing live visualization of network traffic, real-time security alerts, anomaly indicators, and threat intelligence.",
      "Utilizing robust cloud architectures across Google Cloud Platform and AWS for scalable, low-latency security telemetry data processing."
    ]
  },
  2: {
    title: "Smart Parcel Box (IoT Innovation & Product Development)",
    badge: "Champion (1st Place) • i-PROPEX 2022 Innovation Competition",
    category: "IoT, Embedded Systems & Hardware Integration",
    image: "images/project2_parcelbox.jpg",
    videoUrl: "https://www.youtube.com/embed/UutHcyYVC9U",
    youtubeLink: "https://www.youtube.com/watch?v=UutHcyYVC9U",
    certificates: [
      {
        src: "images/cert_ipropex_johan.png",
        pdf: "images/sijil_ipropex_johan.pdf",
        badge: "CHAMPION (1ST PLACE)",
        headerClass: "cert-header--champion",
        badgeIcon: '<i class="fa fa-trophy"></i>',
        title: "Certificate of Award: CHAMPION (1st Place)",
        competition: "i-PROPEX 2022 (Innovation • Project Presentation • Exhibition)",
        venue: "Politeknik Tuanku Syed Sirajuddin",
        date: "14 - 16 June 2022"
      },
      {
        src: "images/cert_ipropex_emas.png",
        pdf: "images/sijil_ipropex_emas.pdf",
        badge: "GOLD MEDAL",
        headerClass: "cert-header--gold",
        badgeIcon: '<i class="fa fa-medal"></i>',
        title: "Certificate of Award: GOLD MEDAL",
        competition: "i-PROPEX 2022 (Innovation • Project Presentation • Exhibition)",
        venue: "Politeknik Tuanku Syed Sirajuddin",
        date: "14 - 16 June 2022"
      }
    ],
    tags: ["IoT Fundamentals", "Microcontrollers", "Embedded Systems", "Hardware-Software Integration", "Sensors", "Product Design"],
    highlights: [
      "Designed and built an Internet of Things (IoT)-enabled smart parcel delivery box to significantly enhance parcel security and recipient convenience.",
      "Engineered hardware-software integration with automated lock mechanisms, sensor status detection, and notification triggers.",
      "Secured 1st Place (Champion) out of institutional innovations at i-PROPEX 2022 hosted by Politeknik Tuanku Syed Sirajuddin.",
      "Showcased practical engineering innovation, rapid prototyping, and real-world consumer problem solving."
    ]
  },
  3: {
    title: "Office of H.R.H. The Sultan of Selangor (Istana Alam Shah) IT Infrastructure & Operations",
    badge: "IT Operations & Systems Administration Intern • Office of H.R.H. Sultan of Selangor",
    category: "Enterprise IT, Web Application Development & Royal Protocol",
    image: "images/royal_rajamuda_group.jpg",
    galleryTitle: "Authentic Palace Service & Technical Operations Gallery:",
    galleryCaption: "Documented during the 20-week tenure at the Office of H.R.H. The Sultan of Selangor & Istana Alam Shah",
    galleryImages: [
      {
        src: "images/royal_rajamuda_group.jpg",
        title: "With H.R.H. The Crown Prince of Selangor (D.Y.T.M. Raja Muda Selangor)",
        desc: "Commemorative audience and group portrait with D.Y.T.M. Raja Muda Selangor Tengku Amir Shah and Royal Palace administrative officers at Istana Alam Shah."
      },
      {
        src: "images/royal_throne_ceremony.png",
        title: "Royal Throne Room (Singgahsana Balairung Seri) Investiture Ceremony",
        desc: "Serving in ceremonial attire at the Royal Throne (Singgahsana Balairung Seri) for the 77th Birthday Honours & Investiture Ceremony of H.R.H. The Sultan of Selangor."
      },
      {
        src: "images/royal_palace_staircase.jpg",
        title: "Grand Staircase of Istana Alam Shah (Royal Attire)",
        desc: "Pictured on the ceremonial Grand Staircase of Istana Alam Shah dressed in traditional Baju Melayu, samping songket, tanjak, and royal ceremonial sash."
      },
      {
        src: "images/royal_it_workstation.jpg",
        title: "Palace IT Operations & Workstation Diagnostics",
        desc: "Performing hardware diagnostics, desktop repair, and network cable terminations within the palace IT administration control workstation."
      },
      {
        src: "images/royal_pc_troubleshoot.jpg",
        title: "Motherboard & Desktop Hardware Component Repair",
        desc: "Conducting component-level inspections, motherboard testing, power supply unit (PSU) replacements, and hardware maintenance."
      }
    ],
    tags: [
      "PHP & MySQL",
      "Web App Development",
      "CAT6 Network Cabling",
      "Hardware Diagnostics",
      "IT Asset Tracking",
      "Royal Protocol Standards",
      "Istana Alam Shah"
    ],
    highlights: [
      "Engineered an internal web-based <strong>Meeting Room Reservation System</strong> utilizing <strong>PHP, MySQL, and phpMyAdmin</strong>, streamlining room booking for palace executive officers and Royal Council dignitaries (<em>Orang-Orang Besar Istana</em>).",
      "Built database modules for the palace <strong>IT Asset & Inventory Management System</strong> to track serial numbers, system configurations, and operational statuses across administrative hardware.",
      "Terminated and structured high-speed <strong>CAT6 Ethernet cabling</strong>, wall modular faceplates, and network patch cords to ensure reliable connectivity across palace departments and server facilities.",
      "Performed comprehensive PC and laptop diagnostic troubleshooting, storage (SSD) upgrades, RAM installations, and component-level repairs.",
      "Designed UI layouts for the <strong>Selangor Royal Council (Ahli Dewan di-Raja Selangor)</strong> webpage and created 3D floor plan layout visualizations for the IT equipment facility.",
      "Appointed to official royal protocol duty as <strong>Ceremonial Gatekeeper of the Royal Throne Room (Balairung Seri)</strong> during the <strong>77th Birthday Honours of H.R.H. The Sultan of Selangor</strong>, and facilitated protocol for events graced by <strong>H.R.H. The Crown Prince of Selangor</strong>."
    ]
  },
  4: {
    title: "Student Leadership & Governance (MASEL UPSI & PERMAS Nasional)",
    badge: "President of MASEL UPSI & Supreme Council Member of PERMAS Nasional",
    category: "Student Governance & State-Level Program Management",
    image: "images/masel_permas_mb.jpg",
    galleryTitle: "MASEL UPSI & PERMAS Nasional Leadership Gallery:",
    galleryCaption: "KITA Selangor Aidilfitri Student Roadshow @ UPSI alongside YAB Dato' Seri Amirudin Shari",
    galleryImages: [
      {
        src: "images/masel_konvensyen_2026_stage.jpg",
        title: "Symbolic Handover — Konvensyen Mahasiswa Selangor 2026",
        desc: "On stage during Penyerahan Simbolik Data Internet Selangor & E-Baucar Buku Siswa #KitaSelangor 2026 at Selangor Education Summit 2026 (SCCC, 13 November 2026)."
      },
      {
        src: "images/masel_konvensyen_2026_solo.jpg",
        title: "Konvensyen Mahasiswa Selangor 2026 @ SCCC",
        desc: "Arif Khumaini at the main stage of Konvensyen Mahasiswa Selangor 2026, Setia City Convention Centre (SCCC), Selangor (13 November 2026)."
      },
      {
        src: "images/masel_konvensyen_2026_metaselaward.jpg",
        title: "Naib Johan (RM 1,500) — Inovator Muda METASEL 2026",
        desc: "Awarded Naib Johan (1st Runner-Up, RM 1,500) in Inovator Muda METASEL at Konvensyen Mahasiswa Selangor 2026, Setia City Convention Centre (13 November 2026)."
      },
      {
        src: "images/masel_konvensyen_2026_group.jpg",
        title: "Konvensyen Mahasiswa Selangor 2026 — Grand Assembly",
        desc: "Full assembly of Selangor student leaders, MASEL & PERMAS delegates, and state dignitaries at Setia City Convention Centre (13 November 2026)."
      },
      { src: "images/masel_ydp_speech.jpg", title: "Presidential Address - MASEL 2025/2026 Term" },
      { src: "images/masel_permas_mb.jpg", title: "Main Stage with Chief Minister of Selangor" },
      { src: "images/masel_permas_vip.jpg", title: "Executive Assembly with Distinguished State Leaders" },
      { src: "images/masel_korban_perdana.jpg", title: "Selangor State Prime Korban Program with Dato' Seri MB" },
      { src: "images/masel_permas_group.jpg", title: "Supreme Council Assembly with Dato' Seri MB" },
      { src: "images/masel_permas_contingent.jpg", title: "Selangor Undergraduate Student Contingent" }
    ],
    tags: ["YAB Dato' Menteri Besar Selangor", "Jerayawara Mahasiswa KITA Selangor", "MBI Selangor", "State Government Collaboration", "Student Welfare", "MASEL UPSI", "PERMAS Nasional"],
    highlights: [
      "Led the official undergraduate leadership for Selangor students at Universiti Pendidikan Sultan Idris (UPSI) as President (Yang Dipertua) of MASEL UPSI (2025/2026 Session).",
      "Spearheaded and executed the high-impact 'Jerayawara Mahasiswa KITA Selangor Aidilfitri' at UPSI in direct collaboration with YAB Dato' Seri Amirudin Shari (Chief Minister of Selangor) and Menteri Besar Selangor (Pemerbadanan) - MBI.",
      "Serving on the Supreme Council (Majlis Tertinggi) of Persatuan Mahasiswa Anak Selangor Nasional (PERMAS Nasional) as Secretary of Student Development & Empowerment (2026/2027 Session), managing national initiatives across tertiary institutions.",
      "Served as official liaison between university management, Selangor State Government ministries, state agencies, and thousands of Selangor undergraduates to champion youth empowerment and welfare.",
      "Previously served as Vice President (Naib Yang Dipertua) (2024/2025 Session), contributing to executive decision-making, committee supervision, and large-scale event management."
    ]
  }
};

function initProjectModals() {
  const modal = document.getElementById('projectModal');
  const modalImg = document.getElementById('modalImage');
  const modalBadge = document.getElementById('modalBadge');
  const modalTitle = document.getElementById('modalTitle');
  const modalTags = document.getElementById('modalTags');
  const modalHighlights = document.getElementById('modalHighlights');
  const modalClose = document.querySelector('.modal-close');
  const modalCta = document.querySelector('[data-close-modal-cta]');
  const projectCards = document.querySelectorAll('.project-item');
  const openTriggers = document.querySelectorAll('[data-open-project]');

  if (!modal) return;

  const openProjectById = (id) => {
    const data = projectData[id];
    if (!data) return;

    modalImg.src = data.image;
    modalImg.alt = data.title;
    modalBadge.textContent = data.badge;
    modalTitle.textContent = data.title;

    modalTags.innerHTML = data.tags.map((tag) => `<span>${tag}</span>`).join('');
    let highlightsHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');

    if (data.videoUrl) {
      const ytUrl = data.youtubeLink || 'https://www.youtube.com/watch?v=UutHcyYVC9U';
      highlightsHTML += `
        <div class="modal-section">
          <div class="modal-section-head">
            <h5><i class="fa-brands fa-youtube" style="color:#ef4444;"></i> Video Demonstration &amp; Presentation:</h5>
            <a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="modal-yt-pill">
              <i class="fa-brands fa-youtube"></i> Watch on YouTube
            </a>
          </div>

          <div class="yt-video-embed-card">
            <a href="${ytUrl}" target="_blank" rel="noopener noreferrer" class="yt-video-link">
              <img src="images/yt_parcelbox_thumb.jpg" alt="Smart Parcel Box Video Demo">
              <div class="yt-video-overlay">
                <div class="yt-overlay-top">
                  <span class="yt-badge-red"><i class="fa-brands fa-youtube"></i> YOUTUBE DEMO</span>
                  <span class="yt-author-chip">Arif Khumaini</span>
                </div>
                <div class="yt-play-center">
                  <div class="yt-play-btn"><i class="fa fa-play"></i></div>
                </div>
                <div class="yt-overlay-bottom">
                  <h4>smart parcel box with IOT use blynk app</h4>
                  <p>Click here to watch the full project presentation &amp; demonstration on YouTube &rarr;</p>
                </div>
              </div>
            </a>
          </div>
          <p class="modal-caption-note">IoT Smart Parcel Box prototype demonstration (Champion of i-PROPEX 2022)</p>
        </div>
      `;
    }

    if (data.certificates && data.certificates.length) {
      highlightsHTML += `
        <div class="modal-section">
          <div class="modal-section-head">
            <h5><i class="fa fa-award" style="color:var(--gold);"></i> Official Award Certificates &amp; Recognition:</h5>
            <span class="verified-pill">
              <i class="fa fa-circle-check"></i> 2 Verified Official Certificates
            </span>
          </div>

          <div class="cert-card-grid">
            ${data.certificates.map((cert) => `
              <div class="cert-card">
                <div class="cert-card-header ${cert.headerClass}">
                  <span>${cert.badgeIcon} ${cert.badge}</span>
                  <span>PTSS &bull; 2022</span>
                </div>

                <div class="cert-card-preview" data-lightbox-src="${cert.src}" data-lightbox-title="${cert.title} - ${cert.badge}" data-lightbox-desc="${cert.competition} at ${cert.venue} (${cert.date})">
                  <img src="${cert.src}" alt="${cert.title}">
                  <div class="cert-hover-overlay">
                    <span><i class="fa fa-magnifying-glass-plus"></i> Full HD View</span>
                  </div>
                </div>

                <div class="cert-card-body">
                  <div>
                    <h4>${cert.title}</h4>
                    <p>${cert.competition}<br><strong>${cert.venue}</strong> &bull; ${cert.date}</p>
                  </div>
                  <div class="cert-card-actions">
                    <button type="button" class="btn btn-primary btn-sm" data-lightbox-src="${cert.src}" data-lightbox-title="${cert.title} - ${cert.badge}" data-lightbox-desc="${cert.competition} at ${cert.venue} (${cert.date})">
                      <i class="fa fa-search-plus"></i> View HD
                    </button>
                    <a href="${cert.pdf}" target="_blank" rel="noopener noreferrer" class="btn btn-sm pill-pdf">
                      <i class="fa fa-file-pdf"></i> Open PDF
                    </a>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
          <p class="modal-caption-note">
            <i class="fa fa-info-circle"></i> Click any certificate for high-definition zoom or open the official PDF copy.
          </p>
        </div>
      `;
    }

    if (data.galleryImages) {
      highlightsHTML += `
        <div class="modal-section">
          <div class="modal-section-head">
            <h5><i class="fa fa-camera-retro" style="color:var(--gold-dark);"></i> ${data.galleryTitle || 'Full Event Photo Gallery:'}</h5>
            <span class="intern-showcase-hint"><i class="fa fa-magnifying-glass-plus"></i> Click for Full HD View</span>
          </div>
          <div class="modal-gallery-grid">
            ${data.galleryImages.map((img) => `
              <div class="modal-gallery-thumb" data-lightbox-src="${img.src}" data-lightbox-title="${img.title}" data-lightbox-desc="${img.desc || data.galleryCaption || ''}">
                <img src="${img.src}" alt="${img.title}">
              </div>
            `).join('')}
          </div>
          ${data.galleryCaption ? `<p class="modal-caption-note">${data.galleryCaption}</p>` : ''}
        </div>
      `;
    }

    modalHighlights.innerHTML = highlightsHTML;
    modal.classList.add('show');
    document.body.style.overflow = 'hidden';
  };

  window.openPortfolioProject = openProjectById;

  projectCards.forEach((card) => {
    card.addEventListener('click', () => {
      openProjectById(card.getAttribute('data-id'));
    });
  });

  openTriggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      openProjectById(btn.getAttribute('data-open-project'));
    });
  });

  const closeModal = () => {
    modal.classList.remove('show');
    document.body.style.overflow = '';
  };

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalCta) modalCta.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('imageLightbox');
    if (lightbox && lightbox.classList.contains('show')) return;
    if (e.key === 'Escape' && modal.classList.contains('show')) closeModal();
  });
}

// 9. Copy Email to Clipboard
function initCopyEmail() {
  const copyButtons = document.querySelectorAll('[data-copy-email]');
  if (!copyButtons.length) return;

  copyButtons.forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.preventDefault();
      e.stopPropagation();
      const email = btn.getAttribute('data-copy-email');
      if (!email) return;

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement('textarea');
          temp.value = email;
          temp.style.position = 'fixed';
          temp.style.opacity = '0';
          document.body.appendChild(temp);
          temp.select();
          document.execCommand('copy');
          document.body.removeChild(temp);
        }
        showToast('Email copied to clipboard!');
      } catch {
        showToast(`Email: ${email}`);
      }
    });
  });
}

// 10. Contact Form Handling
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = form.querySelector('[name="name"]').value.trim();
    const email = form.querySelector('[name="email"]').value.trim();
    const subject = form.querySelector('[name="subject"]').value.trim();
    const message = form.querySelector('[name="message"]').value.trim();

    if (!name || !email || !message) {
      showToast('Please fill in all required fields.');
      return;
    }

    const mailtoLink = `mailto:arifkhumainipro@gmail.com?subject=${encodeURIComponent(subject || `Portfolio Inquiry from ${name}`)}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

    showToast('Opening your email client...');
    setTimeout(() => {
      window.location.href = mailtoLink;
      form.reset();
    }, 650);
  });
}

let toastTimer = null;
function showToast(message) {
  const toast = document.getElementById('toastNotice');
  if (!toast) return;

  toast.innerHTML = `<i class="fa fa-info-circle"></i> <span>${message}</span>`;
  toast.classList.add('show');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3600);
}

// 11. Back to Top Button
function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const toggleVisibility = () => {
    if (window.scrollY > 400) {
      btn.classList.add('show');
    } else {
      btn.classList.remove('show');
    }
  };

  window.addEventListener('scroll', toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// 12. High-Definition Image Lightbox with Interactive Zoom & Pan Controls
function initImageLightbox() {
  const lightbox = document.getElementById('imageLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxImgWrapper = document.getElementById('lightboxImgWrapper');
  const lightboxTitle = document.getElementById('lightboxTitle');
  const lightboxDesc = document.getElementById('lightboxDesc');
  const closeBtn = document.getElementById('lightboxClose');
  const backdrop = document.getElementById('lightboxBackdrop');
  const zoomInBtn = document.getElementById('lightboxZoomIn');
  const zoomOutBtn = document.getElementById('lightboxZoomOut');
  const zoomResetBtn = document.getElementById('lightboxZoomReset');
  const openOriginalBtn = document.getElementById('lightboxOpenOriginal');

  if (!lightbox) return;

  let currentZoom = 1.0;
  const minZoom = 1.0;
  const maxZoom = 3.5;
  const zoomStep = 0.35;

  let isDragging = false;
  let startX = 0;
  let startY = 0;
  let scrollLeft = 0;
  let scrollTop = 0;

  const applyZoom = (newZoom) => {
    currentZoom = Math.min(Math.max(newZoom, minZoom), maxZoom);
    if (lightboxImg) {
      lightboxImg.style.transform = `scale(${currentZoom})`;
    }
    if (lightboxImgWrapper) {
      lightboxImgWrapper.style.cursor = currentZoom > 1.0 ? 'grab' : 'default';
    }
  };

  const openLightbox = (src, title, desc) => {
    if (lightboxImg) {
      lightboxImg.src = src;
      lightboxImg.alt = title || 'High Resolution View';
    }
    if (lightboxTitle) lightboxTitle.textContent = title || '';
    if (lightboxDesc) lightboxDesc.textContent = desc || '';
    if (openOriginalBtn) openOriginalBtn.href = src;

    currentZoom = 1.0;
    applyZoom(1.0);
    if (lightboxImgWrapper) {
      lightboxImgWrapper.scrollLeft = 0;
      lightboxImgWrapper.scrollTop = 0;
    }

    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    lightbox.classList.remove('show');
    currentZoom = 1.0;
    applyZoom(1.0);
    const projectModal = document.getElementById('projectModal');
    if (!projectModal || !projectModal.classList.contains('show')) {
      document.body.style.overflow = '';
    }
  };

  if (zoomInBtn) {
    zoomInBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyZoom(currentZoom + zoomStep);
    });
  }

  if (zoomOutBtn) {
    zoomOutBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyZoom(currentZoom - zoomStep);
    });
  }

  if (zoomResetBtn) {
    zoomResetBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      applyZoom(1.0);
      if (lightboxImgWrapper) {
        lightboxImgWrapper.scrollLeft = 0;
        lightboxImgWrapper.scrollTop = 0;
      }
    });
  }

  if (lightboxImg) {
    lightboxImg.addEventListener('dblclick', (e) => {
      e.stopPropagation();
      applyZoom(currentZoom > 1.0 ? 1.0 : 2.2);
    });

    let lastTapTime = 0;
    lightboxImg.addEventListener('touchend', (e) => {
      if (e.changedTouches.length !== 1) return;
      const now = Date.now();
      if (now - lastTapTime < 300) {
        e.preventDefault();
        applyZoom(currentZoom > 1.0 ? 1.0 : 2.2);
        lastTapTime = 0;
      } else {
        lastTapTime = now;
      }
    });
  }

  if (lightboxImgWrapper) {
    lightboxImgWrapper.addEventListener(
      'wheel',
      (e) => {
        if (lightbox.classList.contains('show')) {
          e.preventDefault();
          const delta = e.deltaY < 0 ? zoomStep : -zoomStep;
          applyZoom(currentZoom + delta);
        }
      },
      { passive: false }
    );

    lightboxImgWrapper.addEventListener('mousedown', (e) => {
      if (currentZoom <= 1.0) return;
      isDragging = true;
      lightboxImgWrapper.style.cursor = 'grabbing';
      startX = e.pageX - lightboxImgWrapper.offsetLeft;
      startY = e.pageY - lightboxImgWrapper.offsetTop;
      scrollLeft = lightboxImgWrapper.scrollLeft;
      scrollTop = lightboxImgWrapper.scrollTop;
    });

    lightboxImgWrapper.addEventListener('mouseleave', () => {
      isDragging = false;
      lightboxImgWrapper.style.cursor = currentZoom > 1.0 ? 'grab' : 'default';
    });

    lightboxImgWrapper.addEventListener('mouseup', () => {
      isDragging = false;
      lightboxImgWrapper.style.cursor = currentZoom > 1.0 ? 'grab' : 'default';
    });

    lightboxImgWrapper.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - lightboxImgWrapper.offsetLeft;
      const y = e.pageY - lightboxImgWrapper.offsetTop;
      lightboxImgWrapper.scrollLeft = scrollLeft - (x - startX) * 1.5;
      lightboxImgWrapper.scrollTop = scrollTop - (y - startY) * 1.5;
    });
  }

  document.addEventListener('click', (e) => {
    const item = e.target.closest('[data-lightbox-src]');
    if (item) {
      const src = item.getAttribute('data-lightbox-src');
      const title = item.getAttribute('data-lightbox-title');
      const desc = item.getAttribute('data-lightbox-desc');
      if (src) openLightbox(src, title, desc);
    }
  });

  if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
  if (backdrop) backdrop.addEventListener('click', closeLightbox);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('show')) {
      closeLightbox();
    }
  });
}

// 13. MASEL & PERMAS Document Session Tabs (Class-only switching)
function initMaselTabs() {
  const tabBtns = document.querySelectorAll('.masel-tab-btn');
  const panels = document.querySelectorAll('.masel-tab-panel');
  if (!tabBtns.length || !panels.length) return;

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      tabBtns.forEach((b) => b.classList.remove('active'));
      panels.forEach((p) => p.classList.remove('active'));

      btn.classList.add('active');
      const targetId = btn.getAttribute('data-target');
      const targetPanel = document.getElementById(targetId);
      if (targetPanel) {
        targetPanel.classList.add('active');
      }
    });
  });
}

// 14. Quick Navigation Command Palette (Ctrl + K)
function initCommandPalette() {
  const palette = document.getElementById('commandPalette');
  const backdrop = document.getElementById('cmdBackdrop');
  const closeBtn = document.getElementById('cmdClose');
  const input = document.getElementById('cmdInput');
  const listEl = document.getElementById('cmdList');
  const triggers = document.querySelectorAll('[data-open-cmd]');

  if (!palette || !input || !listEl) return;

  const scrollToSection = (id) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const triggerDownloadCv = () => {
    const link = document.createElement('a');
    link.href = 'cv_arif_khumaini.pdf?v=3.0';
    link.download = 'CV_Arif_Khumaini.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Downloading CV_Arif_Khumaini.pdf...');
  };

  const copyEmailDirect = async () => {
    const email = 'arifkhumainipro@gmail.com';
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      }
      showToast('Email copied to clipboard!');
    } catch {
      showToast(`Email: ${email}`);
    }
  };

  const commands = [
    { group: 'Navigation', title: 'Home & Overview', sub: 'Hero, SOC Telemetry & Highlights', icon: 'fa fa-house', keywords: 'home hero intro overview top', action: () => scrollToSection('home-section') },
    { group: 'Navigation', title: 'About Me', sub: 'Biography, UPSI & PTSS Background', icon: 'fa fa-user', keywords: 'about bio profile upsi ptss', action: () => scrollToSection('about-section') },
    { group: 'Navigation', title: 'Technical Skills', sub: 'AI, Cybersecurity, Cloud, Web, SQL & IoT', icon: 'fa fa-code', keywords: 'skills python gemini ollama aws gcp soc linux', action: () => scrollToSection('skills-section') },
    { group: 'Navigation', title: 'Core Capabilities', sub: 'Engineering & Organizational Strengths', icon: 'fa fa-microchip', keywords: 'capabilities services strengths', action: () => scrollToSection('services-section') },
    { group: 'Navigation', title: 'Education & Experience', sub: 'Istana Alam Shah Internship & Accreditations', icon: 'fa fa-briefcase', keywords: 'experience work education istana internship gintell', action: () => scrollToSection('resume-section') },
    { group: 'Navigation', title: 'MASEL & PERMAS Leadership', sub: 'Gallery, Konvensyen 2026 & Infographics', icon: 'fa fa-landmark', keywords: 'leadership masel permas konvensyen metasel selangor', action: () => scrollToSection('leadership-section') },
    { group: 'Navigation', title: 'Featured Projects', sub: 'FYP, Smart Parcel Box, Palace IT & MASEL', icon: 'fa fa-folder-open', keywords: 'projects work portfolio', action: () => scrollToSection('projects-section') },
    { group: 'Navigation', title: 'Contact & Hire Me', sub: 'Direct Form, Email & Availability', icon: 'fa fa-paper-plane', keywords: 'contact hire email message internship', action: () => scrollToSection('contact-section') },

    { group: 'Quick Actions', title: 'Download CV (PDF)', sub: '2-page Executive CV with QR verification', icon: 'fa fa-file-pdf', keywords: 'cv resume pdf download', action: triggerDownloadCv },
    { group: 'Quick Actions', title: 'Copy Email Address', sub: 'arifkhumainipro@gmail.com', icon: 'fa fa-copy', keywords: 'copy email gmail', action: copyEmailDirect },
    { group: 'Quick Actions', title: 'Open FYP: AI Network Anomaly Detection', sub: 'Gemini API, Ollama LLM & SOC Monitoring', icon: 'fa fa-shield-halved', keywords: 'fyp project ai network anomaly soc gemini ollama', action: () => window.openPortfolioProject && window.openPortfolioProject('1') },
    { group: 'Quick Actions', title: 'Open Smart Parcel Box & Certificates', sub: 'i-PROPEX 2022 Champion + Gold Medal PDF & Video', icon: 'fa fa-trophy', keywords: 'smart parcel box iot ipropex champion certificate video', action: () => window.openPortfolioProject && window.openPortfolioProject('2') },
    { group: 'Quick Actions', title: 'Open Istana Alam Shah IT Internship', sub: '20-Week Palace IT & Royal Protocol Gallery', icon: 'fa fa-crown', keywords: 'istana alam shah sultan selangor royal php', action: () => window.openPortfolioProject && window.openPortfolioProject('3') },

    { group: 'Connect', title: 'GitHub Profile', sub: 'github.com/arifkhumainipro-beep', icon: 'fa-brands fa-github', keywords: 'github code repos', action: () => window.open('https://github.com/arifkhumainipro-beep', '_blank', 'noopener,noreferrer') },
    { group: 'Connect', title: 'LinkedIn Profile', sub: 'linkedin.com/in/arifkhumaini7177', icon: 'fa-brands fa-linkedin-in', keywords: 'linkedin profile network', action: () => window.open('https://www.linkedin.com/in/arifkhumaini7177', '_blank', 'noopener,noreferrer') },
    { group: 'Connect', title: 'Chat on WhatsApp', sub: '+6018-6693760', icon: 'fa-brands fa-whatsapp', keywords: 'whatsapp phone chat call', action: () => window.open('https://wa.me/60186693760', '_blank', 'noopener,noreferrer') }
  ];

  let filtered = commands.slice();
  let selectedIndex = 0;

  const isOpen = () => palette.classList.contains('show');

  const closePalette = () => {
    palette.classList.remove('show');
    const modal = document.getElementById('projectModal');
    const lightbox = document.getElementById('imageLightbox');
    const anyModalOpen = (modal && modal.classList.contains('show')) || (lightbox && lightbox.classList.contains('show'));
    if (!anyModalOpen) {
      document.body.style.overflow = '';
    }
  };

  const executeSelected = (idx) => {
    const cmd = filtered[idx];
    if (!cmd) return;
    closePalette();
    setTimeout(() => cmd.action(), 60);
  };

  const updateSelection = (newIdx) => {
    if (!filtered.length) return;
    selectedIndex = (newIdx + filtered.length) % filtered.length;
    const itemEls = listEl.querySelectorAll('.cmd-item');
    itemEls.forEach((el, i) => {
      el.classList.toggle('selected', i === selectedIndex);
      if (i === selectedIndex) {
        el.scrollIntoView({ block: 'nearest' });
      }
    });
  };

  const renderList = (query = '') => {
    const q = query.trim().toLowerCase();
    filtered = q
      ? commands.filter((c) => `${c.title} ${c.sub} ${c.keywords} ${c.group}`.toLowerCase().includes(q))
      : commands.slice();

    selectedIndex = 0;

    if (!filtered.length) {
      listEl.innerHTML = '<div class="cmd-empty">No matching section or action found.</div>';
      return;
    }

    let html = '';
    let lastGroup = '';
    filtered.forEach((cmd, idx) => {
      if (cmd.group !== lastGroup) {
        lastGroup = cmd.group;
        html += `<div class="cmd-group-label">${cmd.group}</div>`;
      }
      html += `
        <button type="button" class="cmd-item${idx === 0 ? ' selected' : ''}" data-cmd-idx="${idx}" role="option">
          <div class="cmd-item-left">
            <span class="cmd-item-icon"><i class="${cmd.icon}"></i></span>
            <div class="cmd-item-text">
              <span class="cmd-item-title">${cmd.title}</span>
              <span class="cmd-item-sub">${cmd.sub}</span>
            </div>
          </div>
          <span class="cmd-item-hint">&crarr;</span>
        </button>
      `;
    });

    listEl.innerHTML = html;

    listEl.querySelectorAll('.cmd-item').forEach((btn) => {
      btn.addEventListener('mouseenter', () => {
        const idx = parseInt(btn.getAttribute('data-cmd-idx') || '0', 10);
        updateSelection(idx);
      });
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-cmd-idx') || '0', 10);
        executeSelected(idx);
      });
    });
  };

  const openPalette = () => {
    input.value = '';
    renderList('');
    palette.classList.add('show');
    document.body.style.overflow = 'hidden';
    requestAnimationFrame(() => input.focus());
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', openPalette);
  });

  if (backdrop) backdrop.addEventListener('click', closePalette);
  if (closeBtn) closeBtn.addEventListener('click', closePalette);

  input.addEventListener('input', () => {
    renderList(input.value);
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      updateSelection(selectedIndex + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      updateSelection(selectedIndex - 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      executeSelected(selectedIndex);
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (isOpen()) {
        closePalette();
      } else {
        openPalette();
      }
      return;
    }

    if (e.key === 'Escape' && isOpen()) {
      const lightbox = document.getElementById('imageLightbox');
      if (lightbox && lightbox.classList.contains('show')) return;
      closePalette();
    }
  });
}
