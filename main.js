(() => {
  const translations = {
    en: {
      "nav.home":"Home","nav.explore":"Explore","nav.projects":"Projects","nav.tools":"Tools","nav.about":"About","nav.status":"Status","nav.contact":"Contact","language.label":"Language",
      "hero.eyebrow":"AN INDEPENDENT DIGITAL SPACE","hero.title":"A small corner<br>of the <span class=\"gradient-text\">internet.</span>","hero.description":"A place for ideas, experiments and projects. Built with curiosity, shaped over time.","hero.primary":"Explore 089072","hero.secondary":"Learn more","hero.meta":"An evolving space on the web","hero.card1":"Ideas in motion","hero.card2":"Always evolving","hero.scroll":"SCROLL TO EXPLORE",
      "explore.kicker":"THE SPACE","explore.overline":"WELCOME TO 089072","explore.title":"Not just a website.<br><span class=\"muted-heading\">A place to build things.</span>","explore.description":"089072 is an independent digital space for projects, tools and experiments. It will grow gradually, with each part serving a clear purpose.","explore.link":"Discover what’s here",
      "projects.kicker":"SELECTED WORK","projects.title":"Projects & experiments","projects.subtitle":"Things being explored, built or imagined.","projects.type1":"DIGITAL HOME","projects.desc1":"The central home for the 089072 project and its future directions.","projects.status1":"You are here","projects.type2":"COMMUNITY","projects.name2":"Minecraft world","projects.desc2":"A future home for multiplayer worlds, community information and server updates.","projects.status2":"In planning","projects.type3":"PLAYGROUND","projects.name3":"Digital lab","projects.desc3":"A collection of technical experiments, prototypes and small ideas.",
      "tools.kicker":"THE TOOLBOX","tools.title":"Small tools.<br><span class=\"muted-heading\">Useful ideas.</span>","tools.description":"A growing collection of useful utilities and experiments. More tools will appear as they are ready.","tools.item1":"Web utilities","tools.item1desc":"Simple helpers for everyday web tasks.","tools.item2":"Developer resources","tools.item2desc":"References and small tools for building.","tools.item3":"Experiments","tools.item3desc":"Ideas that are still taking shape.","tools.soon":"PLANNED",
      "about.kicker":"ABOUT 089072","about.overline":"A WORK IN PROGRESS","about.title":"Curiosity is a good<br>place to <span class=\"gradient-text\">start.</span>","about.p1":"089072 is an independent project built around curiosity and the freedom to create. It is a space to collect ideas, develop useful things and learn by making.","about.p2":"There is no rush to fill every corner. New features and projects will be introduced when they have a reason to exist.","about.principle1":"Build with purpose","about.principle2":"Keep it open","about.principle3":"Improve over time",
      "status.kicker":"SYSTEM STATUS","status.title":"A space in progress.","status.description":"This page describes the project’s current stage. It is not a live uptime monitor.","status.label":"WEBSITE","status.value":"Published","status.note":"089072.xyz is online","status.updated":"PROJECT PHASE","status.phase":"FOUNDATION & DESIGN",
      "closing.overline":"THE NEXT CHAPTER STARTS HERE","closing.title":"Make something<br><span class=\"gradient-text\">meaningful.</span>","closing.button":"Back to the beginning","footer.tagline":"A small corner of the internet.","footer.note":"Built slowly, with intention."
    },
    zh: {
      "nav.home":"首页","nav.explore":"探索","nav.projects":"项目","nav.tools":"工具","nav.about":"关于","nav.status":"状态","nav.contact":"联系","language.label":"语言",
      "hero.eyebrow":"一个独立的数字空间","hero.title":"互联网中的<br>一方<span class=\"gradient-text\">小天地。</span>","hero.description":"这里承载想法、实验与项目。因好奇而开始，在时间中慢慢塑造。","hero.primary":"探索 089072","hero.secondary":"了解更多","hero.meta":"一个持续演进的网络空间","hero.card1":"让想法流动","hero.card2":"持续进化","hero.scroll":"向下探索",
      "explore.kicker":"关于这个空间","explore.overline":"欢迎来到 089072","explore.title":"不只是一个网站。<br><span class=\"muted-heading\">更是创造事物的地方。</span>","explore.description":"089072 是一个独立的数字空间，用于展示项目、工具与实验。它会逐步成长，每个部分都有明确的用途。","explore.link":"看看这里有什么",
      "projects.kicker":"精选内容","projects.title":"项目与实验","projects.subtitle":"正在探索、构建或构思的事物。","projects.type1":"数字主页","projects.desc1":"089072 项目的中心入口，以及未来不同方向的起点。","projects.status1":"当前所在页面","projects.type2":"社区","projects.name2":"Minecraft 世界","projects.desc2":"未来用于展示多人世界、社区信息和服务器动态。","projects.status2":"规划中","projects.type3":"实验空间","projects.name3":"数字实验室","projects.desc3":"收集技术实验、原型和各种小想法。",
      "tools.kicker":"工具箱","tools.title":"小工具。<br><span class=\"muted-heading\">实用的想法。</span>","tools.description":"逐步扩展的实用工具与实验集合。准备就绪后，会有更多工具加入。","tools.item1":"网页工具","tools.item1desc":"帮助完成日常网页任务的小工具。","tools.item2":"开发者资源","tools.item2desc":"用于构建项目的参考资料与小工具。","tools.item3":"实验项目","tools.item3desc":"仍在逐渐成形的想法。","tools.soon":"规划中",
      "about.kicker":"关于 089072","about.overline":"持续建设中","about.title":"好奇心是一个<br>不错的<span class=\"gradient-text\">起点。</span>","about.p1":"089072 是一个围绕好奇心与创造自由建立的独立项目。这里用于收集想法、开发实用内容，并在实践中学习。","about.p2":"不必急着填满每个角落。只有当新功能和项目真正有存在的理由时，它们才会出现。","about.principle1":"有目的地创造","about.principle2":"保持开放","about.principle3":"持续改进",
      "status.kicker":"项目状态","status.title":"一个持续建设中的空间。","status.description":"此处介绍项目当前阶段，并非实时在线监控系统。","status.label":"网站","status.value":"已发布","status.note":"089072.xyz 已发布","status.updated":"当前阶段","status.phase":"基础建设与设计",
      "closing.overline":"下一篇章，从这里开始","closing.title":"创造一些<br><span class=\"gradient-text\">有意义的事。</span>","closing.button":"回到顶部","footer.tagline":"互联网中的一方小天地。","footer.note":"慢慢构建，用心打磨。"
    },
    es: {
      "nav.home":"Inicio","nav.explore":"Explorar","nav.projects":"Proyectos","nav.tools":"Herramientas","nav.about":"Acerca de","nav.status":"Estado","nav.contact":"Contacto","language.label":"Idioma",
      "hero.eyebrow":"UN ESPACIO DIGITAL INDEPENDIENTE","hero.title":"Un pequeño rincón<br>de <span class=\"gradient-text\">internet.</span>","hero.description":"Un lugar para ideas, experimentos y proyectos. Nace de la curiosidad y evoluciona con el tiempo.","hero.primary":"Explorar 089072","hero.secondary":"Conocer más","hero.meta":"Un espacio web en evolución","hero.card1":"Ideas en movimiento","hero.card2":"En constante evolución","hero.scroll":"DESPLÁZATE PARA EXPLORAR",
      "explore.kicker":"EL ESPACIO","explore.overline":"BIENVENIDO A 089072","explore.title":"No es solo un sitio web.<br><span class=\"muted-heading\">Es un lugar para crear.</span>","explore.description":"089072 es un espacio digital independiente para proyectos, herramientas y experimentos. Crecerá poco a poco, con un propósito claro para cada parte.","explore.link":"Descubre este espacio",
      "projects.kicker":"TRABAJOS DESTACADOS","projects.title":"Proyectos y experimentos","projects.subtitle":"Ideas que se exploran, construyen o imaginan.","projects.type1":"HOGAR DIGITAL","projects.desc1":"El centro del proyecto 089072 y el punto de partida de sus futuras direcciones.","projects.status1":"Estás aquí","projects.type2":"COMUNIDAD","projects.name2":"Mundo Minecraft","projects.desc2":"Un futuro espacio para mundos multijugador, información de la comunidad y novedades del servidor.","projects.status2":"En planificación","projects.type3":"LABORATORIO","projects.name3":"Laboratorio digital","projects.desc3":"Una colección de experimentos técnicos, prototipos e ideas pequeñas.",
      "tools.kicker":"LA CAJA DE HERRAMIENTAS","tools.title":"Pequeñas herramientas.<br><span class=\"muted-heading\">Ideas útiles.</span>","tools.description":"Una colección creciente de utilidades y experimentos. Habrá más herramientas cuando estén listas.","tools.item1":"Utilidades web","tools.item1desc":"Ayudas sencillas para tareas web cotidianas.","tools.item2":"Recursos para desarrolladores","tools.item2desc":"Referencias y pequeñas herramientas para crear.","tools.item3":"Experimentos","tools.item3desc":"Ideas que todavía están tomando forma.","tools.soon":"PLANIFICADO",
      "about.kicker":"ACERCA DE 089072","about.overline":"EN CONSTRUCCIÓN","about.title":"La curiosidad es un buen<br>lugar para <span class=\"gradient-text\">empezar.</span>","about.p1":"089072 es un proyecto independiente basado en la curiosidad y la libertad de crear. Es un espacio para reunir ideas, desarrollar cosas útiles y aprender haciendo.","about.p2":"No hay prisa por llenar cada rincón. Las nuevas funciones y proyectos llegarán cuando tengan una razón para existir.","about.principle1":"Crear con propósito","about.principle2":"Mantenerlo abierto","about.principle3":"Mejorar con el tiempo",
      "status.kicker":"ESTADO DEL SISTEMA","status.title":"Un espacio en desarrollo.","status.description":"Esta sección describe la etapa actual del proyecto. No es un monitor de disponibilidad en tiempo real.","status.label":"SITIO WEB","status.value":"Publicado","status.note":"089072.xyz está publicado","status.updated":"ETAPA DEL PROYECTO","status.phase":"BASE Y DISEÑO",
      "closing.overline":"EL PRÓXIMO CAPÍTULO EMPIEZA AQUÍ","closing.title":"Crea algo<br><span class=\"gradient-text\">significativo.</span>","closing.button":"Volver al inicio","footer.tagline":"Un pequeño rincón de internet.","footer.note":"Construido poco a poco, con intención."
    }
  };

  const languageSelect = document.getElementById("languageSelect");
  const menuToggle = document.getElementById("menuToggle");
  const siteNav = document.getElementById("siteNav");
  const header = document.querySelector(".site-header");

  function setLanguage(language) {
    const selected = translations[language] ? language : "en";
    document.documentElement.lang = selected === "zh" ? "zh-CN" : selected;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = translations[selected][element.dataset.i18n];
      if (value !== undefined) element.textContent = value;
    });
    document.querySelectorAll("[data-i18n-html]").forEach((element) => {
      const value = translations[selected][element.dataset.i18nHtml];
      if (value !== undefined) element.innerHTML = value;
    });
    languageSelect.value = selected;
    try { localStorage.setItem("089072-language", selected); } catch (_) {}
  }

  let initialLanguage = "en";
  try {
    const saved = localStorage.getItem("089072-language");
    if (saved && translations[saved]) initialLanguage = saved;
    else if (navigator.language.toLowerCase().startsWith("zh")) initialLanguage = "zh";
    else if (navigator.language.toLowerCase().startsWith("es")) initialLanguage = "es";
  } catch (_) {}
  setLanguage(initialLanguage);
  languageSelect.addEventListener("change", (event) => setLanguage(event.target.value));

  function closeMenu() {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }
  menuToggle.addEventListener("click", () => {
    const open = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(open));
    siteNav.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
  });
  siteNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => { if (window.innerWidth > 680) closeMenu(); });

  const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 12);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  document.getElementById("year").textContent = new Date().getFullYear();

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".site-nav a")];
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-35% 0px -55% 0px" });
    sections.forEach((section) => observer.observe(section));
  }
})();