import { markets, socials } from "./markets.js";

const header = document.querySelector(".site-header");
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");

const onScroll = () => {
  if (!header) return;
  header.classList.toggle("is-scrolled", window.scrollY > 12);
};

onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

if (toggle && nav && header) {
  const setOpen = (open) => {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    nav.classList.toggle("is-open", open);
    header.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setOpen(false);
  });
}

const pageFile = () => {
  const parts = location.pathname.split("/").filter(Boolean);
  const last = parts[parts.length - 1] || "";
  if (!last || last === "blissful-handmade") return "index.html";
  if (!last.includes(".")) return "index.html";
  return last;
};

const here = pageFile();
document.querySelectorAll(".nav a, .footer-nav a").forEach((link) => {
  const href = link.getAttribute("href") || "";
  const file = href.split("/").pop();
  if (file === here) link.setAttribute("aria-current", "page");
});

const confirmedMarkets = markets.filter((item) => item && item.confirmed && item.name && item.date);
const liveSocials = socials.filter((item) => item && item.name && item.url);

const nextMarket = confirmedMarkets[0];

if (nextMarket) {
  const heading = document.querySelector("[data-close-heading]");
  const line = document.querySelector("[data-close-line]");
  if (heading && line && document.body.dataset.page === "home") {
    heading.textContent = `Next: ${nextMarket.name}, ${nextMarket.date}.`;
    const place = nextMarket.place || "";
    const hours = nextMarket.hours || "";
    const where = [place, hours].filter(Boolean).join(", ");
    line.textContent = where ? `${where}. Come and say hi.` : "Come and say hi.";
  }

  const empty = document.querySelector("[data-next-empty]");
  const filled = document.querySelector("[data-next-filled]");
  if (empty && filled) {
    empty.hidden = true;
    filled.hidden = false;
    const name = filled.querySelector("[data-next-name]");
    const place = filled.querySelector("[data-next-place]");
    const when = filled.querySelector("[data-next-when]");
    if (name) name.textContent = nextMarket.name;
    if (place) place.textContent = nextMarket.place || "";
    if (when) {
      when.textContent = [nextMarket.date, nextMarket.hours].filter(Boolean).join(", ");
    }
  }

  const dates = document.querySelector("[data-dates]");
  const list = document.querySelector("[data-date-list]");
  if (dates && list) {
    dates.hidden = false;
    confirmedMarkets.forEach((item) => {
      const li = document.createElement("li");
      const date = document.createElement("span");
      date.className = "date-when";
      date.textContent = item.date;
      const detail = document.createElement("span");
      detail.textContent = [item.name, item.place, item.hours].filter(Boolean).join(", ");
      li.append(date, detail);
      list.append(li);
    });
  }

  const footerNext = document.querySelector("[data-market-next]");
  if (footerNext) {
    const bits = [nextMarket.name, nextMarket.place, nextMarket.date].filter(Boolean);
    footerNext.textContent = `Next: ${bits.join(", ")}.`;
    footerNext.hidden = false;
  }
}

if (liveSocials.length) {
  const follow = document.querySelector("[data-follow]");
  const followLinks = document.querySelector("[data-follow-links]");
  if (follow && followLinks) {
    follow.hidden = false;
    liveSocials.forEach((item) => {
      const link = document.createElement("a");
      link.className = "btn btn-secondary";
      link.href = item.url;
      link.textContent = `Follow on ${item.name}`;
      followLinks.append(link);
    });
  }

  const homeActions = document.querySelector("[data-home-actions]");
  if (homeActions) {
    liveSocials.forEach((item) => {
      const link = document.createElement("a");
      link.className = "btn btn-secondary";
      link.href = item.url;
      link.textContent = `Follow on ${item.name}`;
      homeActions.append(link);
    });
  }

  const footerFollow = document.querySelector("[data-footer-follow]");
  if (footerFollow) {
    footerFollow.hidden = false;
    footerFollow.textContent = "";
    footerFollow.append("Follow along on ");
    liveSocials.forEach((item, index) => {
      if (index > 0) {
        footerFollow.append(index === liveSocials.length - 1 ? " and " : ", ");
      }
      const link = document.createElement("a");
      link.href = item.url;
      link.textContent = item.name;
      footerFollow.append(link);
    });
    footerFollow.append(".");
  }
}

const aboutSelect = document.querySelector("#about");
const wordingField = document.querySelector("[data-wording-field]");
const wordingInput = document.querySelector("#wording");

const syncWording = () => {
  if (!aboutSelect || !wordingField) return;
  const show = aboutSelect.value === "bauble";
  wordingField.hidden = !show;
  if (wordingInput) {
    if (show) wordingInput.setAttribute("aria-required", "true");
    else wordingInput.removeAttribute("aria-required");
  }
};

if (aboutSelect && document.body.dataset.page === "contact") {
  const map = { earrings: "earrings", clips: "clips", bauble: "bauble", custom: "custom" };
  const picked = map[new URLSearchParams(location.search).get("about") || ""];
  if (picked) aboutSelect.value = picked;
}

if (aboutSelect) {
  syncWording();
  aboutSelect.addEventListener("change", syncWording);
}

const preview = document.querySelector("#bauble-preview");
const tryInput = document.querySelector("#try-name");
const tryLimit = document.querySelector(".try-limit");
const useWording = document.querySelector("#use-wording");

const fitPreview = (text) => {
  if (!preview) return;
  preview.textContent = text;
  const circle = preview.closest(".bauble");
  if (!circle) return;
  const maxW = circle.clientWidth * 0.62;
  const maxH = circle.clientHeight * 0.46;
  let size = 52;
  preview.style.fontSize = `${size}px`;
  preview.style.maxWidth = `${maxW}px`;
  while (size > 16 && (preview.scrollWidth > maxW || preview.scrollHeight > maxH)) {
    size -= 1;
    preview.style.fontSize = `${size}px`;
  }
};

if (tryInput && preview) {
  const paint = () => {
    const raw = tryInput.value;
    const trimmed = raw.trim();
    const over = raw.length > 18;
    if (tryLimit) tryLimit.hidden = !over;
    const shown = trimmed ? raw.slice(0, 18).trim() || "Your name" : "Your name";
    fitPreview(shown);
  };
  paint();
  tryInput.addEventListener("input", paint);
  window.addEventListener("resize", paint);
}

if (useWording) {
  useWording.addEventListener("click", () => {
    const raw = tryInput ? tryInput.value.trim() : "";
    if (aboutSelect) {
      aboutSelect.value = "bauble";
      syncWording();
    }
    if (wordingInput && raw) wordingInput.value = raw;
  });
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const looksLikeContact = (value) => {
  if (emailPattern.test(value)) return true;
  const digits = value.replace(/\D/g, "");
  const phoneShape = /^[0-9+().\s-]{8,}$/.test(value);
  return phoneShape && digits.length >= 8 && digits.length <= 15;
};

const setFieldError = (input, message) => {
  const field = input.closest(".field");
  const error = field ? field.querySelector(".field-error") : null;
  if (message) {
    input.setAttribute("aria-invalid", "true");
    if (error) {
      error.hidden = false;
      error.textContent = message;
    }
    return true;
  }
  input.removeAttribute("aria-invalid");
  if (error) error.hidden = true;
  return false;
};

document.querySelectorAll(".enquire-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = form.querySelector("[name='name']");
    const contact = form.querySelector("[name='contact']");
    const about = form.querySelector("[name='about']");
    const wording = form.querySelector("[name='wording']");
    const message = form.querySelector("[name='message']");
    let invalid = false;
    let first = null;

    const mark = (input, bad) => {
      if (bad && !first) first = input;
      invalid = invalid || bad;
    };

    mark(name, setFieldError(name, name.value.trim() ? "" : "Please add your name."));

    const contactValue = contact.value.trim();
    let contactMessage = "";
    if (!contactValue) contactMessage = "Please add a phone number or email so I can reply.";
    else if (!looksLikeContact(contactValue)) {
      contactMessage = "That doesn't look like a phone number or email. Could you check it?";
    }
    mark(contact, setFieldError(contact, contactMessage));

    mark(about, setFieldError(about, about.value ? "" : "Please pick what it's about."));

    const wordingNeeded = about.value === "bauble";
    if (wording) {
      const wordingMessage = wordingNeeded && !wording.value.trim() ? "Please add the wording for the bauble." : "";
      mark(wording, setFieldError(wording, wordingMessage));
    }

    mark(message, setFieldError(message, message.value.trim() ? "" : "Please tell me a little about what you'd like."));

    if (first) first.focus();
    if (invalid) return;

    const honeypot = form.querySelector("[name='honeypot']");
    if (honeypot && honeypot.value.trim()) return;

    // Front end only. Max wires sending later and can call blissEnquiry.
  });

  form.querySelectorAll("input, select, textarea").forEach((input) => {
    input.addEventListener("input", () => {
      if (input.getAttribute("aria-invalid") === "true") {
        input.removeAttribute("aria-invalid");
        const error = input.closest(".field")?.querySelector(".field-error");
        if (error) error.hidden = true;
      }
    });
  });
});

window.blissEnquiry = {
  setSending(form, on) {
    form.classList.toggle("is-sending", Boolean(on));
    form.classList.remove("is-success", "is-error");
    const button = form.querySelector("[type='submit']");
    if (button) button.textContent = on ? "Sending" : "Send my enquiry";
  },
  showSuccess(form) {
    form.classList.remove("is-sending", "is-error");
    form.classList.add("is-success");
  },
  showError(form) {
    form.classList.remove("is-sending", "is-success");
    form.classList.add("is-error");
    const button = form.querySelector("[type='submit']");
    if (button) button.textContent = "Send my enquiry";
  },
};

const revealNodes = document.querySelectorAll(".reveal");
if (revealNodes.length) {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || !("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("is-in"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );
    revealNodes.forEach((node) => observer.observe(node));
  }
}
