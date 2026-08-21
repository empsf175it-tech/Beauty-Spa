/**
 * ÉLYSÉEN SANCTUARY — MAIN APPLICATION CONTROLLER
 * Navigation, Scroll-spy, Mobile Drawer, Category Tabs & Form Handlers.
 */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Sticky Header & Frosted Glass on Scroll
  const header = document.getElementById("siteHeader");
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // 2. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileMenuCloseBtn = document.getElementById("mobileMenuCloseBtn");
  const mobileNavDrawer = document.getElementById("mobileNavDrawer");
  const mobileNavBackdrop = document.getElementById("mobileNavBackdrop");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");
  const drawerBrandLogo = mobileNavDrawer ? mobileNavDrawer.querySelector(".brand-logo") : null;

  const toggleMobileNav = (open) => {
    const isOpen = open !== undefined ? open : !mobileNavDrawer.classList.contains("is-open");
    if (isOpen) {
      mobileNavDrawer.classList.add("is-open");
      mobileNavBackdrop.classList.add("is-open");
      mobileMenuBtn.classList.add("is-active");
      mobileMenuBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    } else {
      mobileNavDrawer.classList.remove("is-open");
      mobileNavBackdrop.classList.remove("is-open");
      mobileMenuBtn.classList.remove("is-active");
      mobileMenuBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    }
  };

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => toggleMobileNav());
  }

  if (mobileMenuCloseBtn) {
    mobileMenuCloseBtn.addEventListener("click", () => toggleMobileNav(false));
  }

  if (drawerBrandLogo) {
    drawerBrandLogo.addEventListener("click", () => toggleMobileNav(false));
  }

  if (mobileNavBackdrop) {
    mobileNavBackdrop.addEventListener("click", () => toggleMobileNav(false));
  }

  mobileNavLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMobileNav(false));
  });

  // 3. Scroll-Spy Active Indicator for Navigation
  const navSections = document.querySelectorAll("section[id]");
  const desktopNavLinks = document.querySelectorAll(".desktop-nav .nav-link");

  const highlightNavigation = () => {
    const scrollPos = window.scrollY + 140;

    // Edge case: if at the very bottom of the page, highlight the Contact section
    if ((window.innerHeight + window.scrollY) >= document.documentElement.scrollHeight - 10) {
      desktopNavLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === '#contact') {
          link.classList.add("active");
        }
      });
      mobileNavLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === '#contact') {
          link.classList.add("active");
        }
      });
      return;
    }

    navSections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        // Map any sub-sections inside #home (e.g., hero, brand-story) to 'home'
        let targetId = id;
        if (section.closest('#home')) {
          targetId = 'home';
        }

        desktopNavLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${targetId}`) {
            link.classList.add("active");
          }
        });

        mobileNavLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${targetId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  };

  window.addEventListener("scroll", highlightNavigation, { passive: true });
  // Initial highlight execution on page load
  highlightNavigation();

  // 4. Interactive Spa Menu Category Tabs
  const menuTabs = document.querySelectorAll(".menu-tab-btn");
  const menuPanels = document.querySelectorAll(".spa-menu-panel");

  menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetCategory = tab.getAttribute("data-category");

      menuTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      menuPanels.forEach((panel) => {
        if (panel.id === `menu-${targetCategory}`) {
          panel.style.display = "block";
        } else {
          panel.style.display = "none";
        }
      });
    });
  });

  // 5. Contact Form Submission & Validation
  const contactForm = document.getElementById("sanctuaryInquiryForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("contactName").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const message = document.getElementById("contactMessage").value.trim();

      if (!name || !email || !email.includes("@") || !message) {
        showToast("Please fill in all required fields correctly.", "error");
        return;
      }

      showToast("Thank you. Your sanctuary concierge inquiry has been received.", "success");
      contactForm.reset();
    });
  }

  // 6. Newsletter Subscription Form
  const newsletterForm = document.getElementById("footerNewsletterForm");
  if (newsletterForm) {
    newsletterForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = newsletterForm.querySelector("input").value.trim();
      if (!email || !email.includes("@")) {
        showToast("Please enter a valid email address.", "error");
        return;
      }
      showToast("Welcome to the Élyséen Privé Dispatch.", "success");
      newsletterForm.reset();
    });
  }

  // 7. Toast Notification Helper
  window.showToast = (message, type = "success") => {
    let container = document.querySelector(".toast-container");
    if (!container) {
      container = document.createElement("div");
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast-notification ${type}`;
    toast.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
        <path d="M22 4L12 14.01l-3-3"/>
      </svg>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(12px)";
      toast.style.transition = "all 0.3s ease";
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  };

  // 8. Scroll to Top Button
  const scrollToTopBtn = document.getElementById("scrollToTopBtn");
  if (scrollToTopBtn) {
    const handleScrollToTopVisibility = () => {
      if (window.scrollY > 400) {
        scrollToTopBtn.classList.add("is-visible");
      } else {
        scrollToTopBtn.classList.remove("is-visible");
      }
    };

    window.addEventListener("scroll", handleScrollToTopVisibility, { passive: true });
    
    scrollToTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }
});

