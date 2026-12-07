/* ===== EDIT THESE BEFORE PUBLISHING ===== */
const CONFIG = {
  email: "",   // e.g. "info@yourdomain.com"
  phone: "+91 81084 82828",   // e.g. "+91 98765 43210" (include country code)
};
/* ======================================== */

const $ = (s, el = document) => el.querySelector(s);
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

$("#year").textContent = new Date().getFullYear();

// Contact details: fill from CONFIG, or leave the placeholder visible
if (CONFIG.email) {
  const a = $("#contactEmail");
  a.textContent = CONFIG.email;
  a.href = "mailto:" + CONFIG.email;
}
if (CONFIG.phone) {
  const a = $("#contactPhone");
  const digits = CONFIG.phone.replace(/\D/g, "");
  a.textContent = CONFIG.phone;
  a.href = "https://wa.me/" + digits;
  a.target = "_blank";
  a.rel = "noopener noreferrer";

  // Floating WhatsApp shortcut. The number must be international format without punctuation in the URL.
  const chatLink = document.createElement("a");
  chatLink.className = "whatsapp-chat";
  chatLink.href = `https://wa.me/${digits}?text=${encodeURIComponent("Hello Saurdip Technologies, I'd like to enquire about your services.")}`;
  chatLink.target = "_blank";
  chatLink.rel = "noopener noreferrer";
  chatLink.setAttribute("aria-label", "Chat with Saurdip Technologies on WhatsApp (opens in a new tab)");
  chatLink.innerHTML = '<svg aria-hidden="true" viewBox="0 0 32 32" focusable="false"><path d="M16 3a12.7 12.7 0 0 0-10.9 19.2L3.5 29l7-1.8A12.9 12.9 0 1 0 16 3Zm0 23.3c-1.8 0-3.5-.5-5-1.4l-.4-.2-4.1 1.1 1.1-4-.3-.5A10.4 10.4 0 1 1 16 26.3Zm5.7-7.8c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.6 8.6 0 0 1-2.5-1.5 9.4 9.4 0 0 1-1.7-2.1c-.2-.4 0-.5.2-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.3 3.2 1.5 3.4a12 12 0 0 0 4.7 4.1c.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4s-.3-.2-.6-.4Z"/></svg><span>Chat on WhatsApp</span>';

  const chatStyles = document.createElement("style");
  chatStyles.textContent = `
    .whatsapp-chat {
      position: fixed;
      right: 24px;
      bottom: 24px;
      z-index: 100;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 14px 18px;
      border: 1px solid rgba(255,255,255,.18);
      border-radius: 999px;
      background: #25d366;
      color: #062416;
      font: 700 1rem/1.2 var(--body, system-ui, sans-serif);
      box-shadow: 0 8px 24px rgba(0,0,0,.28);
      transition: transform .2s, box-shadow .2s;
    }
    .whatsapp-chat:hover {
      transform: translateY(-2px);
      box-shadow: 0 12px 30px rgba(0,0,0,.35);
    }
    .whatsapp-chat:focus-visible {
      outline: 3px solid #fff;
      outline-offset: 4px;
    }
    .whatsapp-chat svg { width: 24px; height: 24px; fill: currentColor; flex: none; }
    @media (max-width: 560px) {
      .whatsapp-chat { right: 16px; bottom: 16px; padding: 14px; }
      .whatsapp-chat span { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
    }
    @media (prefers-reduced-motion: reduce) { .whatsapp-chat { transition: none; } }
  `;
  document.head.append(chatStyles);
  document.body.append(chatLink);
}

// Mobile menu
const toggle = $(".menu-toggle");
const nav = $(".nav");
const setMenu = (open) => {
  nav.classList.toggle("open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.textContent = open ? "✕" : "☰";
  toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
};
toggle.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => e.target.closest("a") && setMenu(false));
document.addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));

// Card tilt (pointer devices only)
if (!reduceMotion && matchMedia("(hover: hover)").matches) {
  document.querySelectorAll("[data-tilt]").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(800px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-4px)`;
    });
    card.addEventListener("pointerleave", () => (card.style.transform = ""));
  });
}

// Enquiry form: opens the visitor's email app with the message filled in
$("#contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const note = $("#formNote");
  if (!CONFIG.email) {
    note.textContent = "Email address not set yet. Add it to CONFIG in script.js.";
    note.classList.add("error");
    return;
  }
  const f = new FormData(e.target);
  const subject = `Enquiry: ${f.get("service")} (${f.get("name")})`;
  const body = `${f.get("message")}\n\nName: ${f.get("name")}\nEmail: ${f.get("email")}\nService: ${f.get("service")}`;
  note.classList.remove("error");
  note.textContent = "Opening your email app. If nothing opens, email us directly at " + CONFIG.email + ".";
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
