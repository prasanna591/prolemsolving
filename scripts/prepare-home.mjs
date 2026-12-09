import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectDir = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const rootDir = projectDir;
const mirrorFile = path.join(projectDir, "scripts/data/psm-home-source.json");
const referenceDir = path.join(projectDir, "app/reference");
const assetDir = path.join(projectDir, "public/psm-assets");

const mirror = JSON.parse(fs.readFileSync(mirrorFile, "utf8"));

function replaceAll(html, from, to, label) {
  if (!html.includes(from)) {
    throw new Error(`Reference markup changed: missing ${label}`);
  }
  return html.split(from).join(to);
}

function replaceElement(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`Reference markup changed: missing ${label}`);
  }
  return html.replace(pattern, replacement);
}

function escapeHtml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function wordSpans(words) {
  return words.map((word) => `<span class="js-quote-word">${word}</span>`).join(" ");
}

const halftoneTargets = {
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/home-servicios/home-servicios-images/fondo-1.webp": "/psm-assets/service-1.webp",
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/home-servicios/home-servicios-images/fondo-2.webp": "/psm-assets/service-2.webp",
  "/onlines-assets/wp-content/themes/onlines-web-2026/blocks/home-servicios/home-servicios-images/fondo-3.webp": "/psm-assets/service-3.webp",
  "/onlines-assets/wp-content/uploads/2026/08/ambar-ultramar-1024x576.webp": "/psm-assets/insight-1.webp",
  "/onlines-assets/wp-content/uploads/2026/08/ambar-ultramar-300x169.webp": "/psm-assets/insight-1.webp",
  "/onlines-assets/wp-content/uploads/2026/07/posse-web-onlines-1024x576.webp": "/psm-assets/insight-2.webp",
  "/onlines-assets/wp-content/uploads/2026/07/posse-web-onlines-300x169.webp": "/psm-assets/insight-2.webp",
  "/onlines-assets/wp-content/uploads/2024/05/diseno-centrado-usuario-1024x576.webp": "/psm-assets/insight-3.webp",
  "/onlines-assets/wp-content/uploads/2024/05/diseno-centrado-usuario-300x169.webp": "/psm-assets/insight-3.webp",
};

let body = mirror.bodyHtml;

body = body.replace(/<!-- Google Tag Manager \(noscript\) -->[\s\S]*?<!-- End Google Tag Manager \(noscript\) -->/, "");
body = body.replace(/\sdata-od-[a-z-]+="[^"]*"/g, "");

body = body.replace(/data-halftone-config="([^"]*)"/g, (whole, encoded) => {
  const decoded = encoded
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
  const config = JSON.parse(decoded);
  config.imageUrl = halftoneTargets[config.imageUrl] ?? config.imageUrl;
  return `data-halftone-config="${escapeHtml(JSON.stringify(config))}"`;
});

for (const [from, to] of Object.entries(halftoneTargets)) {
  body = replaceAll(body, from, to, `image ${from}`);
}

body = replaceAll(body, 'href="https://wa.me/543416862312"', 'href="https://wa.me/919360207861?text=Hi%20PSM%2C%20I%27d%20like%20to%20discuss%20a%20problem%20we%27re%20trying%20to%20solve.%20Could%20we%20chat%3F"', "WhatsApp link");
body = replaceAll(body, 'href="/servicios/"', 'href="/services/"', "services links");
body = replaceAll(body, 'href="/trabaja-en-onlines/"', 'href="/about/"', "team link");
body = replaceAll(body, 'href="https://calendar.app.google/pJS9EPnb8cBTZ4rB9"', 'href="/contact/"', "calendar link");
body = replaceAll(body, 'href="https://www.behance.net/onlines"', 'href="/services/"', "portfolio links");
body = replaceAll(body, 'href="/inteligencia-artificial-ciberseguridad-sitios-web/"', 'href="/services/"', "news link 1");
body = replaceAll(body, 'href="/publicar-en-tu-sitio-web-y-distribuir-en-otros-lugares/"', 'href="/services/"', "news link 2");
body = replaceAll(body, 'href="/diseno-web-centrado-en-el-usuario-y-sus-principios-clave/"', 'href="/services/"', "news link 3");
body = replaceAll(body, 'href="https://www.instagram.com/onlines.com.ar/"', 'href="https://www.instagram.com/problemsolvingmind"', "Instagram link");
body = replaceAll(body, 'href="https://www.linkedin.com/company/onlinesco/"', 'href="https://www.linkedin.com/company/problem-solving-minds/"', "LinkedIn link");
body = replaceAll(body, 'href="/terminos-y-condiciones/"', 'href="/contact/"', "terms link");
body = replaceAll(body, 'href="/privacidad/"', 'href="/about/"', "privacy link");

body = replaceElement(
  body,
  /<span class="header-logo__full js-header-logo-full">[\s\S]*?<\/span>/,
  `<span class="header-logo__full js-header-logo-full"><svg width="1007" height="258" viewBox="0 0 1007 258" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><text x="0" y="190" fill="#060606" font-family="Inter Display, Arial, sans-serif" font-size="150" font-weight="700" letter-spacing="-6">PSM</text><text x="315" y="190" fill="#060606" font-family="Inter Display, Arial, sans-serif" font-size="122" font-weight="500" letter-spacing="-4">INNOVATION</text></svg></span>`,
  "header wordmark",
);
body = replaceAll(body, 'title="Onlines - Diseño y desarrollo web"', 'title="PSM Innovations Private Limited - Building Products. Solving Problems."', "header title");
body = replaceAll(body, 'aria-label="Onlines - Diseño y desarrollo web"', 'aria-label="PSM Innovations Private Limited - Building Products. Solving Problems."', "header aria label");
body = replaceAll(body, 'font-size="122" font-weight="500" letter-spacing="-4">INNOVATION</text>', 'font-size="112" font-weight="500" letter-spacing="-4">INNOVATIONS</text>', "header wordmark");
body = replaceAll(body, ">Hablemos</a>", ">Let's talk</a>", "CTA labels");

body = replaceAll(body, '<h3 class="home-hero__titulo">internet.</h3>', '<h3 class="home-hero__titulo">problems.</h3>', "hero title");
body = replaceAll(body, "/onlines-assets/wp-content/themes/onlines-web-2026/images/onlines-avatar.svg", "/favicon.svg", "avatars");
body = replaceAll(body, "<strong>Onlines</strong>", "<strong>PSM</strong>", "comment authors");
body = replaceAll(body, "<span>justo ahora</span>", "<span>just now</span>", "comment times now");
body = replaceAll(body, "<span>ayer</span>", "<span>yesterday</span>", "comment times yesterday");
body = replaceAll(body, "<span>hoy</span>", "<span>today</span>", "comment times today");
body = replaceAll(body, "<span>hace dos semanas</span>", "<span>2 weeks ago</span>", "comment times weeks");
body = replaceAll(body, "<p class=\"comentario-figma__texto\">Hagamos tu nuevo sitio web.</p>", "<p class=\"comentario-figma__texto\">Building your next product.</p>", "hero comment 1");
body = replaceAll(body, "<p class=\"comentario-figma__texto\">Diseñado y desarrollado a medida.</p>", "<p class=\"comentario-figma__texto\">Designed and engineered to fit.</p>", "hero comment 2");
body = replaceAll(body, '<span class="home-hero__switch-label">Modo IA</span>', '<span class="home-hero__switch-label">AI Mode</span>', "switch label");
body = replaceAll(body, '>Desarrollador</span>', '>Engineer</span>', "cursor engineer 1");
body = replaceAll(body, '>Cliente</span>', '>Client</span>', "cursor client");
body = replaceAll(body, '>Director creativo</span>', '>Product lead</span>', "cursor product lead");
body = replaceAll(body, '>Diseñador UI</span>', '>UI designer</span>', "cursor UI");
body = replaceAll(body, '>Diseñador UX</span>', '>UX designer</span>', "cursor UX");
body = replaceAll(body, '>Project Manager</span>', '>Project manager</span>', "cursor PM");

body = replaceElement(
  body,
  /<h1 class="home-quote-block__titulo js-quote-texto" data-quote-group="titulo">[\s\S]*?<\/h1>/,
  `<h1 class="home-quote-block__titulo js-quote-texto" data-quote-group="titulo">${wordSpans(["We", "build", "products", "that", "solve", "real", "problems."])}</h1>`,
  "quote title",
);
body = replaceElement(
  body,
  /<p class="home-quote-block__subtitulo js-quote-texto" data-quote-group="subtitulo">[\s\S]*?<\/p>/,
  `<p class="home-quote-block__subtitulo js-quote-texto" data-quote-group="subtitulo">${wordSpans(["From", "first", "idea", "to"])} <br>${wordSpans(["daily", "use."])}</p>`,
  "quote subtitle",
);

const serviceCopy = [
  {
    title: "Custom software, built around how your business actually works",
    description: "Off-the-shelf tools weren't built for your workflow — so they fight it. We build software that fits the way your operation really runs.",
    below: "Platforms, internal tools and enterprise systems.",
  },
  {
    title: "Put the repetitive parts on autopilot",
    description: "AI is only useful when it removes real work. We apply it to documents, data entry, classification and decision support where it saves hours every day.",
    below: "Automate workflows, data and decisions.",
  },
  {
    title: "Make the systems you already own work together",
    description: "Most businesses don't need a new system — they need the systems they have to stop fighting each other. We wire them up properly.",
    below: "Connect your tools into one ecosystem.",
  },
];
const serviceTitles = [
  "Diseño de experiencias y de interfaces",
  "Desarrollo de sitios web a medida",
  "Servicios digitales personalizados",
];
const serviceDescriptions = [
  "Los usuarios son el centro de nuestro proceso de creación de experiencia. Diseñamos pixel por pixel productos relevantes que ellos aman usar.",
  "Nuestro equipo se especializa en desarrollar sitios web completamente autoadministrables sobre las últimas tecnologías logrando performance, calidad y seguridad.",
  "Nos encargamos de resolver todas las cuestiones técnicas que cada proyecto requiere. Infraestructura, seguridad, soporte y la supervisión sobre cada detalle.",
];
const serviceBelow = [
  "Nuestro proceso de design thinking puede ayudarte a potenciar tu proyecto desde el momento cero.",
  "Cada desarrollo se lleva a cabo a medida de cada cliente y siguiendo estándares de calidad internacional.",
  "Tu sitio web, nuestra responsabilidad. Brindamos servicios a largo plazo creados a la medida de cada uno de nuestros clientes.",
];
serviceCopy.forEach((copy, index) => {
  body = replaceAll(body, `data-card-servicio-title="${serviceTitles[index]}"`, `data-card-servicio-title="${escapeHtml(copy.title)}"`, `service title attr ${index}`);
  body = replaceAll(body, `<span class="card-servicio__titulo-texto">${serviceTitles[index]}</span>`, `<span class="card-servicio__titulo-texto">${escapeHtml(copy.title)}</span>`, `service title ${index}`);
  body = replaceAll(body, `<p class="card-servicio__descripcion">${serviceDescriptions[index]}</p>`, `<p class="card-servicio__descripcion">${escapeHtml(copy.description)}</p>`, `service description ${index}`);
  body = replaceAll(body, `<p class="card-servicio__texto-debajo">${serviceBelow[index]}</p>`, `<p class="card-servicio__texto-debajo">${escapeHtml(copy.below)}</p>`, `service below ${index}`);
});
body = replaceAll(body, '>Ver servicios</span>', '>View solutions</span>', "service CTA");

body = replaceAll(body, '<h3 class="home-bloque-dark-mode__titulo">De cero a uno</h3>', '<h3 class="home-bloque-dark-mode__titulo">From zero to one</h3>', "process title");
body = replaceAll(body, '<p class="home-bloque-dark-mode__descripcion">Trabajamos bajo una metodología colaborativa que nos permite crear sitios web de alta calidad pensados para las necesidades del cliente.</p>', '<p class="home-bloque-dark-mode__descripcion">We work as one team with you, from the first problem statement to a system people use every day.</p>', "process description");
body = replaceAll(body, '<p class="home-bloque-dark-mode__texto-secundario">Sabemos que es difícil que las ideas se conviertan en realidad y es por eso que trabajamos como tus partners en el desarrollo de cada proyecto.</p>', '<p class="home-bloque-dark-mode__texto-secundario">Ideas only matter when they survive real use. We stay with you through design, engineering and integration.</p>', "process secondary");
body = replaceAll(body, 'title="Agendar una llamada"', 'title="Book a call"', "process CTA title");
body = replaceAll(body, 'aria-label="Agendar una llamada"', 'aria-label="Book a call"', "process CTA aria label");
body = replaceAll(body, "Agendar una llamada", "Book a call", "process CTA label");
body = replaceAll(body, '<p class="home-bloque-dark-mode__footer-texto">Somos un equipo que trabaja de manera híbrida para distintos países de Latinoamérica, Estados Unidos y Europa.</p>', '<p class="home-bloque-dark-mode__footer-texto">Based in Pondicherry, we work with clients across India and around the world.</p>', "process footer");

const teamImages = ["integrante-5.webp", "integrante-2.webp", "integrante-3.webp", "integrante-4.webp", "integrante-1.webp", "integrante-6.webp"];
teamImages.forEach((image, index) => {
  body = replaceAll(
    body,
    `/onlines-assets/wp-content/themes/onlines-web-2026/blocks/home-equipo/home-equipo-images/${image}`,
    `/psm-assets/team-${index + 1}.webp`,
    `team image ${index}`,
  );
});
const teamRoles = [
  ["Directora<br>creativa", "Founder &<br>Managing Director"],
  ["Dev", "Co-founder &<br>CEO"],
  ["Business<br>developer", "Software<br>engineer"],
  ["Dev", "Product<br>engineer"],
  ["UX/UI<br>designer", "Design<br>lead"],
  ["Project<br>manager", "Operations<br>lead"],
];
let teamRoleIndex = 0;
body = body.replace(/<span class="home-equipo__integrante-rol">[\s\S]*?<\/span>/g, () => {
  const replacement = teamRoles[teamRoleIndex]?.[1] ?? "Engineer";
  teamRoleIndex += 1;
  return `<span class="home-equipo__integrante-rol">${replacement}</span>`;
});
body = replaceAll(body, "<p class=\"comentario-figma__texto\">Buscamos desarrollar front-end</p>", "<p class=\"comentario-figma__texto\">Looking for a front-end engineer</p>", "team comment 1");
body = replaceAll(body, "<p class=\"comentario-figma__texto\">Buscamos project manager</p>", "<p class=\"comentario-figma__texto\">Looking for a product engineer</p>", "team comment 2");
body = replaceAll(body, "<p class=\"comentario-figma__texto\">Buscamos diseñador UX/UI</p>", "<p class=\"comentario-figma__texto\">Looking for a UX designer</p>", "team comment 3");
body = replaceAll(body, "<p class=\"comentario-figma__texto\">Office manager</p>", "<p class=\"comentario-figma__texto\">Business operations</p>", "team comment 4");
body = replaceElement(
  body,
  /<h3 class="home-equipo__titulo">[\s\S]*?<\/h3>/,
  '<h3 class="home-equipo__titulo">A team that <strong class="home-equipo__titulo-highlight js-home-equipo-highlight">loves building.</strong></h3>',
  "team title",
);
body = replaceAll(body, 'title="Ver búsquedas abiertas"', 'title="Meet the team"', "team CTA title");
body = replaceAll(body, 'aria-label="Ver búsquedas abiertas"', 'aria-label="Meet the team"', "team CTA aria label");
body = replaceAll(body, "Ver búsquedas abiertas", "Meet the team", "team CTA label");

body = replaceElement(
  body,
  /<h3 class="home-portfolio__titulo">[\s\S]*?<\/h3>/,
  `<h3 class="home-portfolio__titulo"><span class="home-portfolio__titulo-linea"><span class="home-portfolio__titulo-texto">Care in </span><span class="home-portfolio__titulo-puntos" aria-hidden="true"></span></span><span class="home-portfolio__titulo-linea"><span class="home-portfolio__titulo-texto">every detail. </span><span class="home-portfolio__titulo-puntos" aria-hidden="true"></span></span></h3>`,
  "portfolio title",
);
body = replaceAll(body, '<p class="home-portfolio__descripcion">Consideramos que diseño y desarrollo son inseparables e indivisibles en nuestro proceso de trabajo para poder lograr los mejores resultados.</p>', '<p class="home-portfolio__descripcion">Design and engineering are inseparable in our process. We shape products around the people who use them and the outcomes they need.</p>', "portfolio description");
body = replaceAll(body, 'title="Ver portfolio"', 'title="See our work"', "portfolio CTA titles");
body = replaceAll(body, 'aria-label="Ver portfolio"', 'aria-label="See our work"', "portfolio CTA aria labels");
body = replaceAll(body, "Ver portfolio", "See our work", "portfolio CTA label");
body = replaceAll(body, '/onlines-assets/wp-content/uploads/2026/06/Tarjeta-2.webp', '/psm-assets/product-1.webp', "portfolio image 1");
body = replaceAll(body, '/onlines-assets/wp-content/uploads/2026/06/Tarjeta-5-e1782838269241.webp', '/psm-assets/product-2.webp', "portfolio image 2");
body = replaceAll(body, '/onlines-assets/wp-content/uploads/2026/06/Tarjeta-4-e1782838173165.webp', '/psm-assets/product-3.webp', "portfolio image 3");
body = replaceAll(body, "<p class=\"comentario-figma__texto\">Probemos con una grilla más amplia.</p>", "<p class=\"comentario-figma__texto\">Try a wider grid.</p>", "portfolio comment 1");
body = replaceAll(body, "<p class=\"comentario-figma__texto\">Optimicemos la carga de fuentes.</p>", "<p class=\"comentario-figma__texto\">Optimize font loading.</p>", "portfolio comment 2");

const clientLogos = [
  ["logo-eyd.svg", "EYD"],
  ["logo-lecom.svg", "LECOM"],
  ["logo-boowa.svg", "BOOWA"],
  ["logo-aura.svg", "Aura"],
  ["logo-founder-os.svg", "Founder OS"],
  ["logo-eyd.svg", "EYD real estate"],
  ["logo-lecom.svg", "LECOM learning"],
  ["logo-boowa.svg", "BOOWA delivery"],
  ["logo-aura.svg", "Aura health"],
];
const logoPaths = [
  "mexico-presidencia-negro.svg",
  "fundar-negro.svg",
  "union-europea-negro.svg",
  "santa-fe-provincia-negro.svg",
  "nissan-negro.svg",
  "valenziana-negro.svg",
  "rosental-negro.svg",
  "grupo-gamma-negro.svg",
  "sports-rights-negro.svg",
];
const logoAlts = [
  "México presidencia de la república",
  "Fundar",
  "Unión Europea",
  "Santa Fe provincia",
  "Nissan",
  "Valenziana",
  "Rosental inversiones",
  "Grupo Gamma",
  "Sports &amp; Rights Alliance",
];
logoPaths.forEach((oldPath, index) => {
  body = replaceAll(body, `/onlines-assets/wp-content/uploads/2026/07/${oldPath}`, `/psm-assets/${clientLogos[index][0]}`, `client logo ${index}`);
  body = replaceAll(body, `alt="${logoAlts[index]}"`, `alt="${clientLogos[index][1]}"`, `client logo alt ${index}`);
});

const newsCopy = [
  {
    title: "AI is useful when it removes real work",
    excerpt: "We apply AI to documents, data entry, classification and decision support — where it saves hours every day, not just where it looks impressive.",
  },
  {
    title: "Publish once. Use the product everywhere.",
    excerpt: "A product mindset turns one build into a capability that keeps improving across every channel, instead of a one-off project that quietly decays.",
  },
  {
    title: "Design starts with the problem",
    excerpt: "We reason from first principles, shape the smallest true solution, then engineer it properly for the people who will use it every working day.",
  },
];
const newsTitles = [
  "La IA está cambiando la ciberseguridad: ¿está preparado tu sitio web?",
  "Publicar en tu sitio web y distribuir en otros lugares",
  "Diseño web centrado en el usuario y sus principios clave",
];
const newsExcerpts = [
  "OpenAI publicó una carta que llama a fortalecer colectivamente la ciberdefensa frente al avance de la inteligencia artificial. Este nuevo escenario también alcanza a los&#8230;",
  "Conocé la metodología POSSE: publicar primero en tu propio sitio web y distribuir después en redes, newsletters y otros canales para ganar control, SEO y&#8230;",
  "Vamos al grano: El diseño centrado en el usuario —user Centered Design (UCD)—, es una metodología de diseño que pone tanto a los usuarios y&#8230;",
];
newsCopy.forEach((copy, index) => {
  body = replaceAll(body, `data-card-noticia-title="${escapeHtml(newsTitles[index])}"`, `data-card-noticia-title="${escapeHtml(copy.title)}"`, `news title attr ${index}`);
  body = replaceAll(body, `<span class="card-noticia__titulo-texto">${escapeHtml(newsTitles[index])}</span>`, `<span class="card-noticia__titulo-texto">${escapeHtml(copy.title)}</span>`, `news title ${index}`);
  body = replaceAll(body, `<p>${newsExcerpts[index]}</p>`, `<p>${copy.excerpt}</p>`, `news excerpt ${index}`);
  body = replaceAll(body, `title="${escapeHtml(newsTitles[index])}"`, `title="${escapeHtml(copy.title)}"`, `news link title ${index}`);
  body = replaceAll(body, `aria-label="${escapeHtml(newsTitles[index])}"`, `aria-label="${escapeHtml(copy.title)}"`, `news link aria ${index}`);
  body = replaceAll(body, `alt="${escapeHtml(newsTitles[index])}"`, `alt="${escapeHtml(copy.title)}"`, `news image alt ${index}`);
});

body = replaceElement(
  body,
  /<h3 class="home-contacto__titulo">[\s\S]*?<\/h3>/,
  `<h3 class="home-contacto__titulo"><span class="home-contacto__titulo-linea"><span class="home-contacto__titulo-texto">Let's build </span><span class="home-contacto__titulo-puntos" aria-hidden="true"></span></span><span class="home-contacto__titulo-linea"><span class="home-contacto__titulo-texto">something useful. </span><span class="home-contacto__titulo-puntos" aria-hidden="true"></span></span></h3>`,
  "contact title",
);
body = replaceAll(body, '<p class="home-contacto__descripcion">Transformemos tus ideas en un sitio web de alta calidad que funcione alineado a tus objetivos. Estamos listos para comenzar a trabajar.</p>', '<p class="home-contacto__descripcion">Tell us the problem. We will tell you honestly whether technology can solve it — and what the smallest right build looks like.</p>', "contact description");
body = replaceAll(body, "Hablemos", "Let's talk", "contact CTA label");

body = replaceElement(
  body,
  /<p class="texto-anio-actual[\s\S]*?<\/p>/,
  '<p class="texto-anio-actual wp-custom-css-0ec5ee8f wp-block-onlines-texto-anio-actual has-custom-css">© 2026 PSM Innovations Private Limited. Building Products. Solving Problems. <a class="no-underline" href="/about/">Pondicherry, Tamil Nadu, India</a>. <a href="/about/">About</a>, <a href="/services/">Services</a>, <a href="/contact/">Contact</a>.</p>',
  "footer text",
);

const altText = {
  "Código de programación": "Source code",
  "Diseño a medida": "Custom design",
  Notebook: "Laptop",
  Celular: "Phone",
  "Usuario de figma": "PSM teammate",
  "Usuario de Figma": "PSM teammate",
  "Pantalla de laptop animada": "Animated laptop screen",
  "Directora creativa": "Founder and managing director",
  Dev: "Engineer",
  "Business developer": "Software engineer",
  "UX/UI Designer": "Design lead",
  "Project manager": "Operations lead",
  "Red social": "Social link",
  Proyecto: "Product work",
  "Panel de métricas": "Metrics dashboard",
  "Persona trabajando con notebook": "Teammate working on a laptop",
  "Mano sobre escritorio con notebook": "Hand on desk beside laptop",
  "Interfaz de chat": "Chat interface",
};
for (const [from, to] of Object.entries(altText)) {
  body = replaceAll(body, `alt="${from}"`, `alt="${to}"`, `alt ${from}`);
}
body = replaceAll(body, 'title="Ver todos los servicios"', 'title="View all services"', "service CTA title");
body = replaceAll(body, 'aria-label="Ver todos los servicios"', 'aria-label="View all services"', "service CTA aria label");
body = replaceAll(body, 'title="Red social"', 'title="Social link"', "social title");
body = replaceAll(body, 'aria-label="Red social"', 'aria-label="Social link"', "social aria label");

body = body.replace(
  /(<a[^>]*href="\/[^"]+"[^>]*) target="_blank" rel="nofollow noopener noreferrer"/g,
  "$1",
);

fs.mkdirSync(referenceDir, { recursive: true });
fs.mkdirSync(assetDir, { recursive: true });
fs.mkdirSync(path.join(assetDir, "js"), { recursive: true });

const copyAsset = (from, to) => {
  const source = path.join(rootDir, from);
  const target = path.join(assetDir, to);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.copyFileSync(source, target);
};

copyAsset("app/images/optimized/bg-what-we-do.webp", "service-1.webp");
copyAsset("app/images/optimized/build_products.webp", "service-2.webp");
copyAsset("app/images/optimized/connect.webp", "service-3.webp");
copyAsset("app/images/optimized/founder.webp", "team-1.webp");
copyAsset("app/images/optimized/cofounder-maniyarasan.webp", "team-2.webp");
copyAsset("app/images/optimized/employee_working.webp", "team-3.webp");
copyAsset("app/images/optimized/working_pic.webp", "team-4.webp");
copyAsset("app/images/optimized/team.webp", "team-5.webp");
copyAsset("app/images/optimized/founders_about.webp", "team-6.webp");
copyAsset("app/images/optimized/eyd.webp", "product-1.webp");
copyAsset("app/images/optimized/boowa.webp", "product-2.webp");
copyAsset("app/images/optimized/lecom.webp", "product-3.webp");
copyAsset("app/images/optimized/product_hero_bg.webp", "insight-1.webp");
copyAsset("app/images/optimized/6_solution.webp", "insight-2.webp");
copyAsset("app/images/optimized/Solving.webp", "insight-3.webp");

const logo = (label, width) => `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="50" viewBox="0 0 ${width} 50" fill="none"><text x="0" y="36" fill="#1d1d1f" font-family="Inter Display, Arial, sans-serif" font-size="36" font-weight="700" letter-spacing="-1">${label}</text></svg>`;
for (const [file, label, width] of [
  ["logo-eyd.svg", "EYD", 110],
  ["logo-lecom.svg", "LECOM", 160],
  ["logo-boowa.svg", "BOOWA", 170],
  ["logo-aura.svg", "Aura", 120],
  ["logo-founder-os.svg", "Founder OS", 210],
]) {
  fs.writeFileSync(path.join(assetDir, file), logo(label, width));
}

const heroScriptSource = fs.readFileSync(
  path.join(projectDir, "public/onlines-assets/wp-content/themes/onlines-web-2026/blocks/home-hero/home-hero-view.js"),
  "utf8",
);
const heroScript = heroScriptSource.replace(
  /var CODE_LINES = \[[\s\S]*?\];/,
  `var CODE_LINES = [
        'const problem = "manual work";',
        'const solution = PSM.build({',
        '  product: true,',
        '  automation: true,',
        '});'
    ];`,
);
if (heroScript === heroScriptSource) {
  throw new Error("Could not patch hero typing script");
}
fs.writeFileSync(path.join(assetDir, "js/home-hero-view.js"), heroScript);

const stylesheetPattern = /<link[^>]+rel='stylesheet'[^>]*href='([^']+)'/g;
const stylesheets = [...mirror.headHtml.matchAll(stylesheetPattern)].map((match) => match[1]);
const inlineStyles = [...mirror.headHtml.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)]
  .map((match) => match[1])
  .join("\n");
const referenceCss = [
  ...stylesheets.map((href) => `@import url("${href}");`),
  inlineStyles,
].join("\n");

fs.writeFileSync(path.join(referenceDir, "psm-home.body.html"), body);
fs.writeFileSync(path.join(projectDir, "app/reference.css"), referenceCss);
