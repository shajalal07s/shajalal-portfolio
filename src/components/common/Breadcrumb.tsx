import React from "react";

interface BreadcrumbProps {
  title: string;
  description?: string;
  style_2?: boolean;
  style_3?: boolean;
  style_4?: boolean;
}

export default function Breadcrumb({
  title,
  description,
  style_2,
  style_3,
  style_4,
}: BreadcrumbProps) {
  return (
    <>
      <section className="single-page-hero-area">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-12">
              <h1>{title}</h1>
              {description && <p>{description}</p>}
              {!description && style_2 && (
                <p>
                  A collection of live website projects, from WordPress builds to
                  modern full-stack work.
                </p>
              )}
              {!description && style_3 && (
                <p>
                  Fill out the form below to start a conversation about your project
                  or next opportunity.
                </p>
              )}
              {!description && style_4 && (
                <p>Stories, Advice, and Inspiration for the Curious Mind</p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
