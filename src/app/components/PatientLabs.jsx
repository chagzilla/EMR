"use client";

import React, { useState } from "react";
import { BiDownArrowAlt } from "react-icons/bi";
import { DetailRow, SummaryCard } from "./SummaryCard";

const UNIT = "mmol/L";
const NORMAL = { low: 7.4, high: 9.6 };

// Only the latest reading comes from the design; earlier ones are sample data.
const readings = [
  { date: "Aug 10, 2022", value: 7.6 },
  { date: "Sep 10, 2022", value: 7.4 },
  { date: "Oct 10, 2022", value: 7.1 },
  { date: "Nov 10, 2022", value: 6.8 },
  { date: "Dec 10, 2022", value: 6.5 },
  { date: "Jan 10, 2023", value: 6.0 },
  { date: "Feb 10, 2023", value: 6.2 },
];
const latest = readings[readings.length - 1];

const WIDTH = 480;
const HEIGHT = 190;
const PLOT = { left: 28, right: 464, top: 12, bottom: 162 };
const DOMAIN = { min: 5, max: 10 };
const TICKS = [6, 8, 10];

const x = (index) =>
  PLOT.left + 12 + (index * (PLOT.right - PLOT.left - 24)) / (readings.length - 1);
const y = (value) =>
  PLOT.bottom -
  ((value - DOMAIN.min) / (DOMAIN.max - DOMAIN.min)) * (PLOT.bottom - PLOT.top);

function HemoglobinChart() {
  const [hovered, setHovered] = useState(null);
  const active = hovered ?? readings.length - 1;

  const handlePointerMove = (event) => {
    const box = event.currentTarget.getBoundingClientRect();
    const pointerX = ((event.clientX - box.left) / box.width) * WIDTH;
    const step = x(1) - x(0);
    const index = Math.round((pointerX - x(0)) / step);
    setHovered(Math.min(readings.length - 1, Math.max(0, index)));
  };

  return (
    <div className="relative max-w-xl">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="block w-full"
        role="img"
        aria-label={`Hemoglobin trend, latest ${latest.value.toFixed(2)} ${UNIT}, below the normal range`}
        onPointerMove={handlePointerMove}
        onPointerLeave={() => setHovered(null)}
      >
        <rect
          x={PLOT.left}
          y={y(NORMAL.high)}
          width={PLOT.right - PLOT.left}
          height={y(NORMAL.low) - y(NORMAL.high)}
          fill="#f1f5f9"
        />
        <text x={PLOT.right - 6} y={y(NORMAL.high) + 14} textAnchor="end" fontSize="11" fill="#4b5563">
          Normal {NORMAL.low}–{NORMAL.high}
        </text>
        {TICKS.map((tick) => (
          <g key={tick}>
            <line x1={PLOT.left} x2={PLOT.right} y1={y(tick)} y2={y(tick)} stroke="#e5e7eb" />
            <text x={PLOT.left - 6} y={y(tick) + 4} textAnchor="end" fontSize="11" fill="#6b7280">
              {tick}
            </text>
          </g>
        ))}
        {readings.map(({ date }, index) => (
          <text key={date} x={x(index)} y={HEIGHT - 10} textAnchor="middle" fontSize="11" fill="#6b7280">
            {date.slice(0, 3)}
          </text>
        ))}
        {hovered !== null && (
          <line x1={x(hovered)} x2={x(hovered)} y1={PLOT.top} y2={PLOT.bottom} stroke="#9ca3af" />
        )}
        <polyline
          points={readings.map(({ value }, index) => `${x(index)},${y(value)}`).join(" ")}
          fill="none"
          stroke="#0f766e"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <circle
          cx={x(active)}
          cy={y(readings[active].value)}
          r="5"
          fill="#0f766e"
          stroke="#ffffff"
          strokeWidth="2"
        />
      </svg>
      {hovered !== null && (
        <div
          className="pointer-events-none absolute top-0 whitespace-nowrap rounded-md bg-white px-2 py-1 shadow-md"
          style={{
            left: `${(x(hovered) / WIDTH) * 100}%`,
            transform:
              hovered > readings.length / 2
                ? "translateX(calc(-100% - 8px))"
                : "translateX(8px)",
          }}
        >
          <p className="font-semibold text-gray-600">
            {readings[hovered].value.toFixed(2)} {UNIT}
          </p>
          <p className="text-gray-500">{readings[hovered].date}</p>
        </div>
      )}
    </div>
  );
}

export default function PatientLabs() {
  return (
    <div className="grid gap-3 grid-cols-1 xl:grid-cols-3">
      <div className="xl:col-span-2">
        <SummaryCard title="Hemoglobin" badge={null}>
          <div className="flex flex-wrap items-end justify-between gap-2 p-1">
            <p className="text-2xl font-semibold text-gray-600">
              {latest.value.toFixed(2)}{" "}
              <span className="text-sm font-normal text-gray-500">{UNIT}</span>
            </p>
            <p className="flex items-center font-semibold text-amber-700">
              <BiDownArrowAlt size={16} aria-hidden="true" />
              Low level
            </p>
          </div>
          <HemoglobinChart />
          <p className="p-1 text-gray-500">
            Sample data. Earlier readings are placeholders.
          </p>
        </SummaryCard>
      </div>

      <SummaryCard title="Readings" badge={null}>
        {[...readings].reverse().map(({ date, value }) => (
          <DetailRow key={date} label={date} value={`${value.toFixed(2)} ${UNIT}`} />
        ))}
      </SummaryCard>

      <div
        id="blood-type-card"
        tabIndex={-1}
        className="rounded-2xl outline-none focus:ring-2 focus:ring-teal-700 xl:col-span-2"
      >
        <SummaryCard title="Blood Type" badge={null}>
          <DetailRow label="Blood Type" value="B-" />
          <DetailRow label="Blood Type Screen Date" value="Feb 10, 2023" />
        </SummaryCard>
      </div>
    </div>
  );
}
