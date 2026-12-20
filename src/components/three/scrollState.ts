/**
 * Shared mutable scroll & pointer state read directly inside R3F `useFrame`
 * so the 3D camera and orbital scene update at 60fps with ZERO React re-renders.
 */
export const sceneState = {
  /** Normalized scroll progress [0..1] across the entire document */
  scrollProgress: 0,
  /** Smoothed scroll progress lerped inside useFrame */
  smoothScroll: 0,
  /** Normalized pointer X [-1..1] */
  pointerX: 0,
  /** Normalized pointer Y [-1..1] */
  pointerY: 0,
  /** Active project index focused inside the 3D orbital gallery */
  activeProjectIndex: 0,
  /** Whether the user is interacting with the orbital skills sphere */
  skillsHighlightIndex: -1,
};

export function attachSceneListeners() {
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    sceneState.scrollProgress =
      max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
  };

  const onPointerMove = (e: PointerEvent) => {
    sceneState.pointerX = (e.clientX / window.innerWidth) * 2 - 1;
    sceneState.pointerY = -(e.clientY / window.innerHeight) * 2 + 1;
  };

  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  window.addEventListener('pointermove', onPointerMove, { passive: true });

  return () => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
    window.removeEventListener('pointermove', onPointerMove);
  };
}
