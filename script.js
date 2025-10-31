document.addEventListener("DOMContentLoaded", () => {
  // Highlight active nav link
  const currentPage = window.location.pathname.split("/").pop();
  document.querySelectorAll("nav a").forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });

  // Contact form validation
  const form = document.getElementById("contactForm");
  const message = document.getElementById("formMessage");

  if (form) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = form.name.value.trim();
      const email = form.email.value.trim();
      const subject = form.subject.value.trim();
      const msg = form.message.value.trim();

      if (!name || !email || !subject || !msg) {
        message.textContent = "Please fill in all fields.";
        message.style.color = "red";
        return;
      }

      const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,}$/;
      if (!emailPattern.test(email)) {
        message.textContent = "Invalid email format.";
        message.style.color = "red";
        return;
      }

      message.textContent = "Message sent successfully!";
      message.style.color = "green";
      form.reset();
    });
  }
});
