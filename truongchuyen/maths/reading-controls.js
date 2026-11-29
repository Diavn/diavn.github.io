/* V-TALENT Mathematics reading preferences: focus, text size, calm/warm paper.
 * Preferences live on the learner's device only. */
"use strict";
(() => {
  if (!/(?:foundations-reader|invariants|chapter)\.html$/i.test(location.pathname)) return;
  document.addEventListener("DOMContentLoaded", () => {
    const body = document.body;
    const layout = document.querySelector(".layout");
    if (!layout || !body.classList.contains("maths-site")) return;
    if (document.getElementById("mReaderTools")) return;
    body.classList.add("m-reader-page");
    const toolbar = document.createElement("section");
    toolbar.className = "m-reader-tools";
    toolbar.id = "mReaderTools";
    toolbar.setAttribute("aria-label", "Reading preferences / Cài đặt đọc");
    toolbar.innerHTML = [
      '<div class="m-reader-tools-inner">',
        '<button type="button" id="mReaderFocus" aria-pressed="false"></button>',
        '<label class="m-reader-option" for="mReaderSize">',
          '<span id="mReaderSizeLabel"></span>',
          '<select id="mReaderSize"><option value="normal">A</option><option value="large">A+</option><option value="xl">A++</option></select>',
        '</label>',
        '<label class="m-reader-option" for="mReaderPaper">',
          '<span id="mReaderPaperLabel"></span>',
          '<select id="mReaderPaper"><option value="soft"></option><option value="warm"></option></select>',
        '</label>',
        '<button type="button" id="mReaderReset"></button>',
        '<span class="m-reader-hint" id="mReaderHint"></span>',
      '</div>'
    ].join("");
    const header = document.querySelector("header.m-header") || document.querySelector("header.header");
    if (header) header.insertAdjacentElement("afterend", toolbar);
    else layout.parentElement.insertBefore(toolbar, layout);

    const sizeEl = document.getElementById("mReaderSize");
    const paperEl = document.getElementById("mReaderPaper");
    const focusEl = document.getElementById("mReaderFocus");
    const resetEl = document.getElementById("mReaderReset");
    const safeRead = key => {
      try { return localStorage.getItem("vt-maths-reader-" + key); }
      catch { return null; }
    };
    const safeWrite = (key, value) => {
      try { localStorage.setItem("vt-maths-reader-" + key, String(value)); }
      catch { /* still work without storage */ }
    };
    sizeEl.value = ["normal", "large", "xl"].includes(safeRead("size")) ? safeRead("size") : "normal";
    paperEl.value = safeRead("paper") === "warm" ? "warm" : "soft";
    let focused = safeRead("focus") === "true";
    function renderLabels() {
      const en = document.documentElement.lang?.toLowerCase().startsWith("en");
      document.getElementById("mReaderSizeLabel").textContent = en ? "Text size" : "Cỡ chữ";
      document.getElementById("mReaderPaperLabel").textContent = en ? "Background" : "Nền";
      paperEl.options[0].textContent = en ? "Soft" : "Dịu";
      paperEl.options[1].textContent = en ? "Warm" : "Ấm";
      focusEl.textContent = focused
        ? (en ? "Exit focus" : "Thoát tập trung")
        : (en ? "Focus reading" : "Đọc tập trung");
      focusEl.setAttribute("aria-pressed", String(focused));
      resetEl.textContent = en ? "Reset" : "Mặc định";
      document.getElementById("mReaderHint").textContent = en
        ? "Theory · Problems · Solutions"
        : "Lý thuyết · Câu hỏi · Lời giải";
    }
    function apply() {
      body.dataset.mReaderSize = sizeEl.value;
      body.dataset.mReaderPaper = paperEl.value;
      body.classList.toggle("m-reading-focus", focused);
      safeWrite("size", sizeEl.value);
      safeWrite("paper", paperEl.value);
      safeWrite("focus", focused);
      renderLabels();
    }
    sizeEl.addEventListener("change", apply);
    paperEl.addEventListener("change", apply);
    focusEl.addEventListener("click", () => { focused = !focused; apply(); });
    resetEl.addEventListener("click", () => {
      sizeEl.value = "normal";
      paperEl.value = "soft";
      focused = false;
      apply();
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && focused) { focused = false; apply(); }
    });
    new MutationObserver(renderLabels).observe(document.documentElement, {
      attributes: true, attributeFilter: ["lang"]
    });
    apply();
  });
})();
