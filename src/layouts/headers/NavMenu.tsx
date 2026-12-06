"use client";

import React from "react";
import menu_data from "./menu_data";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavMenu() {
  const pathname = usePathname();

  return (
    <div className="pf-nav">
      <ul>
        {menu_data.map((item, i) => {
          const isActive = !item.link.includes("#") && item.link === pathname;

          return (
            <li key={i} className={`${item.has_dropdown ? "has-dropdown" : ""}`}>
              <Link href={item.link} className={isActive ? "active" : ""}>
                {item.title}
              </Link>
              {item.has_dropdown && (
                <ul className="sub-menu">
                  {item.sub_menus?.map((sub_menu, index) => (
                    <li key={index}>
                      <Link href={sub_menu.link}>{sub_menu.title}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
