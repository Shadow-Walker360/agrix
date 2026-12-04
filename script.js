/*
  AGRILINK PORTFOLIO — CONTACT CONFIGURATION

  Before publishing, replace the empty value below with AgriLink's verified
  business email address. Do not publish a guessed or unmonitored address.

  Example:
  const AGRILINK_CONTACT_EMAIL = "hello@your-verified-domain.com";
*/
const AGRILINK_CONTACT_EMAIL = "";

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    menuToggle?.setAttribute("aria-label", "Open navigation");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

const contactEmailText = document.getElementById("contactEmailText");
const form = document.getElementById("contactForm");
const feedback = document.getElementById("formFeedback");

if (AGRILINK_CONTACT_EMAIL.trim()) {
  contactEmailText.textContent = AGRILINK_CONTACT_EMAIL;
} else {
  contactEmailText.textContent = "Official email to be announced";
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.reportValidity()) return;

  if (!AGRILINK_CONTACT_EMAIL.trim()) {
    feedback.textContent =
      "The enquiry form is ready, but AgriLink's verified business email has not yet been configured. Add it in script.js before publishing.";
    feedback.classList.add("feedback-warning");
    return;
  }

  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const senderEmail = String(data.get("email") || "").trim();
  const interest = String(data.get("interest") || "").trim();
  const message = String(data.get("message") || "").trim();

  const subject = encodeURIComponent(`AgriLink enquiry — ${interest}`);
  const body = encodeURIComponent(
    `Hello AgriLink,\n\n` +
    `My name is ${name}.\n` +
    `My email address is ${senderEmail}.\n` +
    `I'm interested in: ${interest}.\n\n` +
    `${message}\n\n` +
    `Regards,\n${name}`
  );

  feedback.textContent = "Your email application should open with the enquiry prepared. Review it and send it to contact AgriLink.";
  feedback.classList.remove("feedback-warning");
  window.location.href = `mailto:${AGRILINK_CONTACT_EMAIL}?subject=${subject}&body=${body}`;
});
