
/* =========================================================
   mail.js
   EmailJS integration for Contact Form + Client Review Form
   WhatsApp buttons are not affected.
========================================================= */

(function () {
    "use strict";

    // EMAILJS CONFIGURATION
    var CONFIG = {
        publicKey: "hmYerv8ef0f3rjJTF",
        serviceId: "service_jfs0ldq",
        templateId: "template_ka8zlfh",
        reviewTemplateId: "template_wvsopm8",
        fallbackEmail: "waleedanjum482@gmail.com"
    };

    function isSet(value) {
        return value && value.indexOf("PASTE") !== 0;
    }

    function ready() {
        return (
            !!window.emailjs &&
            isSet(CONFIG.publicKey) &&
            isSet(CONFIG.serviceId) &&
            isSet(CONFIG.templateId)
        );
    }

    // Initialize EmailJS
    if (ready()) {
        window.emailjs.init({
            publicKey: CONFIG.publicKey
        });
    }

    // SUCCESS / ERROR MESSAGE
    function note(form, message, success) {
        var messageBox = form.querySelector(".formnote");

        if (!messageBox) {
            messageBox = document.createElement("p");
            messageBox.className = "formnote";
            messageBox.setAttribute("role", "status");
            messageBox.setAttribute("aria-live", "polite");
            form.appendChild(messageBox);
        }

        messageBox.textContent = message;
        messageBox.setAttribute(
            "data-state",
            success ? "ok" : "error"
        );
    }

    // HANDLE EMAIL BUTTONS
    document.addEventListener("click", function (event) {

        var button = event.target.closest
            ? event.target.closest('button[data-via="mail"]')
            : null;

        // Only handle email buttons when EmailJS is ready
        if (!button || !ready()) return;

        var form = button.closest("form");

        if (!form) return;

        // Stop existing mailto behaviour
        event.preventDefault();
        event.stopImmediatePropagation();

        // Validate form
        if (!form.reportValidity()) return;

        // Collect form fields
        var params = {};

        new FormData(form).forEach(function (value, key) {
            params[key.toLowerCase()] =
                String(value).trim() || "Not provided";
        });

        // Identify contact or review form
        var isReview =
            (form.getAttribute("data-subject") || "").toLowerCase() === "client review"

        var name = params.name || "Website visitor";

        var email =
            params.email && params.email !== "Not provided"
                ? params.email
                : "";

        // EmailJS template variables
        params.name = name;
        params.from_name = name;
        params.from_email = email || "Not provided";
        params.reply_to = email || CONFIG.fallbackEmail;
        params.time = new Date().toLocaleString();

        params.subject =
            (form.getAttribute("data-subject") || "Website enquiry") +
            " from " + name;

        // Select the correct template
        var templateId = CONFIG.templateId;

        if (isReview) {
            if (isSet(CONFIG.reviewTemplateId)) {
                templateId = CONFIG.reviewTemplateId;
            } else {
                params.service = "Client review";
                params.message = params.review || "";
            }
        }

        // Save original button text
        var originalText = button.textContent;

        // Prevent duplicate submissions
        button.disabled = true;
        button.textContent = "Sending...";

        // Clear previous message
        var previousNote = form.querySelector(".formnote");
        if (previousNote) {
            previousNote.textContent = "";
        }

        // SEND EMAIL
        window.emailjs.send(
            CONFIG.serviceId,
            templateId,
            params
        )
        .then(function () {

            // Show success message only after successful sending
            note(
                form,
                "✓ Email sent successfully! Thank you for contacting me. I'll reply soon.",
                true
            );

            // Reset form after successful sending
            form.reset();

        })
        .catch(function (error) {

            // Log actual error for debugging
            console.error("EmailJS error:", error);

            // Show error message
            note(
                form,
                "✕ Email could not be sent. Please try again or email " +
                CONFIG.fallbackEmail + ".",
                false
            );

        })
        .finally(function () {

            // Restore button
            button.disabled = false;
            button.textContent = originalText;

        });

    }, true);

})();



document.querySelectorAll(".form").forEach((form) => {
  const whatsappNumber = "923067123116"; // Your WhatsApp number with country code

  form.querySelectorAll("[data-via]").forEach((button) => {
    button.addEventListener("click", () => {
      // Validate the form
      if (!form.reportValidity()) return;

      // Get form values
      const data = new FormData(form);

      const name = data.get("Name");
      const email = data.get("Email");
      const service = data.get("Service");
      const budget = data.get("Budget") || "Not specified";
      const timeline = data.get("Timeline") || "Not specified";
      const message = data.get("Message");

      // Create message
      const subject = form.dataset.subject || "Project enquiry";

      const body = `
${subject}

Name: ${name}
Email: ${email}

Service: ${service}
Budget: ${budget}
Timeline: ${timeline}

Project Details:
${message}
      `.trim();

      // WhatsApp
      if (button.dataset.via === "wa") {
        const whatsappURL =
          `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(body)}`;

        window.open(whatsappURL, "_blank");
      }

      // Email
      if (button.dataset.via === "mail") {
        const mailtoURL =
          `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoURL;
      }
    });
  });
});