
  /* === Contact  Details=== */


document.addEventListener("DOMContentLoaded", () => {
  /* === CONTACT FORM SUBMISSION === */
  const contactForm = document.getElementById("contact-form");
  const contactMsg = document.getElementById("contact-msg");

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = document.getElementById("contact-name").value.trim();
    const email = document.getElementById("contact-email").value.trim();
    const message = document.getElementById("contact-message").value.trim();

    if (!name || !email || !message) {
      contactMsg.textContent = "Please fill in all fields.";
      contactMsg.style.color = "red";
      return;
    }

    const feedback = {
      name,
      email,
      message,
      date: new Date().toLocaleString()
    };

    // Retrieve existing feedbacks
    const existing = JSON.parse(localStorage.getItem("greenbiteFeedback")) || [];

    // Append new feedback
    existing.push(feedback);
    localStorage.setItem("greenbiteFeedback", JSON.stringify(existing));

    // Reset form
    contactForm.reset();
    contactMsg.textContent = "Thank you! Your message has been received. ✅";
    contactMsg.style.color = "green";
  });

  /* === FAQ ACCORDION (already working but repeating for completeness) === */
  document.querySelectorAll(".accordion").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = btn.nextElementSibling;
      panel.style.display = panel.style.display === "block" ? "none" : "block";
    });
  });

  /* === Dynamic Year in Footer === */
  const year = document.getElementById("year");
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  /* === Newsletter Subscription (if not already present in your JS) === */
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterMsg = document.getElementById("newsletter-msg");

  newsletterForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = document.getElementById("newsletter-email").value.trim();
    if (!email) {
      newsletterMsg.textContent = "Please enter a valid email.";
      return;
    }

    localStorage.setItem("greenbiteNewsletter", email);
    newsletterMsg.textContent = "Subscribed! 🎉";
  });
});