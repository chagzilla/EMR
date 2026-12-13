import Image from "next/image";
import React from "react";
import { DetailRow, SummaryCard } from "./SummaryCard";

// Computer-generated illustrations, not real patient scans.
const SCANS = "/assets/images/scans";

const studies = [
  {
    type: "MRI",
    area: "Pulmonary",
    date: "Mar 11, 2023",
    images: ["mri-pulmonary.png"],
  },
  {
    type: "MRI",
    area: "Mitral valve",
    date: "Jan 9, 2023",
    images: ["mri-mitral-valve.png"],
  },
  {
    type: "Ultrasound",
    area: "Heart arteries",
    date: "Jan 9, 2023",
    images: ["ultrasound-heart-arteries.png"],
  },
  {
    type: "Ultrasound scans",
    area: "Not specified",
    surveys: 2,
    images: ["ultrasound-scan-1.png", "ultrasound-scan-2.png"],
  },
];

export default function PatientImaging() {
  return (
    <div className="grid gap-3 grid-cols-1 lg:grid-cols-2">
      {studies.map(({ type, area, date, surveys, images }) => (
        <SummaryCard
          key={`${type}-${area}`}
          title={type}
          badge={surveys ? `${surveys} surveys` : null}
        >
          <div className="relative mb-2 flex h-48 gap-1 overflow-hidden rounded-lg bg-black">
            {images.map((file, index) => (
              <div key={file} className="relative flex-1">
                <Image
                  src={`${SCANS}/${file}`}
                  alt={`Sample ${type} image, ${area.toLowerCase()}${
                    images.length > 1 ? `, ${index + 1} of ${images.length}` : ""
                  }`}
                  fill
                  sizes="(min-width: 1024px) 35vw, 70vw"
                  className="object-contain"
                />
              </div>
            ))}
            <span className="absolute bottom-2 left-2 rounded bg-black/70 px-2 py-0.5 text-white">
              Sample image
            </span>
          </div>
          <DetailRow label="Area" value={area} />
          <DetailRow label="Date" value={date ?? "Not recorded"} />
        </SummaryCard>
      ))}
    </div>
  );
}
