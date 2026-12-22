import { useState, useEffect } from "react";
import { trackEvent } from "@/lib/analytics";
import { m, AnimatePresence } from "framer-motion";
import { useRouterState } from "@tanstack/react-router";
import { ArrowRight, ChevronDown, Instagram, Linkedin, Menu, Phone, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { TransitionLink } from "@/components/transition/transition-link";
import { Isotipo } from "@/components/brand/isotipo";
import { linkProps, productPages, servicePages, type ServicePageLink } from "@/data/service-pages";

type NavEntry = {
  title: string;
  /** Página propia; sin ella (Productos), el nombre solo abre el desplegable */
  href?: string;
  /** Prefijo de las direcciones que marcan la entrada como activa */
  section?: string;
  children?: ServicePageLink[];
  /** En escritorio se muestra como botón: «borde» (secundario) o «relleno» (la acción principal) */
  boton?: "borde" | "relleno";
};

const navigation: NavEntry[] = [
  { title: "Home", href: "/" },
  { title: "Servicios", href: "/servicios", section: "/servicios", children: servicePages },
  { title: "Productos", section: "/productos", children: productPages },
  { title: "Proyectos", href: "/proyectos" },
  { title: "Mazzmkt", href: "/sobre-mazzmkt" },
  { title: "FAQs", href: "/faqs" },
  { title: "Analiza tu web", href: "/auditor", boton: "borde" },
  { title: "Contacto", href: "/contacto", boton: "relleno" },
];

const isActiveEntry = (item: NavEntry, pathname: string) =>
  item.section ? pathname.startsWith(item.section) : pathname === item.href;

const desktopLink = "text-sm font-bold transition-colors tracking-wide uppercase";
const desktopButton =
  "inline-flex items-center rounded-[40px] border px-5 py-2.5 text-[12px] lg:text-[13px] font-semibold uppercase tracking-[0.09em] transition-colors";
const desktopButtonStyle = {
  borde: "border-light/30 text-light hover:border-light",
  relleno: "border-light bg-light text-dark hover:bg-light/90",
} as const;

const socials = [
  { href: "https://instagram.com/mazzmkt", icon: Instagram, label: "Instagram" },
  { href: "https://linkedin.com/company/mazzmkt", icon: Linkedin, label: "LinkedIn" },
  { href: "https://wa.me/34672340061", icon: Phone, label: "WhatsApp" },
];

// Etiqueta discreta para un producto anunciado que aún no tiene página
function SoonTag() {
  return (
    <span
      className="rounded-full border border-light/30 px-2 py-0.5 font-mono text-[10px] font-medium uppercase leading-none text-light/60"
      style={{ letterSpacing: "0.1em" }}
    >
      Próximamente
    </span>
  );
}

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  // Panel de escritorio abierto (Servicios o Productos)
  const [desktopMenu, setDesktopMenu] = useState<string | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Al cambiar de página se cierra todo: menú móvil, sus acordeones y el panel de escritorio
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setOpenSubmenu(null);
    setDesktopMenu(null);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 bg-dark",
        )}
        onMouseLeave={() => setDesktopMenu(null)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setDesktopMenu(null);
        }}
      >
        <nav className="container mx-auto px-5 md:px-6">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <TransitionLink to="/" className="flex items-center">
              <Isotipo className="h-[26px] w-[28px] md:h-[28px] md:w-[31px] text-light" />
            </TransitionLink>

            {/* Desktop Navigation: desde 1024 px; por debajo, con los dos botones no cabe y se usa el menú móvil */}
            <div className="hidden lg:flex items-center gap-10">
              {navigation.map((item) => {
                const isActive = isActiveEntry(item, pathname);
                const isOpen = desktopMenu === item.title;
                const label = (
                  <>
                    {item.title}
                    {(isActive || isOpen) && <span className="block h-[1px] bg-[#ffffff] mt-1" />}
                  </>
                );
                const linkClass = cn(desktopLink, "cursor-pointer", isActive || isOpen ? "text-[#ffffff]" : "text-light hover:opacity-80");

                if (!item.children && item.boton) {
                  return (
                    <TransitionLink
                      key={item.title}
                      to={item.href}
                      className={cn(desktopButton, desktopButtonStyle[item.boton], isActive && item.boton === "borde" && "border-light")}
                      style={{ fontFamily: "var(--font-mono)" }}
                      onMouseEnter={() => setDesktopMenu(null)}
                      onFocus={() => setDesktopMenu(null)}
                      onClick={() => trackEvent("cta_click", { location: "header", label: item.href === "/auditor" ? "auditor" : "contactar" })}
                    >
                      {item.title}
                    </TransitionLink>
                  );
                }

                if (!item.children) {
                  return (
                    <TransitionLink
                      key={item.title}
                      to={item.href}
                      className={linkClass}
                      style={{ fontFamily: "var(--font-mono)" }}
                      onMouseEnter={() => setDesktopMenu(null)}
                      onFocus={() => setDesktopMenu(null)}
                    >
                      {label}
                    </TransitionLink>
                  );
                }

                // Con panel: se abre al pasar el ratón, al llegar con el teclado o al hacer clic en Productos
                const triggerProps = {
                  className: linkClass,
                  style: { fontFamily: "var(--font-mono)" },
                  "aria-expanded": isOpen,
                  "aria-controls": "menu-panel",
                  onMouseEnter: () => setDesktopMenu(item.title),
                  onFocus: () => setDesktopMenu(item.title),
                };
                return (
                  <div key={item.title} className="relative" onMouseLeave={() => setDesktopMenu(null)}>
                    {item.href ? (
                      <TransitionLink to={item.href} {...triggerProps} onClick={() => setDesktopMenu(null)}>
                        {label}
                      </TransitionLink>
                    ) : (
                      <button type="button" {...triggerProps} onClick={() => setDesktopMenu(isOpen ? null : item.title)}>
                        {label}
                      </button>
                    )}

                    {/* Desplegable hacia abajo: filas separadas por líneas, como las listas de la web.
                        pt-6 hace de puente para que no se cierre al bajar el ratón */}
                    <AnimatePresence>
                      {isOpen && (
                        <m.div
                          id="menu-panel"
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -6 }}
                          transition={{ duration: 0.2, ease: "easeOut" }}
                          className="absolute -left-5 top-full pt-6"
                        >
                          <ul className="w-[340px] rounded-sm border border-light/13 bg-dark p-2">
                            {item.children.map((child) => {
                              const isCurrent = child.ready && pathname === child.href;
                              // Producto sin página todavía: misma fila, sin enlace y con «Próximamente»
                              if (child.soon) {
                                return (
                                  <li key={child.href} className="border-t border-light/13 first:border-t-0">
                                    <div className="flex items-center gap-4 rounded-sm px-4 py-4 cursor-default">
                                      <span className="flex-1">
                                        <span className="flex items-center gap-2 font-heading text-[18px] font-bold leading-[1.15] tracking-[-0.025em] text-light">
                                          {child.title}
                                          <SoonTag />
                                        </span>
                                        <span className="mt-1 block text-[13px] leading-[1.45] text-light/60">{child.summary}</span>
                                      </span>
                                    </div>
                                  </li>
                                );
                              }
                              return (
                                <li key={child.href} className="border-t border-light/13 first:border-t-0">
                                  <TransitionLink
                                    {...linkProps(child)}
                                    onClick={() => setDesktopMenu(null)}
                                    aria-current={isCurrent ? "page" : undefined}
                                    className="group flex items-center gap-4 rounded-sm px-4 py-4 transition-colors duration-300 hover:bg-light"
                                  >
                                    <span className="flex-1">
                                      <span className="flex items-center gap-2 font-heading text-[18px] font-bold leading-[1.15] tracking-[-0.025em] text-light group-hover:text-dark transition-colors">
                                        {child.title}
                                        {isCurrent && <span className="h-1.5 w-1.5 rounded-full bg-light group-hover:bg-dark" aria-hidden />}
                                      </span>
                                      <span className="mt-1 block text-[13px] leading-[1.45] text-light/60 group-hover:text-dark/70 transition-colors">
                                        {child.summary}
                                      </span>
                                    </span>
                                    <ArrowRight
                                      className="h-4 w-4 shrink-0 -translate-x-1 text-dark opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
                                      strokeWidth={1.5}
                                    />
                                  </TransitionLink>
                                </li>
                              );
                            })}
                          </ul>
                        </m.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden min-h-[44px] min-w-[44px] flex items-center justify-center text-[#ffffff]"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Abrir menú"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </nav>

      </header>

      {/* Mobile Fullscreen Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <m.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="lg:hidden fixed inset-0 z-[999] bg-dark flex flex-col pb-8 overflow-y-auto"
          >
            {/* Header: logo + close button */}
            <div className="flex items-center justify-between mb-6 h-20 px-5">
              <TransitionLink
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex items-center"
              >
                <Isotipo className="h-[26px] w-[28px] text-light" />
              </TransitionLink>
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                aria-label="Cerrar menú"
                className="w-9 h-9 rounded-full border border-[rgba(255,255,255,0.15)] flex items-center justify-center text-white"
              >
                <X size={16} />
              </button>
            </div>

            {/* Enlaces: número en mono y nombre grande, como el índice de la web */}
            <nav className="flex flex-col flex-1 justify-center px-5">
              {navigation.map((item, i) => {
                const isActive = item.section ? pathname.startsWith(item.section) : pathname === item.href;
                const rowClass = cn(
                  "flex items-baseline gap-4 py-3.5 transition-colors",
                  isActive ? "text-light" : "text-light/60 hover:text-light"
                );
                const content = (
                  <>
                    <span className="font-mono text-[11px] tracking-[0.13em] text-light">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="font-heading text-[20px] font-bold leading-[1.1] tracking-[-0.025em] normal-case">
                      {item.title}
                    </span>
                  </>
                );

                if (!item.children) {
                  return (
                    <TransitionLink
                      key={item.title}
                      to={item.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      aria-current={isActive ? "page" : undefined}
                      className={cn(rowClass, "border-b border-light/13 first:border-t")}
                    >
                      {content}
                    </TransitionLink>
                  );
                }

                // Con desplegable: el nombre lleva a su página (si la tiene) y el círculo abre la lista
                const isOpen = openSubmenu === item.title;
                const toggle = () => setOpenSubmenu(isOpen ? null : item.title);
                return (
                  <div key={item.title} className="border-b border-light/13 first:border-t">
                    <div className="flex items-center justify-between gap-4">
                      {item.href ? (
                        <TransitionLink
                          to={item.href}
                          onClick={() => setIsMobileMenuOpen(false)}
                          aria-current={pathname === item.href ? "page" : undefined}
                          className={cn(rowClass, "flex-1")}
                        >
                          {content}
                        </TransitionLink>
                      ) : (
                        <button type="button" onClick={toggle} className={cn(rowClass, "flex-1 text-left")}>
                          {content}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={toggle}
                        aria-expanded={isOpen}
                        aria-label={`${isOpen ? "Cerrar" : "Ver"} ${item.title.toLowerCase()}`}
                        className="flex h-9 w-9 shrink-0 items-center justify-center text-light"
                      >
                        <ChevronDown className={cn("h-5 w-5 transition-transform duration-300", isOpen && "rotate-180")} strokeWidth={1.5} />
                      </button>
                    </div>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <m.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3, ease: "easeInOut" }}
                          className="overflow-hidden"
                        >
                          {item.children.map((child) => {
                            const isCurrent = child.ready && pathname === child.href;
                            if (child.soon) {
                              return (
                                <li key={child.href}>
                                  <span
                                    className="flex items-center gap-2 py-2.5 pl-[34px] font-mono text-[13px] font-medium uppercase text-light/60 last:mb-3"
                                    style={{ letterSpacing: "0.08em" }}
                                  >
                                    {child.title}
                                    <SoonTag />
                                  </span>
                                </li>
                              );
                            }
                            return (
                              <li key={child.href}>
                                <TransitionLink
                                  {...linkProps(child)}
                                  onClick={() => setIsMobileMenuOpen(false)}
                                  aria-current={isCurrent ? "page" : undefined}
                                  className={cn(
                                    "block py-2.5 pl-[34px] font-mono text-[13px] font-medium uppercase transition-colors last:mb-3",
                                    isCurrent ? "text-light" : "text-light/60 hover:text-light"
                                  )}
                                  style={{ letterSpacing: "0.08em" }}
                                >
                                  {child.title}
                                </TransitionLink>
                              </li>
                            );
                          })}
                        </m.ul>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </nav>

            {/* Pie del menú: botón y redes */}
            <div className="pt-6 mt-6 px-5">
              <TransitionLink
                to="/contacto"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  trackEvent("cta_click", { location: "header_mobile", label: "hablemos_de_tu_proyecto" });
                }}
                className="flex w-full items-center justify-center gap-3 rounded-[40px] border border-light/30 px-4 md:px-8 py-[15px] text-[13px] font-semibold uppercase text-light transition-colors hover:border-light font-mono mb-5"
                style={{ letterSpacing: "0.09em" }}
              >
                HABLEMOS DE TU PROYECTO
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </TransitionLink>
              <div className="flex justify-center gap-2">
                {socials.map(({ href, icon: SocialIcon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-sm border border-light/13 text-[#a1a1a1] transition-colors hover:border-light hover:text-light"
                    data-ubicacion="cabecera"
                  >
                    <SocialIcon size={16} />
                  </a>
                ))}
              </div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  );
}
