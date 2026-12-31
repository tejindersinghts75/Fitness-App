(() => {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;
  let target = 0;
  let position = 0;

  function cancel() {
    cancelAnimationFrame(frame);
    frame = 0;
  }

  function animate() {
    position += (target - position) * 0.32;
    if (Math.abs(target - position) < 1) {
      window.scrollTo({ top: target, behavior: "instant" });
      frame = 0;
      return;
    }
    window.scrollTo({ top: position, behavior: "instant" });
    frame = requestAnimationFrame(animate);
  }

  window.addEventListener("wheel", event => {
    if (reducedMotion.matches || event.defaultPrevented || !event.cancelable ||
        event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return;

    for (const node of event.composedPath()) {
      if (!(node instanceof Element) || node === document.documentElement || node === document.body) continue;
      if (node.matches("textarea, select, input, [contenteditable], [data-lenis-prevent]") ||
          (node.scrollHeight > node.clientHeight && /auto|scroll/.test(getComputedStyle(node).overflowY))) return;
    }

    event.preventDefault();
    event.stopPropagation();
    if (!frame) position = target = window.scrollY;
    const scroller = document.scrollingElement;
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? scroller.clientHeight : 1;
    target = Math.max(0, Math.min(scroller.scrollHeight - scroller.clientHeight, target + event.deltaY * unit));
    if (!frame) frame = requestAnimationFrame(animate);
  }, { passive: false, capture: true });

  for (const name of ["pointerdown", "keydown", "touchstart"]) {
    window.addEventListener(name, cancel, { passive: true });
  }
  reducedMotion.addEventListener("change", cancel);
})();
