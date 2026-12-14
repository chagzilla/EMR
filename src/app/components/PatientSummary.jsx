import React from "react";
import CareTeamCard from "./CareTeamCard";
import { DetailRow, Item, Subheading, SummaryCard } from "./SummaryCard";

const vitals = [
  ["Height", "170 cm"],
  ["Weight", "60 kg"],
  ["Temp", "98.6 F oral"],
  ["BMI", "20.8"],
  ["BP", "168/79"],
  ["RR", "16"],
  ["Pulse", "73"],
  ["O2 Sat", "98% RA"],
];

const medications = [
  ["Flexeril", "5mg oral tablet"],
  ["Lisinopril", "10mg oral tablet"],
  ["Naproxen", "500mg 2x day"],
];

export default function PatientSummary() {
  return (
    <div className="grid gap-3 grid-cols-1 lg:grid-cols-2 xl:grid-cols-3">
      <SummaryCard title="Diseases">
        <Item>Meningitis</Item>
        <Item>Migraines</Item>
        <Item>Asthma</Item>
        <div className="pt-3">
          <DetailRow label="Total active" value="7" />
          <DetailRow label="Resolved" value="3" />
          <DetailRow label="From PMH" value="Back pain" />
        </div>
      </SummaryCard>

      <SummaryCard title="Recent Vitals">
        <Subheading>Sep 27, 2023</Subheading>
        {vitals.map(([label, value]) => (
          <DetailRow key={label} label={label} value={value} />
        ))}
      </SummaryCard>

      <SummaryCard title="Allergies">
        <Subheading>Drug allergies</Subheading>
        <Item>Penicillin</Item>
        <div className="pt-3">
          <DetailRow label="Inactive" value="2" />
          <DetailRow label="Food allergies" value="5" />
          <DetailRow label="From PMH" value="Amoxicillin" />
        </div>
      </SummaryCard>

      <SummaryCard title="Medications">
        {medications.map(([name, dose]) => (
          <div key={name} className="flex justify-between items-center gap-2">
            <Item>{name}</Item>
            <span className="p-1 text-right text-gray-400">{dose}</span>
          </div>
        ))}
      </SummaryCard>

      <SummaryCard title="Other History">
        <DetailRow label="Major events, surgeries" value="N/A" />
        <DetailRow label="Preventative care" value="Not recorded" />
      </SummaryCard>

      <SummaryCard title="Encounters" badge="new">
        <div className="flex justify-between gap-2 p-1">
          <span className="font-semibold text-gray-600">Sep 9, 2024</span>
          <span className="font-semibold text-amber-600">Scheduled</span>
        </div>
        <Item>Sep 27, 2023</Item>
        <DetailRow label="CC" value="Not feeling well" />
        <DetailRow label="Dx" value="Not recorded" />
      </SummaryCard>

      <SummaryCard title="Emergency Contact" badge={null}>
        <DetailRow label="Full Name" value="Michael Taylor" />
        <DetailRow label="Relationship" value="Spouse" />
        <DetailRow label="Phone Number" value="(862) 555-0142" />
      </SummaryCard>

      <div className="xl:col-span-2">
        <CareTeamCard />
      </div>
    </div>
  );
}
