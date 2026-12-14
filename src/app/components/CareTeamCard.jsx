import React from "react";
import { Item, Subheading, SummaryCard } from "./SummaryCard";

const careTeam = [
  {
    role: "Cardiologist",
    name: "Dr. Diana Grand",
    status: "Active",
    lastVisit: "Apr 10, 2023",
  },
  {
    role: "Surgeon",
    name: "Dr. Frenk Meten",
    status: "Active",
    lastVisit: "Feb 16, 2023",
    entries: 6,
  },
  {
    role: "Pulmonologist",
    name: "Dr. Mary Shelton",
    status: "Active",
    lastVisit: "Mar 11, 2023",
    entries: 4,
  },
];

const mentalHealthTeam = [
  {
    role: "Psychiatrist",
    name: "Dr. Alan Brooks",
    status: "Active",
    lastVisit: "Aug 22, 2023",
  },
  {
    role: "Therapist",
    name: "Nina Patel, LCSW",
    status: "Active",
    lastVisit: "Sep 13, 2023",
  },
];

function Provider({ role, name, status, lastVisit, entries }) {
  return (
    <div className="flex justify-between items-center gap-2">
      <div>
        <Item>{role}</Item>
        <p className="px-1 pb-1 text-gray-500">
          {name}
          {entries && ` (${entries} entries)`}
        </p>
      </div>
      <div className="space-y-1 p-1 text-right text-gray-400">
        <p>
          Status: <span className="font-semibold text-gray-600">{status}</span>
        </p>
        <p>
          Last Visit:{" "}
          <span className="whitespace-nowrap font-semibold text-gray-600">
            {lastVisit}
          </span>
        </p>
      </div>
    </div>
  );
}

export default function CareTeamCard() {
  return (
    <SummaryCard title="Care Team" badge={null}>
      {careTeam.map((provider) => (
        <Provider key={provider.role} {...provider} />
      ))}
      <div className="mt-2 border-t border-gray-200 pt-2">
        <Subheading>Mental Health Team(s)</Subheading>
        {mentalHealthTeam.map((provider) => (
          <Provider key={provider.role} {...provider} />
        ))}
      </div>
    </SummaryCard>
  );
}
