/* contact-email.js
   Sends the "Send by email" buttons (contact form + review form) with EmailJS.
   Until you fill in the 3 keys below, nothing changes: your current
   mailto behaviour keeps working. The WhatsApp buttons are never touched. */
(function () {
    var CONFIG = {
        publicKey: "hmYerv8ef0f3rjJTF",     // EmailJS > Account > API keys
        serviceId: "service_jfs0ldq",     // EmailJS > Email Services
        templateId: "template_ka8zlfh",    // EmailJS > Email Templates
        reviewTemplateId: "template_wvsopm8", // template for the REVIEW form (optional)
        fallbackEmail: "waleedanjum482@gmail.com"
    };


    function isSet(v) { return v && v.indexOf("PASTE") !== 0; }

    function ready() {
        return !!window.emailjs && isSet(CONFIG.publicKey) && isSet(CONFIG.serviceId) && isSet(CONFIG.templateId);
    }

    if (ready()) window.emailjs.init({ publicKey: CONFIG.publicKey });

    // Small message under the buttons ("Sent" / "Could not send")
    function note(form, text, ok) {
        var n = form.querySelector(".formnote");
        if (!n) {
            n = document.createElement("p");
            n.className = "formnote";
            n.setAttribute("role", "status");
            form.appendChild(n);
        }
        n.textContent = text;
        n.setAttribute("data-state", ok ? "ok" : "error");
    }

    // Capture phase: runs before your other scripts, so the mailto is skipped
    document.addEventListener("click", function (e) {
        var btn = e.target.closest ? e.target.closest('button[data-via="mail"]') : null;
        if (!btn || !ready()) return;

        var form = btn.closest("form");
        if (!form) return;

        e.preventDefault();
        e.stopImmediatePropagation();
        if (!form.reportValidity()) return;      // shows "please fill this field"

        // Each field becomes its own variable: "Budget" -> {{budget}}
        var params = {};
        new FormData(form).forEach(function (value, key) {
            params[key.toLowerCase()] = String(value).trim() || "Not provided";
        });

        var isReview = form.getAttribute("data-subject") === "Client review";
        var name = params.name || "Website visitor";
        var email = params.email && params.email !== "Not provided" ? params.email : "";

        params.name = name;
        params.from_name = name;
        params.from_email = email || "Not provided";
        params.reply_to = email || CONFIG.fallbackEmail;
        params.time = new Date().toLocaleString();
        params.subject = (form.getAttribute("data-subject") || "Website enquiry") + " from " + name;

        // Review form: use its own template if you set one, else reuse the contact template
        var templateId = CONFIG.templateId;
        if (isReview) {
            if (isSet(CONFIG.reviewTemplateId)) {
                templateId = CONFIG.reviewTemplateId;
            } else {
                params.service = "Client review";
                params.message = params.review || "";
            }
        }

        var label = btn.textContent;
        btn.disabled = true;
        btn.textContent = "Sending…";

        window.emailjs.send(CONFIG.serviceId, templateId, params).then(function () {
            note(form, "Thanks! Your message was sent. I will reply soon.", true);
            form.reset();
        }).catch(function () {
            note(form, "Could not send. Please email " + CONFIG.fallbackEmail + " or use WhatsApp.", false);
        }).then(function () {
            btn.disabled = false;
            btn.textContent = label;
        });
    }, true);
})();
