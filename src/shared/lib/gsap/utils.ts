export function calculateCenterPosition(element: HTMLElement): number {
  const viewportWidth = window.innerWidth;
  const centerX = viewportWidth / 2;
  const rect = element.getBoundingClientRect();

  return centerX - rect.left - rect.width / 2;
}

export function setMaskOverflow(
  element: HTMLElement,
  overflow: "visible" | "hidden"
) {
  const mask = element.parentElement;
  if (mask && mask.classList.contains("char-mask")) {
    mask.style.overflow = overflow;
  }
}

export function queryElement<T extends HTMLElement>(
  selector: string
): T | null {
  return document.querySelector<T>(selector);
}

export function queryElements<T extends HTMLElement>(selector: string): T[] {
  return Array.from(document.querySelectorAll<T>(selector));
}
