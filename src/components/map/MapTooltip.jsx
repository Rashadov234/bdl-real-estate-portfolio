import { useLayoutEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { clamp } from '../../utils/clamp.js';
import { formatArea, formatNumber } from '../../utils/format.js';
import { sumBuiltArea, sumLandArea } from '../../utils/recordTotals.js';
import './MapTooltip.css';

const DISTANCE_TO_SCREEN_EDGE = 8;

function Totals({ records }) {
  const builtArea = sumBuiltArea(records);
  return (
    <>
      <br />
      {`${formatNumber(records.length)} records`}
      <br />
      {`${formatArea(sumLandArea(records))} of land`}
      {builtArea > 0 && (
        <>
          <br />
          {`${formatNumber(builtArea)} m² built`}
        </>
      )}
    </>
  );
}

function TooltipContent({ portfolio, shape, showsGovernorate }) {
  const governorate = portfolio.governorates.find((g) => g.id === shape.governorateId);

  if (showsGovernorate) {
    return (
      <>
        <b>{governorate.name}</b>
        <Totals records={portfolio.records.filter((r) => r.governorateId === governorate.id)} />
      </>
    );
  }

  if (!shape.districtId) {
    return (
      <>
        <b>{shape.name}</b>
        <br />
        No records
      </>
    );
  }

  return (
    <>
      <b>{shape.name}</b>
      {`, ${governorate.name}`}
      <Totals records={shape.records} />
    </>
  );
}

/**
 * Small box that follows the mouse over the map.
 *
 * tooltip: { isVisible, shape, showsGovernorate, x, y }
 */
export default function MapTooltip({ portfolio, tooltip }) {
  const elementRef = useRef(null);

  // Place it beside the pointer, but never outside the window.
  useLayoutEffect(() => {
    if (!tooltip.isVisible) return;
    const element = elementRef.current;
    const maxLeft = window.innerWidth - element.offsetWidth - DISTANCE_TO_SCREEN_EDGE;
    const maxTop = window.innerHeight - element.offsetHeight - DISTANCE_TO_SCREEN_EDGE;
    element.style.left = `${clamp(tooltip.x + 14, DISTANCE_TO_SCREEN_EDGE, maxLeft)}px`;
    element.style.top = `${clamp(tooltip.y + 16, DISTANCE_TO_SCREEN_EDGE, maxTop)}px`;
  }, [tooltip]);

  // The content stays while the box fades out.
  return createPortal(
    <div
      ref={elementRef}
      className="map-tooltip"
      role="status"
      style={{ opacity: tooltip.isVisible ? 1 : 0 }}
    >
      {tooltip.shape && (
        <TooltipContent
          portfolio={portfolio}
          shape={tooltip.shape}
          showsGovernorate={tooltip.showsGovernorate}
        />
      )}
    </div>,
    document.body,
  );
}
