"use client";

import { createElement, useEffect } from "react";

export default function ServiceM8Feedback() {
  useEffect(() => {
    const script = document.createElement("script");
    script.id = "servicem8-wjs";
    script.src = "https://platform.servicem8.com/widgets/customer-feedback/c0ec855b-bddf-4571-9832-41463fd069cb/widget.js";
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  return createElement(
    "section",
    { className: "home-section", "aria-labelledby": "servicem8-feedback-heading" },
    createElement(
      "div",
      { className: "section-heading" },
      createElement("p", { className: "eyebrow" }, "Customer feedback"),
      createElement("h2", { id: "servicem8-feedback-heading" }, "Feedback from our customers")
      ),
    createElement(
      "div",
      { className: "servicem8-feedback" },
      "Feedback by ",
      createElement("a", { target: "_top", href: "https://servicem8.com/" }, "ServiceM8")
      )
    );
}
