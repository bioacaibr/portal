(() => {
  const galleries = {
    "bio-social": [
      "biosocial_logo.jpeg",
      "biosocial_13.jpeg",
      "biosocial_12.jpeg",
      "biosocial_11.jpeg",
      "biosocial_10.jpeg",
      "biosocial_9.jpeg",
      "biosocial_8.jpeg",
      "biosocial_7.jpeg",
      "biosocial_6.jpeg",
      "biosocial_5.jpeg",
      "biosocial_4.jpeg",
      "biosocial_3.jpeg",
      "biosocial_2.jpeg",
      "biosocial.jpeg",
    ],
    "morar-bem": [
      "morarbem_4.jpeg",
      "morarbem_3.jpeg",
      "morarbem_2.jpeg",
      "morarbem_1.jpeg",
      "morarbem.jpeg",
      "Logo_morar_bem.jpeg",
    ],
    "choveu-rocado": [
      "logo_choveu.jpg",
      "choveu_6.jpeg",
      "choveu_5.jpeg",
      "choveu_4.jpeg",
      "choveu_3.jpeg",
      "choveu_2.jpeg",
      "choveu_1.jpeg",
      "choveu_0.jpeg",
      "choveu.jpeg",
    ],
    "compartilhando-sonhos": [
      "sonhos_4.jpeg",
      "sonhos_3.jpeg",
      "sonhos_2.jpeg",
      "sonhos_1.jpeg",
      "sonhos.jpeg",
      "Logo_sonhos.jpg",
    ],
    "judo-floresta": [
      "Logo_judo.jpg",
      "judo_3.jpeg",
      "judo_2.jpeg",
      "judo_1.jpeg",
      "judo.jpeg",
    ],
    atletas: [
      "talentos_5.jpeg",
      "talentos_4.jpeg",
      "talentos_3.jpeg",
      "talentos_2.jpeg",
      "talentos_1.jpeg",
      "talentos_0.jpeg",
      "talentos.jpeg",
      "Logo_talento.jpg",
    ],
    "bio-recicla": [
      "recicla_3.jpeg",
      "recicla_2.jpg",
      "recicla_2.jpeg",
      "recicla_1.jpg",
      "recicla_1.jpeg",
      "recicla_0.jpg",
      "recicla_0.jpeg",
      "Logo_recicla.jpg",
    ],
    "bioacai-diversidade": ["Saporama.png", "logo_divercidade.jpeg"],
  };

  const translations = {
    pt: {
      label: "Carrossel de fotos do projeto",
      previous: "Foto anterior",
      next: "Próxima foto",
      photo: "Foto",
      of: "de",
    },
    en: {
      label: "Project photo carousel",
      previous: "Previous photo",
      next: "Next photo",
      photo: "Photo",
      of: "of",
    },
    es: {
      label: "Carrusel de fotos del proyecto",
      previous: "Foto anterior",
      next: "Foto siguiente",
      photo: "Foto",
      of: "de",
    },
    fr: {
      label: "Carrousel de photos du projet",
      previous: "Photo précédente",
      next: "Photo suivante",
      photo: "Photo",
      of: "sur",
    },
    de: {
      label: "Projekt-Fotogalerie",
      previous: "Vorheriges Foto",
      next: "Nächstes Foto",
      photo: "Foto",
      of: "von",
    },
    "zh-CN": {
      label: "项目照片轮播",
      previous: "上一张照片",
      next: "下一张照片",
      photo: "照片",
      of: "/",
    },
    ja: {
      label: "プロジェクト写真ギャラリー",
      previous: "前の写真",
      next: "次の写真",
      photo: "写真",
      of: "/",
    },
    ar: {
      label: "معرض صور المشروع",
      previous: "الصورة السابقة",
      next: "الصورة التالية",
      photo: "الصورة",
      of: "من",
    },
  };

  const lang = document.documentElement.lang;
  const locale = lang.split("-")[0];
  const text = translations[lang] || translations[locale] || translations.pt;
  const projectId = new URLSearchParams(location.search).get("id");
  const normalizedId = projectId === "plante-uma-semente" ? "bioacai-diversidade" : projectId;
  const photos = galleries[normalizedId];
  const root = document.getElementById("project-root");

  if (!photos || !root) return;

  const addGallery = () => {
    if (root.querySelector(".project-gallery")) return true;

    const historySection = Array.from(root.querySelectorAll("section.soft")).find((section) =>
      section.querySelector('a[href*="acervo"]'),
    );
    const heading = historySection?.querySelector("h2");
    if (!historySection || !heading) return false;

    let activeIndex = 0;
    const gallery = document.createElement("div");
    const figure = document.createElement("figure");
    const image = document.createElement("img");
    const caption = document.createElement("figcaption");
    const controls = document.createElement("div");
    const previous = document.createElement("button");
    const next = document.createElement("button");
    const projectTitle = root.querySelector(".project-hero h1")?.textContent.trim() || "";

    gallery.className = "project-gallery";
    gallery.setAttribute("role", "region");
    gallery.setAttribute("aria-label", text.label);
    gallery.setAttribute("tabindex", "0");
    figure.className = "project-gallery-figure";
    image.className = "project-gallery-image";
    image.loading = "lazy";
    image.decoding = "async";
    caption.className = "project-gallery-caption";
    caption.setAttribute("aria-live", "polite");
    controls.className = "project-gallery-controls";
    previous.type = "button";
    previous.className = "btn secondary";
    previous.setAttribute("aria-label", text.previous);
    previous.textContent = "←";
    next.type = "button";
    next.className = "btn secondary";
    next.setAttribute("aria-label", text.next);
    next.textContent = "→";

    const showPhoto = (index) => {
      activeIndex = (index + photos.length) % photos.length;
      image.src = `../assets/project-gallery/${normalizedId}/${photos[activeIndex]}`;
      image.alt = `${projectTitle} — ${text.photo.toLowerCase()} ${activeIndex + 1}`;
      caption.textContent = `${text.photo} ${activeIndex + 1} ${text.of} ${photos.length}`;
    };

    previous.addEventListener("click", () => showPhoto(activeIndex - 1));
    next.addEventListener("click", () => showPhoto(activeIndex + 1));
    gallery.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") showPhoto(activeIndex - 1);
      if (event.key === "ArrowRight") showPhoto(activeIndex + 1);
    });

    showPhoto(0);
    figure.append(image, caption);
    controls.append(previous, next);
    gallery.append(figure, controls);
    heading.after(gallery);
    return true;
  };

  if (!addGallery()) {
    const observer = new MutationObserver(() => {
      if (addGallery()) observer.disconnect();
    });
    observer.observe(root, { childList: true, subtree: true });
  }
})();
