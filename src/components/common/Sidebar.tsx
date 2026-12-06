import MobileMenu from "@/layouts/headers/MobileMenu";
import React, { useEffect } from "react";

export default function Sidebar({ open, setOpen }: any) {
  useEffect(() => {
    const closeSidebar = () => setOpen(false);
    window.addEventListener("pf:anchor-navigate", closeSidebar);
    return () => window.removeEventListener("pf:anchor-navigate", closeSidebar);
  }, [setOpen]);

  return (
    <>
      <div className={`sidebar__area ${open ? "sidebar-opened" : ""}`}>
        <div className="sidebar__wrapper">
          <div className="sidebar__close">
            <button
              className="sidebar__close-btn"
              id="sidebar__close-btn"
              onClick={() => setOpen(false)}
              aria-label="Close navigation"
            >
              <i className="ri-close-line"></i>
            </button>
          </div>
          <div className="sidebar__content mt-50 mb-20">
            <div className="pf-mobile-brand">SHAJALAL<span>.</span></div>
            <div className="mobile-menu fix mean-container">
              <MobileMenu onNavigate={() => setOpen(false)} />
            </div>
          </div>
        </div>
      </div>
      <div
        className={`body-overlay ${open ? "opened" : ""}`}
        onClick={() => setOpen(false)}
      ></div>
    </>
  );
}
