"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { siteNavigation } from "@/config/site-navigation";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [expandedMenu, setExpandedMenu] = useState<string | null>(null);
  const pathname = usePathname();
  const closeMenu = () => { setOpen(false); setExpandedMenu(null); };

  // Fecha menus que ficaram abertos por foco quando a rota muda.
  useEffect(() => {
    setOpen(false);
    setExpandedMenu(null);
    const activeElement = document.activeElement;
    if (activeElement instanceof HTMLElement && activeElement.closest(".site-nav")) {
      activeElement.blur();
    }
  }, [pathname]);

  const isCurrent = (href: string) => pathname === href || pathname.startsWith(`${href}/`);
  const isGroupCurrent = (menu: (typeof siteNavigation)[number]) =>
    Boolean(menu.href && isCurrent(menu.href)) || menu.items.some((item) => isCurrent(item.href));

  return (
    <header className="site-header">
      <div className="container brand-row">
        <Link className="brand" href="/" aria-label="IPEM-PE - página inicial" onClick={closeMenu}>
          <img className="brand-mark" src="/images/logo-ipem-azul.png" alt="" />
          <span><strong>Instituto de Pesos e Medidas</strong><small>de Pernambuco</small></span>
        </Link>
        <button className="menu-toggle" type="button" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}><span aria-hidden="true">{open ? "X" : "☰"}</span></button>
      </div>
      <nav id="site-navigation" className={`site-nav ${open ? "is-open" : ""}`} aria-label="Navegação principal">
        <div className="container nav-inner">
          <Link className="nav-home" href="/" aria-label="Início" onClick={closeMenu}>⌂</Link>
          {siteNavigation.map((menu) => (
            <div className={`nav-item${isGroupCurrent(menu) ? " is-current" : ""}${expandedMenu === menu.label ? " is-expanded" : ""}`} key={menu.label}>
              {menu.href ? <Link className="nav-category-link" href={menu.href} aria-current={pathname === menu.href ? "page" : undefined} onClick={closeMenu}>{menu.label}</Link> : <span className="nav-category-label" tabIndex={0}>{menu.label}</span>}
              <button className="nav-category-toggle" type="button" aria-expanded={expandedMenu === menu.label} onClick={() => setExpandedMenu(expandedMenu === menu.label ? null : menu.label)}>{menu.label}<span aria-hidden="true">⌄</span></button>
              <div className="submenu">
                {menu.items.map((item) => <Link key={`${item.label}:${item.href}`} href={item.href} aria-current={pathname === item.href ? "page" : undefined} className={pathname === item.href ? "is-current-page" : undefined} onClick={closeMenu}>{item.label}</Link>)}
              </div>
            </div>
          ))}
        </div>
      </nav>
    </header>
  );
}
