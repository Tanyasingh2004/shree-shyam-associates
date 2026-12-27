/**
 * Attaches light-dismiss fallback for browsers without native `<dialog closedby="any">` support
 * (e.g., Safari), testing pointerdown & pointerup outside the dialog's bounding box.
 */
export function attachDialogLightDismissFallback(dialogEl) {
  if (!dialogEl || 'closedBy' in HTMLDialogElement.prototype) {
    return () => {};
  }

  const isOutside = (e) => {
    const r = dialogEl.getBoundingClientRect();
    return (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    );
  };

  let pressedOutside = false;

  const onPointerDown = (e) => {
    pressedOutside = isOutside(e);
  };

  const onPointerUp = (e) => {
    if (pressedOutside && isOutside(e)) {
      dialogEl.close();
    }
    pressedOutside = false;
  };

  dialogEl.addEventListener('pointerdown', onPointerDown);
  dialogEl.addEventListener('pointerup', onPointerUp);

  return () => {
    dialogEl.removeEventListener('pointerdown', onPointerDown);
    dialogEl.removeEventListener('pointerup', onPointerUp);
  };
}
