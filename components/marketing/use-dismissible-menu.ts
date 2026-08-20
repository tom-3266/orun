"use client";

import { useEffect, useRef } from "react";

export function useDismissibleMenu() {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const menu = ref.current;
    if (!menu) return;

    function onClick(event: MouseEvent) {
      if ((event.target as HTMLElement).closest("a")) menu!.open = false;
    }
    function onKeydown(event: KeyboardEvent) {
      if (event.key === "Escape") menu!.open = false;
    }

    menu.addEventListener("click", onClick);
    document.addEventListener("keydown", onKeydown);
    return () => {
      menu.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKeydown);
    };
  }, []);

  return ref;
}
