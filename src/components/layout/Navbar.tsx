import { motion, useReducedMotion } from "motion/react";
import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { materials, materialPath } from "../../content/materials";
import Anchor from "../ui/Anchor";

export default function Navbar() {
  const reduceMotion = useReducedMotion();
  const { pathname } = useLocation();
  const [openMode, setOpenMode] = useState<"hover" | "open" | null>(null);
  const isMaterialsOpen = openMode !== null;
  const materialsId = useId();
  const disclosureRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMaterialsOpen) return;

    function closeOutside(event: PointerEvent) {
      if (event.target instanceof Node && !disclosureRef.current?.contains(event.target)) {
        setOpenMode(null);
      }
    }

    function closeOnEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      event.preventDefault();
      setOpenMode(null);
      if (disclosureRef.current?.contains(document.activeElement)) triggerRef.current?.focus();
    }

    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [isMaterialsOpen]);

  return (
    <motion.nav
      initial={reduceMotion ? false : { y: -100 }}
      animate={{ y: 0 }}
      transition={reduceMotion ? { duration: 0 } : { duration: 1, delay: 0.5 }}
      className="sticky top-0 z-50 bg-[#f9f9f9]/90 backdrop-blur-xs border-b border-gray-200"
    >
      <div className="mx-auto px-6 md:px-16 lg:px-48">
        <div className="flex items-center justify-between h-16">
          <div className="shrink-0">
            <h4 className="font-serif">
              {pathname === "/" ? <a href="#">MathinSite</a> : <Link to="/">MathinSite</Link>}
            </h4>
          </div>
          <div className="relative flex items-center gap-4">
            <div
              ref={disclosureRef}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") setOpenMode((mode) => mode ?? "hover");
              }}
              onPointerLeave={(event) => {
                const focusedLink = event.currentTarget.contains(document.activeElement)
                  && document.activeElement !== triggerRef.current;
                if (event.pointerType === "mouse" && !focusedLink) {
                  setOpenMode((mode) => (mode === "hover" ? null : mode));
                }
              }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) setOpenMode(null);
              }}
            >
              <button
                ref={triggerRef}
                type="button"
                aria-expanded={isMaterialsOpen}
                aria-controls={materialsId}
                onClick={() => setOpenMode((mode) => (mode === "open" ? null : "open"))}
                className="flex min-h-11 cursor-pointer items-center gap-1 rounded text-sm font-medium text-gray-700 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2"
              >
                Materi
                <ChevronDown
                  aria-hidden="true"
                  className={`size-3.5 motion-safe:transition-transform ${isMaterialsOpen ? "rotate-180" : ""}`}
                />
              </button>
              <ul
                id={materialsId}
                hidden={!isMaterialsOpen}
                className="absolute right-0 top-full w-72 max-w-[calc(100vw-3rem)] rounded-xl border border-gray-200 bg-white p-1.5 shadow-sm"
              >
                {materials.map(({ slug, title }) => (
                  <li key={slug}>
                    <NavLink
                      to={materialPath(slug)}
                      onClick={() => setOpenMode(null)}
                      className="flex min-h-11 items-center rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-black focus-visible:outline-2 focus-visible:-outline-offset-2 aria-[current=page]:bg-gray-100 aria-[current=page]:font-semibold aria-[current=page]:text-black"
                    >
                      {title}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
            <Anchor href="#tentang">Tentang</Anchor>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
