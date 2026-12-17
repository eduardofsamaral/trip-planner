(() => {
  const element = document.getElementById("trip-map");
  if (!element || typeof L === "undefined") return;

  let config;
  try {
    config = JSON.parse(element.dataset.map);
  } catch (_) {
    return;
  }

  if (!config || typeof config !== "object") return;

  const points = Array.isArray(config.points) ? config.points : [];
  if (!points.length) return;

  const map = L.map(element, { scrollWheelZoom: false, zoomControl: true });
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  const theme = getComputedStyle(element);
  const themeColor = token => theme.getPropertyValue(token).trim();
  const mapColors = {
    route: themeColor("--theme-map-route"),
    marker: themeColor("--theme-map-marker"),
    markerFill: themeColor("--theme-map-marker-fill"),
    optionalMarker: themeColor("--theme-map-optional-marker"),
    optionalMarkerFill: themeColor("--theme-map-optional-marker-fill")
  };

  const route = config.route || points.filter(point => !point.optional).map(point => [point.lat, point.lon]);
  if (route.length > 1) {
    L.polyline(route, {
      color: mapColors.route,
      weight: 4,
      opacity: 0.82
    }).addTo(map);
  }

  points.forEach(point => {
    const marker = L.circleMarker([point.lat, point.lon], {
      radius: point.optional ? 7 : 9,
      color: point.optional ? mapColors.optionalMarker : mapColors.marker,
      weight: 2,
      fillColor: point.optional ? mapColors.optionalMarkerFill : mapColors.markerFill,
      fillOpacity: 1,
      dashArray: point.optional ? "3 3" : null
    }).addTo(map);
    const title = document.createElement("strong");
    title.textContent = point.name;
    const detail = document.createElement("span");
    detail.textContent = point.note || (point.optional ? "Parada opcional" : "");
    const popup = document.createElement("div");
    popup.append(title, document.createElement("br"), detail);
    marker.bindPopup(popup);
  });

  map.fitBounds(points.map(point => [point.lat, point.lon]), { padding: [28, 28] });
  element.querySelector(".trip-map__fallback")?.remove();
  window.setTimeout(() => map.invalidateSize(), 0);
})();
