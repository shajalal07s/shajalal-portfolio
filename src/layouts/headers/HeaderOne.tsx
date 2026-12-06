"use client";
import Image from "next/image";
import Link from "next/link";
import UseSticky from "@/hooks/UseSticky";
import NavMenu from "./NavMenu";
import { useState } from "react";
import Sidebar from "@/components/common/Sidebar";

export default function HeaderOne() {
  const { sticky } = UseSticky();
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className={`main-header ${sticky ? "fixed-header" : ""}`}>
        <div className="header-upper">
          <div className="container">
            <div className="header-inner">
              <div className="row align-items-center">
                <div className="col-xl-3 col-lg-3 col-md-6 col-6 col-sm-4">
                  <div className="logo-area">
                    <Link href="/" className="pf-logo" aria-label="Shajalal — home">
                      <Image
                        src="/assets/images/My logo.png"
                        width={2103}
                        height={748}
                        alt=""
                        className="pf-logo-image"
                        priority
                      />
                    </Link>
                  </div>
                </div>
                <div className="col-xl-9 col-lg-9 col-md-6 col-6 col-sm-8">
                  <div className="main-menu d-none d-lg-flex align-items-center justify-content-end">
                    <nav id="mobile-menu" aria-label="Main navigation">
                      <NavMenu />
                    </nav>
                    <Link href="/contact" className="pf-header-cta">
                      Let&apos;s Talk <i className="ri-arrow-right-up-line"></i>
                    </Link>
                  </div>
                  <div className="side-menu-icon d-lg-none text-end">
                    <button
                      type="button"
                      onClick={() => setOpen(!open)}
                      className="info-toggle-btn f-right sidebar-toggle-btn pf-menu-toggle"
                      aria-label="Open navigation"
                      aria-expanded={open}
                    >
                      <i className="ri-menu-line"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <Sidebar open={open} setOpen={setOpen} />
    </>
  );
}
