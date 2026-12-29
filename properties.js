(function () {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const grid = $("#propsGrid");
  const emptyMsg = $("#emptyMsg");
  const resultCount = $("#resultCount");
  if (!grid || typeof PROPERTIES === "undefined") return;

  const fArea = $("#fArea");
  const fType = $("#fType");
  const fMax = $("#fMax");
  const fReset = $("#fReset");

  const params = new URLSearchParams(location.search);
  const urlArea = params.get("area");
  if (urlArea && fArea) {
    const opt = [...fArea.options].find((o) => o.value === urlArea);
    if (opt) fArea.value = urlArea;
  }

  function render() {
    const area = fArea ? fArea.value : "";
    const type = fType ? fType.value : "";
    const max = fMax && fMax.value ? parseFloat(fMax.value) : null;

    const list = PROPERTIES.filter((p) => {
      if (area && p.area !== area) return false;
      if (type && p.type !== type) return false;
      if (max !== null && !isNaN(max) && p.price > max) return false;
      return true;
    });

    grid.innerHTML = list.map(window.SOPA.renderPropertyCard).join("");

    if (resultCount) {
      resultCount.textContent =
        list.length === 0 ? "" : "عدد النتائج: " + list.length + " عقار";
    }

    if (emptyMsg) emptyMsg.hidden = list.length !== 0;
  }

  [fArea, fType, fMax].forEach((el) => {
    if (el) el.addEventListener("input", render);
    if (el) el.addEventListener("change", render);
  });

  if (fReset) {
    fReset.addEventListener("click", () => {
      if (fArea) fArea.value = "";
      if (fType) fType.value = "";
      if (fMax) fMax.value = "";
      render();
    });
  }

  render();
})();
