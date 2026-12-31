import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useElementWidth } from '../../hooks/useElementWidth.js';
import { clamp } from '../../utils/clamp.js';
import MapTooltip from './MapTooltip.jsx';
import { drawMap } from './drawMap.js';
import {
  INITIAL_CAMERA,
  canvasToMap,
  getCameraForSelection,
  getMapHeight,
  interpolateCamera,
} from './mapCamera.js';

const ZOOM_DURATION_MS = 300;

function easeInOut(progress) {
  return progress < 0.5 ? 4 * progress ** 3 : 1 - (-2 * progress + 2) ** 3 / 2;
}

/**
 * The map, drawn on a canvas.
 *
 * Without a selected governorate it shows the six governorates. With one, it zooms in and
 * shades that governorate's districts.
 */
export default function LebanonMap({ portfolio, measure, selection, onSelectionChange, isDark }) {
  const canvasRef = useRef(null);
  const cameraRef = useRef(INITIAL_CAMERA);
  const lastWidthRef = useRef(0);

  const [hoveredShape, setHoveredShape] = useState(null);
  const [tooltip, setTooltip] = useState({ isVisible: false });

  const width = useElementWidth(canvasRef);
  const height = getMapHeight(width);

  const draw = useCallback(() => {
    if (!width) return;
    drawMap(canvasRef.current, {
      portfolio,
      measure,
      selection,
      hoveredShape,
      camera: cameraRef.current,
      canvasSize: { width, height },
      isDark,
    });
  }, [portfolio, measure, selection, hoveredShape, width, height, isDark]);

  // The zoom animation always calls the newest version of draw().
  const drawRef = useRef(draw);
  useLayoutEffect(() => {
    drawRef.current = draw;
    draw();
  }, [draw]);

  // Draw again once the Cairo font has loaded, so that the labels use it.
  useEffect(() => {
    document.fonts.ready.then(() => drawRef.current());
  }, []);

  // Move the camera when the selection changes. After a resize it jumps straight there.
  useLayoutEffect(() => {
    if (!width) return undefined;

    const startCamera = cameraRef.current;
    const endCamera = getCameraForSelection(portfolio.districtShapes, selection, { width, height });
    const wasResized = lastWidthRef.current !== width;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    lastWidthRef.current = width;

    if (wasResized || prefersReducedMotion) {
      cameraRef.current = endCamera;
      drawRef.current();
      return undefined;
    }

    const startTime = performance.now();
    let frameId;
    function animate(now) {
      const progress = clamp((now - startTime) / ZOOM_DURATION_MS, 0, 1);
      cameraRef.current = interpolateCamera(startCamera, endCamera, easeInOut(progress));
      drawRef.current();
      if (progress < 1) frameId = requestAnimationFrame(animate);
    }
    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [portfolio, selection, width, height]);

  /** The district outline under the pointer, or null. */
  function findShapeAt(event) {
    const canvas = canvasRef.current;
    const canvasBox = canvas.getBoundingClientRect();
    const point = canvasToMap(
      { x: event.clientX - canvasBox.left, y: event.clientY - canvasBox.top },
      cameraRef.current,
      { width: canvasBox.width, height },
    );

    const context = canvas.getContext('2d');
    context.save();
    context.resetTransform();
    const shape = portfolio.districtShapes.find((candidate) =>
      context.isPointInPath(candidate.canvasPath, point.x, point.y),
    );
    context.restore();
    return shape ?? null;
  }

  function hideTooltip() {
    setTooltip((current) => ({ ...current, isVisible: false }));
  }

  function handlePointerMove(event) {
    const shape = findShapeAt(event);
    setHoveredShape(shape);

    // Touch screens have no hover, so the tooltip is for the mouse only.
    if (shape && event.pointerType === 'mouse') {
      setTooltip({
        isVisible: true,
        shape,
        showsGovernorate: !selection.governorateId,
        x: event.clientX,
        y: event.clientY,
      });
    } else {
      hideTooltip();
    }
  }

  function handlePointerLeave() {
    setHoveredShape(null);
    hideTooltip();
  }

  function handleClick(event) {
    const shape = findShapeAt(event);
    const { governorateId, districtId } = selection;
    hideTooltip();

    // Outside the country: go back up one level.
    if (!shape) {
      if (districtId) onSelectionChange({ governorateId, districtId: null });
      else if (governorateId) onSelectionChange({ governorateId: null, districtId: null });
      return;
    }

    // Another governorate: open it.
    if (shape.governorateId !== governorateId) {
      onSelectionChange({ governorateId: shape.governorateId, districtId: null });
      return;
    }

    // A district of the open governorate: open it, or close it when it is already open.
    // Districts without records have nothing to open.
    if (shape.districtId) {
      const isAlreadyOpen = shape.districtId === districtId;
      onSelectionChange({ governorateId, districtId: isAlreadyOpen ? null : shape.districtId });
    }
  }

  const isClickable = hoveredShape && (!selection.governorateId || hoveredShape.districtId);

  return (
    <>
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Map of Lebanon coloured by governorate, with the chosen measure labelled. The list beside it has the same figures."
        style={{ height, cursor: isClickable ? 'pointer' : 'default' }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={handleClick}
      />
      <MapTooltip portfolio={portfolio} tooltip={tooltip} />
    </>
  );
}
