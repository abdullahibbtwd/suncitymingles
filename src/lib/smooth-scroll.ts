export function smoothScrollToHash(hash: string) {
  const id = hash.replace(/^#/, "");

  if (!id) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export function smoothScrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}
