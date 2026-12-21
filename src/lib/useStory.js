import { useEffect, useRef } from 'react';

// Starts the particle film (src/lib/story.js) once the page has painted; returns the refs it needs.
export function useStory() {
  const refs = {
    root: useRef(null),
    canvas: useRef(null),
    story: useRef(null),
    area: useRef(null),
    solid: useRef(null),
    index: useRef(null),
    lenis: useRef(null),
  };

  useEffect(() => {
    let ff = null;
    let stopCount = null;
    let cancelled = false;
    // three.js is large, so the film loads after the page has painted.
    import('./story').then(({ initStory, initCountUp }) => {
      if (cancelled) return;
      try {
        ff = initStory({
          canvas: refs.canvas.current,
          root: refs.story.current,
          area: refs.area.current,
          solid: refs.solid.current,
          index: refs.index.current,
        });
        refs.lenis.current = ff.lenis;
      } catch {
        // No WebGL: show the heading as text; the copy still reads top to bottom.
        refs.root.current.classList.add('flat');
      }
      stopCount = initCountUp(refs.root.current);
    });
    return () => {
      cancelled = true;
      if (stopCount) stopCount();
      if (ff) ff.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return refs;
}
