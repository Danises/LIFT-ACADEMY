(() => {
  const STRINGS = {
    en: {
      "nav.home": "Home",
      "nav.services": "Services",
      "nav.about": "About",
      "nav.contact": "Contact",
      "nav.register": "Register",
      "lang.en": "EN",
      "lang.es": "ES",
      "home.hero.title": "LIFT Academy",
      "home.hero.eyebrow": "Latinos Improving Fluency Together",
      "home.hero.tagline":
        "English that opens doors — for work, citizenship, and everyday confidence.",
      "home.hero.cta": "Register",
      "home.chip1": "Small groups",
      "home.chip2": "All levels",
      "home.chip3": "Citizenship prep",
      "home.intro.meta": "Call before visiting · 203-300-0999 · Danbury, CT",
      "home.intro.title": "Your path to confident English",
      "home.intro.body":
        "Welcome to LIFT Academy — where language is an opportunity, not a barrier. We help Spanish speakers and other learners build real-world English with accessible classes, personal attention, and a supportive community.",
      "home.intro.cta": "Start registration",
      "home.services.title": "Programs built around you",
      "home.services.lead":
        "Efficient learning paths from first steps to advanced communication — including citizenship preparation when you’re ready.",
      "svc.beginner": "Beginner",
      "svc.beginner.desc":
        "A solid start in grammar, vocabulary, and everyday communication.",
      "svc.intermediate": "Intermediate",
      "svc.intermediate.desc":
        "Stronger sentences, richer vocabulary, and more confidence in conversation.",
      "svc.advanced": "Advanced",
      "svc.advanced.desc":
        "Refine grammar, professional communication, and nuance.",
      "svc.oneone": "One-to-one",
      "svc.oneone.desc":
        "Private lessons shaped around your goals and schedule.",
      "svc.speaking": "Speaking",
      "svc.speaking.desc":
        "Live practice for pronunciation, fluency, and real dialogue.",
      "svc.citizen": "Citizenship prep",
      "svc.citizen.desc":
        "Civics, history, government, and interview practice for the U.S. naturalization test.",
      "addon.section.title": "Additional services",
      "addon.section.lead":
        "Personalized support in Spanish — business setup, taxes, DMV, translations, and more.",
      "addon.cta": "Call 203-300-0999",
      "addon.callout.hint":
        "Questions about these services? Call us — personalized support in Spanish.",
      "addon.biz.title": "Business formation (LLC & EIN)",
      "addon.biz.desc":
        "Guidance forming your LLC and applying for a federal Employer Identification Number (EIN).",
      "addon.tax.title": "Tax filing",
      "addon.tax.desc":
        "Personal and small-business tax preparation and filing support.",
      "addon.itin.title": "ITIN assistance",
      "addon.itin.desc":
        "Help applying for or renewing an Individual Taxpayer Identification Number (ITIN).",
      "addon.ctreg.title": "CT registration & licensing",
      "addon.ctreg.desc":
        "Connecticut business registrations and professional licensing support.",
      "addon.dmv.title": "DMV appointments",
      "addon.dmv.desc":
        "Scheduling and prep for Connecticut Department of Motor Vehicles visits.",
      "addon.translate.title": "Professional translations",
      "addon.translate.desc":
        "Formal translation of documents for official and everyday needs.",
      "addon.poa.title": "Power of attorney (Ecuador)",
      "addon.poa.desc":
        "Powers of attorney (poderes notariales) prepared for use in Ecuador.",
      "home.cta.title": "Ready to join?",
      "home.cta.sub":
        "Tell us about your goals — we’ll guide your next step.",
      "home.cta.btn": "Open registration form",
      "footer.line":
        "English education for the Latino community · Danbury, CT",
      "meta.desc":
        "LIFT Academy — accessible English classes, speaking practice, and citizenship preparation for Spanish speakers in Connecticut.",
      "about.title": "About",
      "about.lead":
        "LIFT Academy LLC teaches strong English foundations so people can integrate, communicate, and thrive.",
      "about.mission.title": "Mission",
      "about.mission.text":
        "We empower students with the language skills and knowledge they need to succeed in daily life, work, and beyond.",
      "about.vision.title": "Vision",
      "about.vision.text":
        "A world where language is not a barrier to opportunity. We aim to be a trusted center for English education and citizenship preparation.",
      "about.now.title": "Today",
      "about.now.text":
        "We operate from one location with a motivated student community and are expanding citizenship prep and related services.",
      "services.title": "Services",
      "services.lead":
        "A focused curriculum that meets you where you are.",
      "contact.title": "Contact",
      "contact.social": "Social & phone",
      "contact.address": "Office",
      "contact.map": "Location",
      "contact.addr.text":
        "44 Old Ridgebury Rd, Danbury, CT 06810 · 3rd Floor · Call 203-300-0999 before visiting.",
      "doc.title.home": "LIFT Academy",
      "doc.title.about": "About — LIFT Academy",
      "doc.title.services": "Services — LIFT Academy",
      "doc.title.contact": "Contact — LIFT Academy",
      "doc.title.register": "Register — LIFT Academy",
    },
    es: {
      "nav.home": "Inicio",
      "nav.services": "Servicios",
      "nav.about": "Nosotros",
      "nav.contact": "Contacto",
      "nav.register": "Registrarse",
      "lang.en": "EN",
      "lang.es": "ES",
      "home.hero.title": "LIFT Academy",
      "home.hero.eyebrow": "Latinos mejorando la fluidez juntos",
      "home.hero.tagline":
        "Inglés que abre puertas — en el trabajo, la ciudadanía y la vida diaria.",
      "home.hero.cta": "Registrarse",
      "home.chip1": "Grupos reducidos",
      "home.chip2": "Todos los niveles",
      "home.chip3": "Preparación ciudadanía",
      "home.intro.meta":
        "Llame antes de visitar · 203-300-0999 · Danbury, CT",
      "home.intro.title": "Tu camino hacia un inglés seguro",
      "home.intro.body":
        "Bienvenido a LIFT Academy, donde el idioma es una oportunidad, no una barrera. Ayudamos a hispanohablantes y a otros estudiantes a dominar inglés con clases accesibles, atención personalizada y un ambiente de apoyo.",
      "home.intro.cta": "Comenzar registro",
      "home.services.title": "Programas pensados para ti",
      "home.services.lead":
        "Rutas claras desde los primeros pasos hasta la comunicación avanzada —incluida preparación para la ciudadanía.",
      "svc.beginner": "Principiante",
      "svc.beginner.desc":
        "Base sólida en gramática, vocabulario y comunicación cotidiana.",
      "svc.intermediate": "Intermedio",
      "svc.intermediate.desc":
        "Oraciones más claras, más vocabulario y más confianza al hablar.",
      "svc.advanced": "Avanzado",
      "svc.advanced.desc":
        "Perfecciona gramática, comunicación profesional y matices.",
      "svc.oneone": "Clases individuales",
      "svc.oneone.desc":
        "Lecciones privadas adaptadas a tus metas y horario.",
      "svc.speaking": "Conversación",
      "svc.speaking.desc":
        "Práctica en vivo para pronunciación, fluidez y diálogo real.",
      "svc.citizen": "Preparación ciudadanía",
      "svc.citizen.desc":
        "Cívica, historia, gobierno y simulacros de entrevista para el examen de naturalización.",
      "addon.section.title": "Servicios adicionales",
      "addon.section.lead":
        "Atención personalizada en español: empresas, impuestos, DMV, traducciones y más.",
      "addon.cta": "Llamar al 203-300-0999",
      "addon.callout.hint":
        "¿Preguntas sobre estos servicios? Llámenos — atención personalizada en español.",
      "addon.biz.title": "Constitución de empresas (LLC y EIN)",
      "addon.biz.desc":
        "Apoyo para formar su LLC y tramitar el número federal del empleador (EIN).",
      "addon.tax.title": "Declaración de impuestos",
      "addon.tax.desc":
        "Preparación y declaración de impuestos personales y de pequeños negocios.",
      "addon.itin.title": "Asistencia con ITIN",
      "addon.itin.desc":
        "Ayuda para solicitar o renovar el número de identificación del contribuyente (ITIN).",
      "addon.ctreg.title": "Registro y licencias en CT",
      "addon.ctreg.desc":
        "Registro de negocios en Connecticut y apoyo con licencias profesionales.",
      "addon.dmv.title": "Citas en el DMV",
      "addon.dmv.desc":
        "Coordinación de citas y preparación para trámites en el DMV de Connecticut.",
      "addon.translate.title": "Traducciones profesionales",
      "addon.translate.desc":
        "Traducción formal de documentos para trámites y uso cotidiano.",
      "addon.poa.title": "Poderes notariales (Ecuador)",
      "addon.poa.desc":
        "Elaboración de poderes notariales para trámites en Ecuador.",
      "home.cta.title": "¿Listo para empezar?",
      "home.cta.sub":
        "Cuéntanos tus objetivos — te orientamos en el siguiente paso.",
      "home.cta.btn": "Abrir formulario de registro",
      "footer.line":
        "Educación en inglés para la comunidad latina · Danbury, CT",
      "meta.desc":
        "LIFT Academy — clases de inglés accesibles, conversación y preparación para la ciudadanía para hispanohablantes en Connecticut.",
      "about.title": "Nosotros",
      "about.lead":
        "LIFT Academy LLC enseña bases sólidas de inglés para integrarse, comunicarse y prosperar.",
      "about.mission.title": "Misión",
      "about.mission.text":
        "Empoderamos a los estudiantes con el conocimiento y las habilidades lingüísticas que necesitan en la vida diaria, el trabajo y más allá.",
      "about.vision.title": "Visión",
      "about.vision.text":
        "Un mundo donde el idioma no sea una barrera a la oportunidad. Queremos ser un centro de confianza en inglés y preparación para la ciudadanía.",
      "about.now.title": "Hoy",
      "about.now.text":
        "Operamos desde una sede con una comunidad de estudiantes motivados y ampliamos la preparación para la ciudadanía y servicios relacionados.",
      "services.title": "Servicios",
      "services.lead": "Un plan claro según tu nivel y tus metas.",
      "contact.title": "Contacto",
      "contact.social": "Redes y teléfono",
      "contact.address": "Oficina",
      "contact.map": "Ubicación",
      "contact.addr.text":
        "44 Old Ridgebury Rd, Danbury, CT 06810 · Piso 3 · Llame al 203-300-0999 antes de visitar.",
      "doc.title.home": "LIFT Academy",
      "doc.title.about": "Nosotros — LIFT Academy",
      "doc.title.services": "Servicios — LIFT Academy",
      "doc.title.contact": "Contacto — LIFT Academy",
      "doc.title.register": "Registro — LIFT Academy",
    },
  };

  const STORAGE_KEY = "lift-lang";

  function getLang() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "es" || stored === "en") return stored;
    return "es";
  }

  function setLang(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === "es" ? "es" : "en";
    applyStrings(lang);
    document.querySelectorAll(".lang-toggle button").forEach((btn) => {
      btn.setAttribute(
        "aria-pressed",
        btn.dataset.lang === lang ? "true" : "false"
      );
    });
  }

  function applyStrings(lang) {
    const t = STRINGS[lang] || STRINGS.en;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && t[key] != null) el.textContent = t[key];
    });
    const meta = document.querySelector('meta[name="description"]');
    if (meta && t["meta.desc"]) meta.setAttribute("content", t["meta.desc"]);
    const page = document.body && document.body.dataset.page;
    if (page && t[`doc.title.${page}`])
      document.title = t[`doc.title.${page}`];
  }

  function initNav() {
    const toggle = document.querySelector(".nav-toggle");
    const mobile = document.querySelector(".nav-mobile");
    if (!toggle || !mobile) return;

    toggle.addEventListener("click", () => {
      const open = mobile.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });

    mobile.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mobile.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initLang() {
    document.querySelectorAll(".lang-toggle button").forEach((btn) => {
      btn.addEventListener("click", () => setLang(btn.dataset.lang));
    });
    setLang(getLang());
  }

  document.addEventListener("DOMContentLoaded", () => {
    initNav();
    initLang();
  });
})();
