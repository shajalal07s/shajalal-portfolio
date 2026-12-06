"use client";
import React, { useState } from "react";
import menu_data from "./menu_data";
import Link from "next/link";

interface MobileMenuProps {
  onNavigate?: () => void;
}

export default function MobileMenu({ onNavigate }: MobileMenuProps) {
  const [navTitle, setNavTitle] = useState("");
  //openMobileMenu
  const openMobileMenu = (menu: string) => {
    if (navTitle === menu) {
      setNavTitle("");
    } else {
      setNavTitle(menu);
    }
  };

  return (
    <>
      <div className="mean-bar">
        <nav className="mean-nav">
          <ul>
            {menu_data.map((item, i) => (
              <li
                key={i}
                className={`${item.has_dropdown ? "has-dropdown" : ""} ${
                  navTitle === item.title ? "dropdown-opened" : ""
                }`}
              >
                <Link
                  href={item.link}
                  className="linkstyle"
                  onClick={onNavigate}
                >
                  {item.title}
                </Link>
                {item.has_dropdown && (
                  <>
                    <ul
                      className="sub-menu"
                      style={{ display: navTitle === item.title ? "block" : "none" }}
                    >
                      {item.sub_menus?.map((sub_menu, index) => (
                        <li key={index}>
                          <Link href={sub_menu.link} onClick={onNavigate}>
                            {sub_menu.title}
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <a
                      className={`mean-expand ${
                        navTitle === item.title ? "mean-clicked" : ""
                      }`}
                      onClick={() => openMobileMenu(item.title)}
                      style={{ fontSize: "18px", cursor: "pointer" }}
                    >
                      <i className="ri-add-line"></i>
                    </a>
                  </>
                )}
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="pf-mobile-cta"
            onClick={onNavigate}
          >
            Let&apos;s Talk <i className="ri-arrow-right-up-line"></i>
          </Link>
        </nav>
      </div>
    </>
  );
}
