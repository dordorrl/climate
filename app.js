(() => {
  const periods = [
    { label: "1981–1990", en: "1981–1990" },
    { label: "1991–2000", en: "1991–2000" },
    { label: "2001–2010", en: "2001–2010" },
    { label: "2011–2020", en: "2011–2020" },
    { label: "2021–2025", en: "2021–2025" }
  ];

  // Demonstration points only. Replace with classified NASA-derived grid data.
  const demoPoints = [
    { name: "Singapore", lat: 1.35, lng: 103.82, code: "Af", group: "tropical", color: "#2dbb8b", desc: "Tropical rainforest / 열대우림" },
    { name: "Cairo", lat: 30.04, lng: 31.24, code: "BWh", group: "arid", color: "#e7b65a", desc: "Hot desert / 사막" },
    { name: "London", lat: 51.5, lng: -0.12, code: "Cfb", group: "temperate", color: "#4d9fe5", desc: "Oceanic / 서안 해양성" },
    { name: "Seoul", lat: 37.56, lng: 126.98, code: "Dwa", group: "continental", color: "#8c83d9", desc: "Monsoon-influenced humid continental / 냉대 동계 건조" },
    { name: "McMurdo", lat: -77.84, lng: 166.69, code: "EF", group: "polar", color: "#d6e9f5", desc: "Ice cap / 빙설" },
    { name: "Manaus", lat: -3.12, lng: -60.02, code: "Af", group: "tropical", color: "#2dbb8b", desc: "Tropical rainforest / 열대우림" },
    { name: "Phoenix", lat: 33.45, lng: -112.07, code: "BWh", group: "arid", color: "#e7b65a", desc: "Hot desert / 사막" },
    { name: "Paris", lat: 48.86, lng: 2.35, code: "Cfb", group: "temperate", color: "#4d9fe5", desc: "Oceanic / 서안 해양성" }
  ];

  const translations = {
    ko: {
      navExplore:"탐색", navMethod:"연구 방법", navAbout:"프로젝트 소개", prototype:"프로토타입",
      eyebrow:"NASA 기후 데이터 기반 탐구 프로젝트", heroLine1:"지구의 기후는", heroLine2:"어떻게 변화하고 있을까?",
      heroDesc:"시간의 흐름에 따른 세계 기후대의 분포를 탐색하고, 기온과 강수량 데이터로 지구 시스템의 변화를 살펴봅니다.",
      sectionKicker:"INTERACTIVE EXPLORER", explorerTitle:"세계 기후 탐색기", globe:"3D 지구본", flatMap:"2D 세계지도",
      timeControl:"시간 설정", decadeAverage:"기간 평균", mapLayer:"지도 범례", layerNote:"기후 유형별 색상 범례입니다. 실제 격자 데이터는 추후 연결합니다.",
      tropical:"열대", arid:"건조", temperate:"온대", continental:"냉대", polar:"한대", selectedLocation:"선택 지역",
      selectPrompt:"지도에서 위치를 선택하세요", selectHint:"선택한 위치의 예시 기후 정보를 표시합니다.",
      demoWarning:"현재 표식은 기능 확인용 예시이며 NASA 분석 결과가 아닙니다.", globalClimate:"전 지구 기후 분포",
      globeHint:"드래그하여 회전 · 스크롤하여 확대", sourcePlaceholder:"데이터 연결 예정 — NASA MERRA-2 / POWER",
      methodTitle:"데이터에서 기후 지도로", step1Title:"데이터 수집", step1Desc:"NASA의 월별 기온·강수량 자료를 수집합니다.",
      step2Title:"기후 분류", step2Desc:"동일한 쾨펜–가이거 기준을 각 기간에 적용합니다.",
      step3Title:"공간 시각화", step3Desc:"격자 데이터를 지도 레이어로 변환합니다.",
      step4Title:"변화 비교", step4Desc:"시대별 기후대 이동과 면적 변화를 분석합니다.",
      aboutTitle:"지구 시스템을 데이터로 읽다", aboutDesc:"이 프로젝트는 통합사회 심화탐구를 위해 제작하는 교육용 시각화 프로토타입입니다. 실제 분석 결과를 공개할 때는 자료 출처, 기간, 공간 해상도, 분류 기준과 한계를 함께 기록합니다.",
      locationCode:"예시 분류", period:"선택 기간"
    },
    en: {
      navExplore:"Explore", navMethod:"Method", navAbout:"About", prototype:"PROTOTYPE",
      eyebrow:"A CLIMATE DATA RESEARCH PROJECT", heroLine1:"How is Earth's climate", heroLine2:"changing over time?",
      heroDesc:"Explore the distribution of global climate zones and investigate changes in the Earth system through temperature and precipitation data.",
      sectionKicker:"INTERACTIVE EXPLORER", explorerTitle:"Global Climate Explorer", globe:"3D Globe", flatMap:"2D World Map",
      timeControl:"TIME PERIOD", decadeAverage:"PERIOD AVERAGE", mapLayer:"MAP LEGEND", layerNote:"Color key for climate groups. Classified grid data will be connected later.",
      tropical:"Tropical", arid:"Arid", temperate:"Temperate", continental:"Continental", polar:"Polar", selectedLocation:"SELECTED LOCATION",
      selectPrompt:"Select a location on the map", selectHint:"Example climate information will appear here.",
      demoWarning:"Markers are illustrative examples for testing. They are not NASA-derived analysis results.", globalClimate:"GLOBAL CLIMATE DISTRIBUTION",
      globeHint:"Drag to rotate · Scroll to zoom", sourcePlaceholder:"DATA CONNECTION PLANNED — NASA MERRA-2 / POWER",
      methodTitle:"From data to climate maps", step1Title:"Data collection", step1Desc:"Collect monthly temperature and precipitation data from NASA.",
      step2Title:"Climate classification", step2Desc:"Apply the same Köppen–Geiger rules to each period.",
      step3Title:"Spatial visualization", step3Desc:"Convert gridded data into map layers.",
      step4Title:"Change analysis", step4Desc:"Analyze shifts in climate zones and changes in area.",
      aboutTitle:"Reading Earth systems through data", aboutDesc:"This educational visualization prototype is being developed for a social studies research project. Published results should document data sources, periods, spatial resolution, classification rules, and limitations.",
      locationCode:"Illustrative class", period:"Selected period"
    }
  };

  let language = "ko";
  let activeView = "globe";
  let selectedPoint = null;
  let globeInstance = null;
  let leafletMap = null;
  let leafletLayer = null;

  const $ = (id) => document.getElementById(id);
  const slider = $("periodSlider");

  function applyLanguage() {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.dataset.i18n;
      if (translations[language][key]) el.textContent = translations[language][key];
    });
    $("langToggle").textContent = language === "ko" ? "EN" : "KO";
    $("periodLabel").textContent = periods[Number(slider.value)][language];
    if (selectedPoint) showPoint(selectedPoint);
    if (leafletLayer) leafletLayer.eachLayer(layer => {
      if (layer.getPopup()) layer.setPopupContent(popupText(layer.feature.properties.point));
    });
  }

  function popupText(point) {
    return `<strong>${point.name}</strong><br>${point.code} · ${point.desc}`;
  }

  function showPoint(point) {
    selectedPoint = point;
    const title = language === "ko" ? "선택 위치" : "Selected location";
    const klass = language === "ko" ? "예시 기후 코드" : "Illustrative climate code";
    $("locationInfo").innerHTML = `<strong>${point.name}</strong><p>${klass}: <b>${point.code}</b><br>${point.desc}<br>${language === "ko" ? "기간" : "Period"}: ${periods[Number(slider.value)][language]}</p>`;
  }

  function initGlobe() {
    const host = $("globeViz");
    if (typeof Globe !== "function") {
      host.innerHTML = '<div class="load-error">3D globe library could not be loaded. Check your internet connection.</div>';
      return;
    }
    globeInstance = Globe()(host)
      .backgroundColor("rgba(0,0,0,0)")
      .showAtmosphere(true)
      .atmosphereColor("#3a9ed8")
      .atmosphereAltitude(0.18)
      .globeImageUrl("https://unpkg.com/three-globe/example/img/earth-blue-marble.jpg")
      .bumpImageUrl("https://unpkg.com/three-globe/example/img/earth-topology.png")
      .pointsData(demoPoints)
      .pointLat(d => d.lat)
      .pointLng(d => d.lng)
      .pointColor(d => d.color)
      .pointAltitude(0.025)
      .pointRadius(0.42)
      .pointResolution(12)
      .pointLabel(d => `${d.name} · ${d.code}`)
      .onPointClick(point => showPoint(point));
    globeInstance.controls().autoRotate = true;
    globeInstance.controls().autoRotateSpeed = 0.35;
  }

  function initLeaflet() {
    if (!window.L) {
      $("leafletMap").innerHTML = '<div class="load-error">2D map library could not be loaded. Check your internet connection.</div>';
      return;
    }
    leafletMap = L.map("leafletMap", { worldCopyJump: true, minZoom: 2 }).setView([20, 0], 2);
    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: "abcd", maxZoom: 19
    }).addTo(leafletMap);
    leafletLayer = L.geoJSON({
      type: "FeatureCollection",
      features: demoPoints.map(p => ({
        type: "Feature", geometry: { type: "Point", coordinates: [p.lng, p.lat] },
        properties: { point: p }
      }))
    }, {
      pointToLayer: (feature, latlng) => L.circleMarker(latlng, {
        radius: 7, color: feature.properties.point.color, fillColor: feature.properties.point.color,
        fillOpacity: .9, weight: 1.5
      }),
      onEachFeature: (feature, layer) => {
        const point = feature.properties.point;
        layer.bindPopup(popupText(point));
        layer.on("click", () => showPoint(point));
      }
    }).addTo(leafletMap);
  }

  function setView(view) {
    activeView = view;
    document.querySelectorAll(".view-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.view === view));
    $("globeView").classList.toggle("active", view === "globe");
    $("flatView").classList.toggle("active", view === "map");
    $("viewLabel").textContent = view === "globe" ? "3D / GLOBE" : "2D / MAP";
    if (view === "map" && leafletMap) setTimeout(() => leafletMap.invalidateSize(), 100);
  }

  slider.addEventListener("input", () => {
    $("periodLabel").textContent = periods[Number(slider.value)][language];
    if (selectedPoint) showPoint(selectedPoint);
  });
  $("langToggle").addEventListener("click", () => {
    language = language === "ko" ? "en" : "ko";
    applyLanguage();
  });
  document.querySelectorAll(".view-btn").forEach(btn => btn.addEventListener("click", () => setView(btn.dataset.view)));

  applyLanguage();
  initGlobe();
  initLeaflet();
})(); 
