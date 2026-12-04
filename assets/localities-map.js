(() => {
  const translations = {
    pt: {
      legend: "Localidades",
      instructions: "Selecione uma localidade para centralizar o mapa.",
      coordinates: "Coordenadas",
      mapLabel: "Mapa das localidades de atuação no Amapá",
      mapError: "Não foi possível carregar o mapa. Verifique a conexão com a internet.",
    },
    en: {
      legend: "Localities",
      instructions: "Select a locality to center the map.",
      coordinates: "Coordinates",
      mapLabel: "Map of operating localities in Amapá",
      mapError: "The map could not be loaded. Check your internet connection.",
    },
    es: {
      legend: "Localidades",
      instructions: "Seleccione una localidad para centrar el mapa.",
      coordinates: "Coordenadas",
      mapLabel: "Mapa de las localidades de actuación en Amapá",
      mapError: "No se pudo cargar el mapa. Compruebe su conexión a internet.",
    },
    fr: {
      legend: "Localités",
      instructions: "Sélectionnez une localité pour centrer la carte.",
      coordinates: "Coordonnées",
      mapLabel: "Carte des localités d’intervention en Amapá",
      mapError: "La carte n’a pas pu être chargée. Vérifiez votre connexion Internet.",
    },
    de: {
      legend: "Orte",
      instructions: "Wählen Sie einen Ort aus, um die Karte darauf auszurichten.",
      coordinates: "Koordinaten",
      mapLabel: "Karte der Einsatzorte in Amapá",
      mapError: "Die Karte konnte nicht geladen werden. Prüfen Sie Ihre Internetverbindung.",
    },
    "zh-CN": {
      legend: "地点",
      instructions: "选择一个地点以将地图移至该位置。",
      coordinates: "坐标",
      mapLabel: "阿马帕州项目地点地图",
      mapError: "无法加载地图。请检查网络连接。",
    },
    ja: {
      legend: "地域",
      instructions: "地域を選択すると、地図がその場所へ移動します。",
      coordinates: "座標",
      mapLabel: "アマパー州の活動地域マップ",
      mapError: "地図を読み込めませんでした。インターネット接続を確認してください。",
    },
    ar: {
      legend: "المواقع",
      instructions: "اختر موقعًا لتوسيط الخريطة عليه.",
      coordinates: "الإحداثيات",
      mapLabel: "خريطة مواقع العمل في أمابا",
      mapError: "تعذر تحميل الخريطة. تحقق من اتصالك بالإنترنت.",
    },
  };

  const localities = [
    { name: "CAMAIPI/CAFEZAL", lat: 0.18935833, lon: -51.66886944, color: "#d7191c" },
    { name: "PEDRA BRANCA", lat: 0.7485, lon: -52.0852, color: "#2166ac" },
    { name: "PERIMETRAL NORTE", lat: 1.03306944, lon: -52.25869722, color: "#1a9641" },
    { name: "SERRA DO NAVIO", lat: 0.95398889, lon: -51.92071944, color: "#984ea3" },
    { name: "FOZ DO RIO MAZAGÃO VELHO", lat: -0.27434167, lon: -51.38445, color: "#ff7f00" },
    { name: "FURO DO MARACÁ", lat: -0.49154167, lon: -51.57267778, color: "#00a6a6" },
    { name: "BAILIQUE", lat: 0.84470833, lon: -50.15485833, color: "#e7298a" },
    { name: "BEIRA AMAZONAS", lat: -0.27919722, lon: -50.7436, color: "#a6761d" },
    { name: "ARARAMÃ", lat: -0.3973, lon: -50.3042, color: "#4d4d4d" },
    { name: "BAIANO", lat: -0.23765833, lon: -50.85320833, color: "#66a61e" },
    { name: "ILHA DO MEIO", lat: -0.37536944, lon: -50.07756944, color: "#7570b3" },
    { name: "MANIVA", lat: -0.29908889, lon: -51.23271944, color: "#e6ab02" },
  ];

  const language = document.documentElement.lang.split("-")[0];
  const text = translations[document.documentElement.lang] || translations[language] || translations.pt;
  const mapElement = document.getElementById("locations-map");
  const listElement = document.getElementById("locations-list");
  const errorElement = document.getElementById("locations-map-error");

  if (!mapElement || !listElement) return;

  mapElement.setAttribute("aria-label", text.mapLabel);
  document.getElementById("locations-legend-title").textContent = text.legend;
  document.getElementById("locations-instructions").textContent = text.instructions;

  const formatCoordinates = ({ lat, lon }) => `${lat.toFixed(6)}, ${lon.toFixed(6)}`;
  const flagSvg = (color) => `
    <svg aria-hidden="true" focusable="false" viewBox="0 0 32 36">
      <path d="M7 33V3" fill="none" stroke="#202020" stroke-width="3" stroke-linecap="round"/>
      <path d="M8.5 4.5h19l-5.2 6 5.2 6h-19z" fill="${color}" stroke="#202020" stroke-width="2" stroke-linejoin="round"/>
    </svg>`;

  const items = localities.map((locality) => {
    const item = document.createElement("li");
    const button = document.createElement("button");
    const icon = document.createElement("span");
    const copy = document.createElement("span");
    const name = document.createElement("strong");
    const coordinates = document.createElement("small");

    button.type = "button";
    button.className = "location-button";
    button.setAttribute("aria-label", `${locality.name}. ${text.coordinates}: ${formatCoordinates(locality)}`);
    icon.className = "location-flag";
    icon.innerHTML = flagSvg(locality.color);
    copy.className = "location-copy";
    name.textContent = locality.name;
    coordinates.textContent = `${text.coordinates}: ${formatCoordinates(locality)}`;
    copy.append(name, coordinates);
    button.append(icon, copy);
    item.append(button);
    listElement.append(item);

    return { locality, button };
  });

  if (!window.L) {
    errorElement.textContent = text.mapError;
    return;
  }

  const map = L.map(mapElement, { scrollWheelZoom: false });
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19,
  }).addTo(map);

  const bounds = [];
  items.forEach(({ locality, button }) => {
    const point = [locality.lat, locality.lon];
    const marker = L.marker(point, {
      icon: L.divIcon({
        className: "location-marker",
        html: flagSvg(locality.color),
        iconSize: [32, 36],
        iconAnchor: [7, 33],
        popupAnchor: [9, -29],
      }),
    }).addTo(map);

    const popup = document.createElement("div");
    const popupName = document.createElement("strong");
    const popupCoordinates = document.createElement("span");
    popupName.textContent = locality.name;
    popupCoordinates.textContent = `${text.coordinates}: ${formatCoordinates(locality)}`;
    popup.append(popupName, document.createElement("br"), popupCoordinates);
    marker.bindPopup(popup);
    bounds.push(point);

    button.addEventListener("click", () => {
      map.flyTo(point, Math.max(map.getZoom(), 12), { duration: 1.2 });
      map.once("moveend", () => marker.openPopup());
    });
  });

  map.fitBounds(bounds, { padding: [24, 24], maxZoom: 9 });
})();
