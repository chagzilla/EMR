import React from "react";
import { DetailRow, Item, Subheading, SummaryCard } from "./SummaryCard";

const careTeam = [
  { role: "Cardiologist", name: "Dr. Diana Grand" },
  { role: "Surgeon", name: "Dr. Frenk Meten", entries: 6 },
  { role: "Pulmonologist", name: "Dr. Mary Shelton", entries: 4 },
];

const documents = [
  { title: "Cardiac", type: "Radiography", date: "Apr 10, 2023" },
  { title: "Cardiology", type: "Inspection", date: "Jan 11, 2023" },
];

export default function PatientDocs() {
  return (
    <div className="grid gap-3 grid-cols-1 lg:grid-cols-2">
      <SummaryCard title="Condition" badge="19 markers">
        <Item>Coronary Artery Disease</Item>
        <DetailRow label="Status" value="Remission period" />
      </SummaryCard>

      <SummaryCard title="Provider's Notes" badge="24 entries">
        <Subheading>Notes from the care team</Subheading>
      </SummaryCard>

      <SummaryCard title="Care Team" badge={null}>
        {careTeam.map(({ role, name, entries }) => (
          <div key={role} className="flex justify-between items-center gap-2">
            <div>
              <Item>{role}</Item>
              <p className="px-1 pb-1 text-gray-500">{name}</p>
            </div>
            {entries && (
              <span className="p-1 font-semibold text-gray-600">
                {entries} entries
              </span>
            )}
          </div>
        ))}
      </SummaryCard>

      <SummaryCard title="Documents" badge={null}>
        {documents.map(({ title, type, date }) => (
          <div key={title} className="flex justify-between items-center gap-2">
            <div>
              <Item>{title}</Item>
              <p className="px-1 pb-1 text-gray-500">{type}</p>
            </div>
            <span className="p-1 font-semibold text-gray-600">{date}</span>
          </div>
        ))}
      </SummaryCard>
    </div>
  );
}
