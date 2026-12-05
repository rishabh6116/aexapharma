/* Basic deterrent: blocks right-click and the common DevTools / View-Source shortcuts.
   Production build only (so `npm run dev` still works normally).
   NOTE: this only stops casual visitors; it cannot truly prevent inspection. */
export function enableBasicProtection() {
  if (!import.meta.env.PROD) return;

  const isField = (el) => el && el.closest && el.closest("input, textarea, select, [contenteditable='true']");

  // Right-click menu (still allowed inside form fields so people can paste)
  document.addEventListener("contextmenu", (e) => {
    if (!isField(e.target)) e.preventDefault();
  });

  // F12, Ctrl/Cmd+Shift+I/J/C/K, Ctrl/Cmd+U (view source), Ctrl/Cmd+S (save page)
  document.addEventListener("keydown", (e) => {
    const k = (e.key || "").toLowerCase();
    const mod = e.ctrlKey || e.metaKey;
    const blocked =
      e.key === "F12" ||
      (mod && e.shiftKey && ["i", "j", "c", "k"].includes(k)) ||
      (e.metaKey && e.altKey && ["i", "j", "c", "u"].includes(k)) ||
      (mod && ["u", "s"].includes(k));
    if (blocked) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
}
