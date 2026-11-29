const WINDOW = { rootMargin: "-20% 0px -60% 0px" };

/** Tells which section of the page is being read, and returns the function that stops the watch. Without browser support it watches nothing. */
export function observeSections(ids: readonly string[], onActive: (id: string) => void): () => void {
  if (typeof IntersectionObserver === "undefined") return () => undefined;
  const observer = new IntersectionObserver((entries) => entries.filter((entry) => entry.isIntersecting).forEach((entry) => onActive(entry.target.id)), WINDOW);
  ids.forEach((id) => { const node = document.getElementById(id); if (node) observer.observe(node); });
  return () => observer.disconnect();
}
