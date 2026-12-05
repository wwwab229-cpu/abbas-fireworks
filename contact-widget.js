/*!
 * contact-widget.js : Reusable floating contact menu
 * Main button = WhatsApp icon. Click -> WhatsApp, Call, Text options.
 */
(function () {
  "use strict";

  var script = document.currentScript;
  if (!script) return;

  var ds = script.dataset;
  var phone = (ds.phone || "").replace(/\D/g, "");
  if (!phone) {
    console.warn("[contact-widget] data-phone missing. Number country code ke saath dalein.");
    return;
  }

  var cfg = {
    phone: phone,
    waMsg: ds.waMessage || "Assalam o Alaikum! I’m contacting Abbas Fireworks. Could you please assist me with my inquiry?",
    smsMsg: ds.smsMessage || "Assalam o Alaikum!",
    position: ds.position === "left" ? "left" : "right",
    offset: ds.offset || "24px",
    bottom: ds.bottom || "24px",
    container: ds.container || ""
  };

  var STYLE_ID = "contact-widget-style";
  if (!document.getElementById(STYLE_ID)) {
    var css = [
      ".cw-fab{position:fixed;z-index:9999;display:flex;flex-direction:column;gap:10px;font-family:system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;}",
      ".cw-fab.cw-right{align-items:flex-end;}",
      ".cw-fab.cw-left{align-items:flex-start;}",
      ".cw-fab.cw-inline{position:relative;inset:auto;}",
      ".cw-main{position:relative;width:56px;height:56px;border:none;border-radius:50%;cursor:pointer;display:grid;place-items:center;color:#fff;background:linear-gradient(135deg,#25d366,#128c7e);box-shadow:0 10px 28px rgba(37,211,102,.45);transition:transform .3s ease;}",
      ".cw-main:hover{transform:scale(1.08);}",
      ".cw-main:focus-visible{outline:3px solid #fde68a;outline-offset:4px;}",
      ".cw-main svg{width:28px;height:28px;position:absolute;transition:transform .35s ease,opacity .35s ease;}",
      ".cw-main .cw-x{width:26px;height:26px;opacity:0;transform:rotate(-90deg) scale(.5);}",
      ".cw-main::before,.cw-main::after{content:'';position:absolute;inset:-6px;border-radius:50%;border:2px solid rgba(37,211,102,.7);animation:cwPulse 2.4s ease-out infinite;pointer-events:none;}",
      ".cw-main::after{animation-delay:1.2s;}",
      ".cw-fab.cw-open .cw-main{background:linear-gradient(135deg,#f43f5e,#a855f7);box-shadow:0 10px 28px rgba(168,85,247,.45);}",
      ".cw-fab.cw-open .cw-main .cw-wa{opacity:0;transform:rotate(90deg) scale(.5);}",
      ".cw-fab.cw-open .cw-main .cw-x{opacity:1;transform:rotate(0) scale(1);}",
      ".cw-fab.cw-open .cw-main::before,.cw-fab.cw-open .cw-main::after{animation:none;opacity:0;}",
      ".cw-list{list-style:none;display:flex;flex-direction:column;gap:12px;}",
      ".cw-fab.cw-right .cw-list{align-items:flex-end;}",
      ".cw-fab.cw-left .cw-list{align-items:flex-start;}",
      ".cw-item{display:flex;align-items:center;gap:10px;opacity:0;transform:translateY(16px) scale(.8);pointer-events:none;transition:opacity .3s ease,transform .35s cubic-bezier(.34,1.56,.64,1);}",
      ".cw-fab.cw-left .cw-item{flex-direction:row-reverse;}",
      ".cw-fab.cw-open .cw-item{opacity:1;transform:none;pointer-events:auto;}",
      ".cw-fab.cw-open .cw-item:nth-child(1){transition-delay:.12s;}",
      ".cw-fab.cw-open .cw-item:nth-child(2){transition-delay:.06s;}",
      ".cw-fab.cw-open .cw-item:nth-child(3){transition-delay:0s;}",
      ".cw-label{background:#fff;color:#1f2937;font-size:14px;font-weight:600;padding:6px 12px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.12);white-space:nowrap;}",
      ".cw-btn{width:46px;height:46px;border-radius:50%;display:grid;place-items:center;color:#fff;text-decoration:none;box-shadow:0 8px 20px rgba(0,0,0,.2);transition:transform .25s ease,box-shadow .25s ease;}",
      ".cw-btn svg{width:21px;height:21px;}",
      ".cw-btn:hover{transform:scale(1.15) rotate(-6deg);box-shadow:0 12px 28px rgba(0,0,0,.3);}",
      ".cw-btn:focus-visible{outline:3px solid #fde68a;outline-offset:3px;}",
      ".cw-wa-btn{background:linear-gradient(135deg,#25d366,#128c7e);}",
      ".cw-call-btn{background:linear-gradient(135deg,#38bdf8,#2563eb);}",
      ".cw-text-btn{background:linear-gradient(135deg,#fb923c,#ec4899);}",
      "@keyframes cwPulse{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.6);opacity:0}}",
      "@media (max-width:480px){.cw-label{display:none;}}",
      "@media (prefers-reduced-motion:reduce){.cw-fab *,.cw-fab *::before,.cw-fab *::after{animation:none!important;transition:none!important;}}"
    ].join("");

    var style = document.createElement("style");
    style.id = STYLE_ID;
    style.textContent = css;
    document.head.appendChild(style);
  }

  var WA_PATH = "M20.52 3.48A11.82 11.82 0 0 0 12.04 0C5.5 0 .17 5.33.17 11.87c0 2.09.55 4.13 1.59 5.93L0 24l6.35-1.66a11.85 11.85 0 0 0 5.69 1.45h.01c6.54 0 11.87-5.33 11.87-11.87 0-3.17-1.23-6.15-3.4-8.44zM12.05 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.77.99 1.01-3.67-.24-.38a9.87 9.87 0 0 1-1.51-5.28c0-5.45 4.44-9.88 9.9-9.88 2.64 0 5.12 1.03 6.98 2.9a9.8 9.8 0 0 1 2.89 6.98c0 5.45-4.44 9.88-9.86 9.88zm5.42-7.4c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.14-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35z";
  var WA_ICON = '<svg class="cw-wa" viewBox="0 0 24 24" fill="currentColor"><path d="' + WA_PATH + '"/></svg>';
  var WA_ICON_PLAIN = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="' + WA_PATH + '"/></svg>';
  var CALL_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>';
  var TEXT_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>';
  var CLOSE_ICON = '<svg class="cw-x" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';

  var wrap = document.createElement("div");
  wrap.className = "cw-fab cw-" + cfg.position;

  var target = cfg.container ? document.querySelector(cfg.container) : null;
  if (target) {
    wrap.classList.add("cw-inline");
  } else {
    wrap.style.bottom = cfg.bottom;
    wrap.style[cfg.position] = cfg.offset;
  }

  wrap.innerHTML =
    '<ul class="cw-list">' +
      '<li class="cw-item"><span class="cw-label">WhatsApp</span>' +
        '<a class="cw-btn cw-wa-btn" target="_blank" rel="noopener" aria-label="WhatsApp par message karein" href="https://wa.me/' + cfg.phone + '?text=' + encodeURIComponent(cfg.waMsg) + '">' + WA_ICON_PLAIN + '</a></li>' +
      '<li class="cw-item"><span class="cw-label">Call</span>' +
        '<a class="cw-btn cw-call-btn" aria-label="Call karein" href="tel:+' + cfg.phone + '">' + CALL_ICON + '</a></li>' +
      '<li class="cw-item"><span class="cw-label">Text</span>' +
        '<a class="cw-btn cw-text-btn" aria-label="Text message bhejein" href="sms:+' + cfg.phone + '?body=' + encodeURIComponent(cfg.smsMsg) + '">' + TEXT_ICON + '</a></li>' +
    '</ul>' +
    '<button type="button" class="cw-main" aria-expanded="false" aria-label="Contact options kholen">' +
      WA_ICON + CLOSE_ICON +
    '</button>';

  (target || document.body).appendChild(wrap);

  var mainBtn = wrap.querySelector(".cw-main");

  function setOpen(open) {
    wrap.classList.toggle("cw-open", open);
    mainBtn.setAttribute("aria-expanded", String(open));
    mainBtn.setAttribute("aria-label", open ? "Contact options band karein" : "Contact options kholen");
  }

  mainBtn.addEventListener("click", function () {
    setOpen(!wrap.classList.contains("cw-open"));
  });

  document.addEventListener("click", function (e) {
    if (!wrap.contains(e.target)) setOpen(false);
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setOpen(false);
  });
})();
