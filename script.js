const projectDetails = {
  "icicle-pop": {
    title: "Icicle Pop Product Website",
    description:
      "A conversion-focused landing page for a frozen treat brand. It highlights flavor cards, combo offers, fast order actions, and a cheerful visual style that makes the product feel fun and easy to buy.",
    stack:
      "HTML5, CSS3, JavaScript, responsive grid layout, CTA-driven product sections, image storytelling, and mobile-first interaction patterns."
  },
  shuzz: {
    title: "Shuzz Beverage Concept",
    description:
      "A premium beverage brand concept built around a dramatic hero section, strong typography, and dark cinematic styling. The layout is designed to make the product feel bold, modern, and memorable.",
    stack:
      "HTML5, CSS3, JavaScript, layered gradients, modern hero composition, conversion-oriented content flow, and polished motion cues."
  },
  skyline: {
    title: "Skyline Estate Website",
    description:
      "A luxury real-estate landing page that uses a large hero image, upscale typography, and confident layout spacing to present properties with a premium feel.",
    stack:
      "HTML5, CSS3, JavaScript, responsive sections, luxury UI styling, visual overlays, and strong real-estate marketing structure."
  },
  zentrix: {
    title: "Zentrix AI Funnel Page",
    description:
      "A SaaS-style lead generation page designed to capture interest quickly. It pairs sharp messaging with a structured form layout so visitors can understand the offer and take action fast.",
    stack:
      "HTML5, CSS3, JavaScript, dark-mode funnel UI, lead capture layout, product messaging hierarchy, and startup-style interface design."
  },
  henter: {
    title: "Henter.io Dashboard Interface",
    description:
      "A modern analytics dashboard focused on KPIs, campaign tracking, lead status, and performance trends. It is designed to feel like a polished product interface for growth teams.",
    stack:
      "HTML5, CSS3, JavaScript, dashboard card systems, chart-ready layout structure, dark UI patterns, and SaaS analytics design language."
  }
};

let activeProject = null;

function setupNav() {
  const toggle = document.querySelector(".nav-toggle");
  const navLinks = document.getElementById("navLinks");

  if (!toggle || !navLinks) {
    return;
  }

  toggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("show");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("show");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupRevealAnimation() {
  const sections = document.querySelectorAll(".reveal");

  if (!sections.length) {
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.16 }
  );

  sections.forEach((section) => observer.observe(section));
}

function setupYear() {
  const yearNode = document.getElementById("year");

  if (yearNode) {
    yearNode.textContent = new Date().getFullYear();
  }
}

function setupImageFallback() {
  const images = document.querySelectorAll("img[data-fallback-src]");

  images.forEach((image) => {
    image.addEventListener("error", () => {
      const fallbackSrc = image.dataset.fallbackSrc;

      if (!fallbackSrc || image.dataset.fallbackApplied === "true") {
        return;
      }

      image.dataset.fallbackApplied = "true";
      image.src = fallbackSrc;
    });
  });
}

function setupProjectModal() {
  const modal = document.getElementById("projectModal");
  const title = document.getElementById("projectModalTitle");
  const description = document.getElementById("projectModalDescription");
  const stack = document.getElementById("projectModalStack");
  const triggerButtons = document.querySelectorAll("[data-project-trigger]");
  const closeButtons = document.querySelectorAll("[data-close-modal]");

  if (!modal || !title || !description || !stack || !triggerButtons.length) {
    return;
  }

  const openModal = (projectKey) => {
    const project = projectDetails[projectKey];

    if (!project) {
      return;
    }

    activeProject = projectKey;
    title.textContent = project.title;
    description.textContent = project.description;
    stack.textContent = project.stack;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  };

  const closeModal = () => {
    activeProject = null;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
  };

  triggerButtons.forEach((button) => {
    button.addEventListener("click", () => {
      openModal(button.dataset.projectTrigger);
    });
  });

  closeButtons.forEach((button) => {
    button.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && activeProject) {
      closeModal();
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setupNav();
  setupRevealAnimation();
  setupYear();
  setupImageFallback();
  setupProjectModal();
});
