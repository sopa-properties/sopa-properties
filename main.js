(function () {
  "use strict";

  const $ = (sel) => document.querySelector(sel);

  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const sendBtn = $("#send");
  if (sendBtn) {
    const areaEl = $("#area");
    const typeEl = $("#type");
    const budgetEl = $("#budget");
    const nameEl = $("#name");

    function updateLink() {
      const area = areaEl ? areaEl.value : "";
      const type = typeEl ? typeEl.value : "";
      const budget = budgetEl ? budgetEl.value.trim() : "";
      const name = nameEl ? nameEl.value.trim() : "";

      let msg = "السلام عليكم، ";
      if (name) msg += "أنا " + name + ". ";
      msg += "بدور على ";
      msg += type || "عقار";
      msg += " في ";
      msg += area || "منطقتكم";
      if (budget) msg += "، ميزانيتي " + budget;
      msg += ".";

      const url =
        "https://wa.me/" +
        (typeof WA_NUMBER !== "undefined" ? WA_NUMBER : "201557925669") +
        "?text=" +
        encodeURIComponent(msg);
      sendBtn.href = url;
    }

    ["input", "change"].forEach((ev) => {
      [areaEl, typeEl, budgetEl, nameEl].forEach((el) => {
        if (el) el.addEventListener(ev, updateLink);
      });
    });

    const form = sendBtn.closest("form");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        updateLink();
        window.open(sendBtn.href, "_blank");
      });
    }

    updateLink();
  }

  window.SOPA = window.SOPA || {};
  window.SOPA.renderPropertyCard = function (p) {
    const waMsg = encodeURIComponent(
      "السلام عليكم، مهتم بالعقار: " + p.title + " (" + p.priceText + "). ممكن تفاصيل أكتر؟"
    );
    const waLink =
      "https://wa.me/" +
      (typeof WA_NUMBER !== "undefined" ? WA_NUMBER : "201557925669") +
      "?text=" +
      waMsg;

    return `
      <article class="prop-card">
        <div class="prop-media">${p.icon || "🏠"}</div>
        <div class="prop-body">
          <div class="prop-tags">
            <span class="tag type">${p.type}</span>
            <span class="tag">${p.area}</span>
          </div>
          <h3 class="prop-title">${p.title}</h3>
          <p class="prop-desc">${p.desc}</p>
          <div class="prop-price">${p.priceText}</div>
          <div class="prop-actions">
            <a class="btn btn-sm" href="${waLink}" target="_blank" rel="noopener">اسأل عنه</a>
          </div>
        </div>
      </article>
    `;
  };

  const featuredGrid = $("#featuredGrid");
  if (featuredGrid && typeof PROPERTIES !== "undefined") {
    featuredGrid.innerHTML = PROPERTIES.slice(0, 3)
      .map(window.SOPA.renderPropertyCard)
      .join("");
  }
})();
