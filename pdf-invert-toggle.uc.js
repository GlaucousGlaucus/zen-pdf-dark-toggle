// PDF Dark Mode Toggle — Sine mod script.
// Sine loads .uc.js scripts once per browser window, so widget creation and
// the pref observer are guarded to happen only once per session.

(function () {
  const PREF = "user.pdf.invert";
  const ID = "pdf-invert-toggle-button";

  // CustomizableUI moved from resource:///modules/ to moz-src:/// in newer
  // Gecko. Prefer the window global, then try both module paths.
  const CustomizableUI =
    globalThis.CustomizableUI ??
    (() => {
      for (const url of [
        "moz-src:///browser/components/customizableui/CustomizableUI.sys.mjs",
        "resource:///modules/CustomizableUI.sys.mjs",
      ]) {
        try {
          return ChromeUtils.importESModule(url).CustomizableUI;
        } catch {}
      }
      throw new Error("PDF Dark Mode Toggle: could not load CustomizableUI");
    })();

  // Widget already registered by an earlier window: nothing to do,
  // CustomizableUI builds the button in this window automatically.
  if (CustomizableUI.getWidget(ID)?.provider === CustomizableUI.PROVIDER_API) {
    return;
  }

  const ICON =
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="context-fill">
         <path d="M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1zm0 1.5v11a5.5 5.5 0 0 1 0-11z"/>
       </svg>`
    );

  const isOn = () => Services.prefs.getBoolPref(PREF, false);

  function paint(node) {
    const on = isOn();
    node.toggleAttribute("checked", on);
    node.setAttribute(
      "tooltiptext",
      on ? "PDF dark mode: ON (click to disable)" : "PDF dark mode: OFF (click to enable)"
    );
  }

  function paintAll() {
    for (const inst of CustomizableUI.getWidget(ID)?.instances ?? []) {
      if (inst.node) paint(inst.node);
    }
  }

  CustomizableUI.createWidget({
    id: ID,
    type: "button",
    defaultArea: CustomizableUI.AREA_NAVBAR,
    label: "PDF Dark Mode",
    tooltiptext: "Toggle PDF dark mode",
    onCreated(node) {
      node.style.listStyleImage = `url("${ICON}")`;
      paint(node);
    },
    onCommand() {
      Services.prefs.setBoolPref(PREF, !isOn());
    },
  });

  Services.prefs.addObserver(PREF, paintAll);
})();
