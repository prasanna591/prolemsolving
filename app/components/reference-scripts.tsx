import Script from "next/script";

const themeScripts = [
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/header-logo/header-logo-view.js",
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/grilla-celdas/grilla-celdas-view.js",
  "/psm-assets/js/home-hero-view.js",
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/patron-puntos/patron-puntos-view.js",
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/home-quote-block/home-quote-block-view.js",
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/card-servicio/card-servicio-view.js",
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/shader-halftone/shader-halftone-view.js",
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/home-servicios/home-servicios-view.js",
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/home-bloque-dark-mode/home-bloque-dark-mode-view.js",
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/home-equipo/home-equipo-view.js",
  "/onlines-assets/wp-content/themes/onlines-web-2026/vendor/js/swiper.min.js",
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/slider-logos/slider-logos-view.js",
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/home-portfolio/home-portfolio-view.js",
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/card-noticia/card-noticia-view.js",
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/ultimas-noticias/ultimas-noticias-view.js",
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/home-contacto/home-contacto-view.js",
  "/onlines-assets/wp-content/themes/onlines-web-2026/vendor/js/lenis.min.js",
];

export function ReferenceScripts() {
  return (
    <>
      {themeScripts.map((src) => (
        <Script key={src} id={src} src={src} strategy="afterInteractive" />
      ))}
      <Script
        id="onlines-theme-scripts-module"
        src="/onlines-assets/wp-content/themes/onlines-web-2026/js/scripts.js"
        strategy="afterInteractive"
        type="module"
      />
    </>
  );
}
