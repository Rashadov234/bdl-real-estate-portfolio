// The camera says which point of the map is in the middle of the canvas, and the zoom.
// Map coordinates are those of the outlines in district-shapes.json.

const MAX_ZOOM = 2.6;

export const INITIAL_CAMERA = { x: 416, y: 437, zoom: 1 };

export function getMapHeight(canvasWidth) {
  return canvasWidth > 560 ? 600 : 380;
}

function getShapesInView(shapes, { governorateId, districtId }) {
  if (districtId) return shapes.filter((shape) => shape.districtId === districtId);
  if (governorateId) return shapes.filter((shape) => shape.governorateId === governorateId);
  return shapes;
}

/** Camera position that fits the selected governorate, district or all of Lebanon. */
export function getCameraForSelection(shapes, selection, canvasSize) {
  const bounds = getShapesInView(shapes, selection).map((shape) => shape.bounds);
  const left = Math.min(...bounds.map((b) => b.x));
  const right = Math.max(...bounds.map((b) => b.x + b.width));
  const top = Math.min(...bounds.map((b) => b.y));
  const bottom = Math.max(...bounds.map((b) => b.y + b.height));

  // Lebanon may fill nearly the full height; a selection gets more room around it.
  const usedHeight = selection.governorateId ? 0.8 : 0.96;

  return {
    x: (left + right) / 2,
    y: (top + bottom) / 2,
    zoom: Math.min(
      (canvasSize.width * 0.86) / (right - left),
      (canvasSize.height * usedHeight) / (bottom - top),
      MAX_ZOOM,
    ),
  };
}

export function interpolateCamera(from, to, progress) {
  const mix = (a, b) => a + (b - a) * progress;
  return { x: mix(from.x, to.x), y: mix(from.y, to.y), zoom: mix(from.zoom, to.zoom) };
}

export function mapToCanvas(point, camera, canvasSize) {
  return {
    x: (point.x - camera.x) * camera.zoom + canvasSize.width / 2,
    y: (point.y - camera.y) * camera.zoom + canvasSize.height / 2,
  };
}

export function canvasToMap(point, camera, canvasSize) {
  return {
    x: (point.x - canvasSize.width / 2) / camera.zoom + camera.x,
    y: (point.y - canvasSize.height / 2) / camera.zoom + camera.y,
  };
}
