(() => {
  "use strict";

  const toast = document.getElementById("toast");
  const copyBtn = document.getElementById("btn-discord-copy");
  const card = document.querySelector(".card");
  let toastTimer, btnTimer;

  function showToast(message, isError = false) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.toggle("is-error", isError);
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2200);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    // Fallback for non-secure contexts / older browsers
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;top:-100px;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    if (!ok) throw new Error("copy failed");
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const value = copyBtn.dataset.clipboard;
      try {
        await copyText(value);
        copyBtn.classList.add("is-copied");
        showToast(`Discord скопирован: ${value}`);
        clearTimeout(btnTimer);
        btnTimer = setTimeout(() => copyBtn.classList.remove("is-copied"), 1800);
      } catch {
        showToast(`Не удалось скопировать. Ник: ${value}`, true);
      }
    });
  }

  // Light that follows the pointer (skipped on touch and for reduced motion)
  const canHover = window.matchMedia("(hover: hover)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (card && canHover && !reduce) {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--mx", "50%");
      card.style.setProperty("--my", "0%");
    });
  }
})();
