export const animationCreate = () => {
  if (typeof window !== "undefined") {
    import("wowjs").then((module) => {
      const WOW = module.default;
      new WOW.WOW({ live: false }).init();

      // WOW only evaluates visibility after a scroll event. Trigger one on load
      // so above-the-fold elements animate immediately instead of staying hidden.
      window.setTimeout(() => {
        window.dispatchEvent(new Event("scroll"));
      }, 150);
    });
  }
};
