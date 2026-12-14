"use client";

import { createContext, useContext, useRef, useState } from "react";
import type { ReactNode, RefObject } from "react";

type MenuState = {
  id: string;
  open: boolean;
  setOpen: (open: boolean) => void;
  toggleRef: RefObject<HTMLButtonElement | null>;
};

const MenuContext = createContext<MenuState | null>(null);

function useHomeMenu() {
  const menu = useContext(MenuContext);
  if (!menu) throw new Error("Navigation controls must be inside HomeMenu.");
  return menu;
}

export function HomeMenu({ id, className, children }: { id: string; className: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  return (
    <MenuContext.Provider value={{ id, open, setOpen, toggleRef }}>
      <header className={className} onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}>
        {children}
      </header>
    </MenuContext.Provider>
  );
}

export function HomeMenuToggle({ className }: { className: string }) {
  const { id, open, setOpen, toggleRef } = useHomeMenu();

  return (
    <button
      ref={toggleRef}
      type="button"
      aria-label={open ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={open}
      aria-controls={id}
      className={className}
      onClick={() => setOpen(!open)}
    >
      <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
        {open ? "close" : "menu"}
      </span>
    </button>
  );
}

type DrawerProps = { "aria-label": string; className: string; children: ReactNode };

export function HomeMenuDrawer({ "aria-label": label, className, children }: DrawerProps) {
  const { id, open, setOpen, toggleRef } = useHomeMenu();
  const layout = className.includes("grid-cols") ? "grid" : "flex";

  return (
    <nav
      id={id}
      aria-label={label}
      className={`${className} ${open ? layout : "hidden"}`}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a")) {
          setOpen(false);
          toggleRef.current?.focus({ preventScroll: true });
        }
      }}
    >
      {children}
    </nav>
  );
}
