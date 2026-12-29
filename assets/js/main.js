(function () {
  var C = window.IQQA || {};

  function waLink(text) {
    return "https://wa.me/" + C.whatsappNumber + (text ? "?text=" + encodeURIComponent(text) : "");
  }
  window.IQQA_waLink = waLink;

  // Mobile menu
  var toggle = document.querySelector(".menu-toggle");
  var links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", function () {
      var open = links.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Dropdown menus: hover on desktop, tap the arrow to expand or collapse
  var menus = document.querySelectorAll(".has-menu");
  menus.forEach(function (li) {
    var btn = li.querySelector(".sub-toggle");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = !li.classList.contains("open");
      menus.forEach(function (m) { m.classList.remove("open"); m.querySelector(".sub-toggle").setAttribute("aria-expanded", "false"); });
      li.classList.toggle("open", open);
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });
  // On phones and tablets, tapping a heading drops its list instead of leaving the page
  var small = window.matchMedia ? window.matchMedia("(max-width: 960px)") : { matches: false };
  menus.forEach(function (li) {
    li.querySelector(".menu-head > a").addEventListener("click", function (e) {
      if (!small.matches) return;
      e.preventDefault();
      li.querySelector(".sub-toggle").click();
    });
  });
  document.addEventListener("click", function (e) {
    if (!e.target.closest(".has-menu")) menus.forEach(function (m) { m.classList.remove("open"); m.querySelector(".sub-toggle").setAttribute("aria-expanded", "false"); });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") menus.forEach(function (m) { m.classList.remove("open"); });
  });
  // Close the mobile menu after picking a link on the same page
  document.querySelectorAll(".submenu a").forEach(function (a) {
    a.addEventListener("click", function () { if (links) links.classList.remove("open"); menus.forEach(function (m) { m.classList.remove("open"); }); });
  });

  // WhatsApp links: <a data-wa="optional prefilled message">
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.setAttribute("href", waLink(a.getAttribute("data-wa") || "Hi IQ Quest Academy, I'd like to know more."));
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener");
  });
  document.querySelectorAll("[data-wa-display]").forEach(function (el) { el.textContent = C.whatsappDisplay; });

  // Year
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  // Booking form (Contact page)
  var form = document.getElementById("booking-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var msg = document.getElementById("booking-msg");
      var d = new FormData(form);
      var data = {
        action: "booking",
        parentName: (d.get("parentName") || "").trim(),
        mobile: (d.get("mobile") || "").replace(/\D/g, ""),
        email: (d.get("email") || "").trim(),
        childAge: d.get("childAge") || "",
        area: (d.get("area") || "").trim(),
        preferredTime: d.get("preferredTime") || "",
        message: (d.get("message") || "").trim(),
        offers: d.get("offers") ? "yes" : "no",
        page: location.pathname
      };
      if (!data.parentName || data.mobile.length < 10 || !d.get("consent")) {
        msg.className = "form-msg error";
        msg.textContent = "Please add your name, a 10-digit mobile number and tick the consent box.";
        return;
      }
      var text = "Hi IQ Quest Academy, I'd like to book the free thinking-skills assessment.\n" +
        "Parent: " + data.parentName + "\nMobile: " + data.mobile +
        (data.email ? "\nEmail: " + data.email : "") +
        "\nChild's age: " + data.childAge +
        (data.area ? "\nSociety / area: " + data.area : "") +
        (data.preferredTime ? "\nPreferred time: " + data.preferredTime : "") +
        (data.message ? "\nNote: " + data.message : "");

      if (!C.backendUrl) {
        window.open(waLink(text), "_blank", "noopener");
        msg.className = "form-msg ok";
        msg.textContent = "WhatsApp is opening with your details. Just press send and we'll reply.";
        return;
      }
      var btn = form.querySelector("button[type=submit]");
      btn.disabled = true;
      fetch(C.backendUrl, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res && res.ok) {
            form.reset();
            msg.className = "form-msg ok";
            msg.textContent = "Thank you! We've got your request and will message you on WhatsApp soon.";
          } else { throw new Error((res && res.error) || "failed"); }
        })
        .catch(function () {
          msg.className = "form-msg error";
          msg.innerHTML = "Sorry, that didn't go through. Please <a href=\"" + waLink(text) + "\" target=\"_blank\" rel=\"noopener\">send it on WhatsApp</a> instead.";
        })
        .finally(function () { btn.disabled = false; });
    });
  }
})();
