/*
 * Marketlube concept-build kit (27 Oct 2026). Every concept demo loads this first, in <head>:
 *   <html lang="en" data-concept="<write-up slug>" data-concept-brand="<Brand name>">
 *   <link rel="stylesheet" href="/demos/_kit/concept.css">
 *   <script src="/demos/_kit/concept.js"></script>
 * It adds the fixed label bar ("Concept build by Marketlube. <Brand> is not a real company.") linking to the
 * write-up at /projects/<slug>, and makes the demo safe: forms never send, and tel:, mailto:, sms: and
 * WhatsApp links never open an app. Both show a short note instead. Demos must not remove or hide the bar.
 * On an Arabic page (<html lang="ar">) the bar and the note are in Arabic, right to left, with the brand's Arabic
 * name from data-concept-brand-ar when the page sets it.
 */
(function () {
  var html = document.documentElement;
  var slug = html.getAttribute("data-concept") || "";
  var brand = html.getAttribute("data-concept-brand") || "This brand";
  var about = "/projects/" + slug;
  var ar = /^ar\b/i.test(html.getAttribute("lang") || "");
  var brandAr = html.getAttribute("data-concept-brand-ar") || brand;
  var esc = function (s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  };

  function bar() {
    if (document.getElementById("mlc-bar")) return;
    var b = document.createElement("div");
    b.id = "mlc-bar";
    b.setAttribute("role", "note");
    if (ar) {
      b.setAttribute("dir", "rtl");
      b.setAttribute("lang", "ar");
      b.innerHTML =
        '<span class="mlc-dot" aria-hidden="true"></span>' +
        '<span class="mlc-txt"><b>نموذج تجريبي من Marketlube.</b> ' +
        '<span class="mlc-full">«' + esc(brandAr) + "» ليست شركة حقيقية.</span>" +
        '<span class="mlc-short">ليست شركة حقيقية.</span></span>' +
        '<a class="mlc-link" href="' + esc(about) + '" target="_top" lang="en" dir="ltr"><span class="mlc-full">About this build</span><span class="mlc-short">About</span></a>';
      document.body.insertBefore(b, document.body.firstChild);
      return;
    }
    b.setAttribute("dir", "ltr");
    b.setAttribute("lang", "en");
    b.innerHTML =
      '<span class="mlc-dot" aria-hidden="true"></span>' +
      '<span class="mlc-txt"><b>Concept build by Marketlube.</b> ' +
      '<span class="mlc-full">' + esc(brand) + " is not a real company.</span>" +
      '<span class="mlc-short">Not a real company.</span></span>' +
      '<a class="mlc-link" href="' + esc(about) + '" target="_top"><span class="mlc-full">About this build</span><span class="mlc-short">About</span></a>';
    document.body.insertBefore(b, document.body.firstChild);
  }

  function note() {
    var t = document.getElementById("mlc-toast");
    if (!t) {
      t = document.createElement("div");
      t.id = "mlc-toast";
      t.setAttribute("role", "status");
      t.setAttribute("aria-live", "polite");
      t.setAttribute("dir", "ltr");
      t.setAttribute("lang", "en");
      document.body.appendChild(t);
    }
    if (ar) {
      t.setAttribute("dir", "rtl");
      t.setAttribute("lang", "ar");
      t.textContent = "هذا نموذج تجريبي من Marketlube. لم يُرسَل أي شيء، ولم تبدأ أي مكالمة أو رسالة.";
    } else {
      t.textContent = "This is a concept build by Marketlube. Nothing was sent, and no call or message was started.";
    }
    t.classList.add("on");
    clearTimeout(t._h);
    t._h = setTimeout(function () { t.classList.remove("on"); }, 3600);
  }

  document.addEventListener("submit", function (e) { e.preventDefault(); note(); }, true);
  document.addEventListener("click", function (e) {
    var a = e.target && e.target.closest ? e.target.closest("a[href]") : null;
    if (!a) return;
    var h = a.getAttribute("href") || "";
    if (/^(tel:|mailto:|sms:)/i.test(h) || /(wa\.me|whatsapp\.com)/i.test(h)) { e.preventDefault(); note(); }
  }, true);

  window.MLConcept = { slug: slug, brand: brand, about: about, note: note };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", bar);
  else bar();
})();
