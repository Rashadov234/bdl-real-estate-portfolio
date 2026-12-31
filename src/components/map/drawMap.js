import { getGovernorateColor } from '../../constants/colors.js';
import { IS_ARABIC, placeName } from '../../i18n/language.js';
import { clamp } from '../../utils/clamp.js';
import { getDistrictColor } from './districtShading.js';
import { mapToCanvas } from './mapCamera.js';

const LABEL_FONT = '700 14px Cairo, sans-serif';
const LABEL_HEIGHT = 38;
const LABEL_PADDING = 16;
const MAX_DISTRICT_LABELS = 7;

// Moves governorate labels off small or crowded places.
// `side` puts the label beside the governorate, `gap` pixels away from its centre.
const GOVERNORATE_LABEL_PLACEMENT = {
  north: {},
  'mount-lebanon': { shiftX: 8 },
  beirut: { side: 'left', gap: 16 },
  bekaa: { shiftX: 24, shiftY: -34 },
  south: { side: 'left', gap: 10 },
  nabatieh: { side: 'right', gap: 4 },
};

/** Resizes the canvas for sharp screens and clears it. */
function prepareCanvas(canvas, { width, height }) {
  const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.round(width * pixelRatio);
  canvas.height = Math.round(height * pixelRatio);
  return { context: canvas.getContext('2d'), pixelRatio };
}

function getCenter(bounds) {
  return { x: bounds.x + bounds.width / 2, y: bounds.y + bounds.height / 2 };
}

function getLabelWidth(context, name, value) {
  const textWidth = Math.max(context.measureText(name).width, context.measureText(value).width);
  return textWidth + LABEL_PADDING;
}

/** Draws a two-line label. `centerX` is its middle and `bottom` its lower edge. */
function drawLabel(context, { name, value, centerX, bottom, width, borderColor, isDark }) {
  context.fillStyle = isDark ? '#0c1828' : '#fff';
  context.beginPath();
  context.roundRect(centerX - width / 2, bottom - LABEL_HEIGHT - 1, width, LABEL_HEIGHT, 8);
  context.fill();

  if (borderColor) {
    context.strokeStyle = borderColor;
    context.lineWidth = 2;
    context.stroke();
  }

  context.fillStyle = isDark ? '#e6eef7' : '#1e3a5f';
  context.fillText(name, centerX, bottom - 23);
  context.fillText(value, centerX, bottom - 7);
}

function keepLabelInside({ centerX, bottom, width }, canvasSize) {
  return {
    centerX: clamp(centerX, width / 2 + 2, canvasSize.width - width / 2 - 2),
    bottom: clamp(bottom, LABEL_HEIGHT + 2, canvasSize.height - 2),
  };
}

function drawDistricts(context, { shapes, measure, selection, hoveredShape, camera, isDark }) {
  const isCountryView = !selection.governorateId;
  context.lineJoin = 'round';

  shapes.forEach((shape) => {
    let isFaded;
    if (isCountryView) {
      // Hovering one governorate fades the others.
      isFaded = hoveredShape && shape.governorateId !== hoveredShape.governorateId;
    } else {
      isFaded =
        shape.governorateId !== selection.governorateId ||
        (selection.districtId && shape.districtId !== selection.districtId);
    }

    context.globalAlpha = isFaded ? (isCountryView ? 0.55 : 0.3) : 1;
    context.fillStyle = isCountryView
      ? getGovernorateColor(shape.governorateId, isDark)
      : getDistrictColor(measure.getValue(shape.records), measure, isDark);
    context.fill(shape.canvasPath);

    context.strokeStyle = isDark ? '#13253d' : '#fff';
    context.lineWidth = (isCountryView ? 0.7 : 1.5) / camera.zoom;
    context.stroke(shape.canvasPath);
  });

  context.globalAlpha = 1;

  if (!isCountryView && hoveredShape?.districtId) {
    context.strokeStyle = isDark ? '#fff' : '#1e3a5f';
    context.lineWidth = 2.5 / camera.zoom;
    context.stroke(hoveredShape.canvasPath);
  }
}

function drawGovernorateLabels(context, options) {
  const { portfolio, measure, camera, canvasSize, isDark } = options;

  portfolio.governorates.forEach((governorate) => {
    // Centre of the governorate: the average of its districts, larger ones counting more.
    let totalWeight = 0;
    let weightedX = 0;
    let weightedY = 0;
    portfolio.districtShapes
      .filter((shape) => shape.governorateId === governorate.id)
      .forEach((shape) => {
        const weight = shape.bounds.width * shape.bounds.height;
        const center = mapToCanvas(getCenter(shape.bounds), camera, canvasSize);
        totalWeight += weight;
        weightedX += center.x * weight;
        weightedY += center.y * weight;
      });

    const records = portfolio.records.filter((r) => r.governorateId === governorate.id);
    const value = measure.formatOnMap(measure.getValue(records));
    const width = getLabelWidth(context, placeName(governorate), value);

    const { side, gap = 0, shiftX = 0, shiftY = 0 } = GOVERNORATE_LABEL_PLACEMENT[governorate.id];
    let offsetX = shiftX;
    if (side === 'left') offsetX = -width / 2 - gap;
    if (side === 'right') offsetX = width / 2 + gap;

    const position = keepLabelInside(
      {
        centerX: weightedX / totalWeight + offsetX,
        bottom: weightedY / totalWeight + LABEL_HEIGHT / 2 + shiftY,
        width,
      },
      canvasSize,
    );

    drawLabel(context, {
      name: placeName(governorate),
      value,
      width,
      ...position,
      borderColor: getGovernorateColor(governorate.id, isDark),
      isDark,
    });
  });
}

function drawDistrictLabels(context, options) {
  const { portfolio, measure, selection, camera, canvasSize, isDark } = options;

  const labelledShapes = portfolio.districtShapes
    .filter(
      (shape) =>
        shape.districtId &&
        shape.governorateId === selection.governorateId &&
        (!selection.districtId || shape.districtId === selection.districtId) &&
        measure.getValue(shape.records) > 0,
    )
    .sort((a, b) => measure.getValue(b.records) - measure.getValue(a.records))
    .slice(0, MAX_DISTRICT_LABELS);

  const drawnLabels = [];

  labelledShapes.forEach((shape) => {
    const center = mapToCanvas(getCenter(shape.bounds), camera, canvasSize);
    const value = measure.formatOnMap(measure.getValue(shape.records));
    const width = getLabelWidth(context, placeName(shape), value);
    const centerX = clamp(center.x, width / 2 + 2, canvasSize.width - width / 2 - 2);
    let bottom = center.y + LABEL_HEIGHT / 2;

    const overlapsAnotherLabel = () =>
      drawnLabels.some(
        (label) =>
          Math.abs(label.centerX - centerX) < (label.width + width) / 2 &&
          Math.abs(label.bottom - bottom) < LABEL_HEIGHT + 3,
      );
    while (overlapsAnotherLabel()) bottom += 6;

    // Pushed too far from its district: leave it out, the list still has the figure.
    if (bottom - center.y > 50) return;

    const label = { width, ...keepLabelInside({ centerX, bottom, width }, canvasSize) };
    drawnLabels.push(label);
    drawLabel(context, { name: placeName(shape), value, ...label, isDark });
  });
}

/**
 * Draws the whole map.
 *
 * options: { portfolio, measure, selection, hoveredShape, camera, canvasSize, isDark }
 */
export function drawMap(canvas, options) {
  const { portfolio, selection, camera, canvasSize } = options;
  const { context, pixelRatio } = prepareCanvas(canvas, canvasSize);

  // Districts are drawn in map coordinates.
  const scale = pixelRatio * camera.zoom;
  context.setTransform(
    scale,
    0,
    0,
    scale,
    pixelRatio * (canvasSize.width / 2 - camera.x * camera.zoom),
    pixelRatio * (canvasSize.height / 2 - camera.y * camera.zoom),
  );
  drawDistricts(context, { ...options, shapes: portfolio.districtShapes });

  // Labels are drawn in screen pixels, so that they keep one size at any zoom.
  context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  context.textAlign = 'center';
  context.direction = IS_ARABIC ? 'rtl' : 'ltr';
  context.font = LABEL_FONT;
  if (selection.governorateId) drawDistrictLabels(context, options);
  else drawGovernorateLabels(context, options);
}
