import { Card } from "@nextui-org/react";
import React from "react";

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

function SummaryCard({ title, badge = "record", children }) {
  const badgeColor =
    badge === "new" ? "bg-red-500 text-white" : "bg-green-300 text-green-900";

  return (
    <Card css={{ height: "100%" }}>
      <Card.Header css={{ padding: "$xs $sm" }}>
        <div className="w-full flex justify-between items-center gap-2">
          <h3 className="text-sm font-semibold uppercase text-gray-600">
            {title}
          </h3>
          <span
            className={`rounded-full px-3 py-0.5 text-xs font-semibold ${badgeColor}`}
          >
            {badge}
          </span>
        </div>
      </Card.Header>
      <Card.Divider />
      <Card.Body css={{ padding: "$xs $sm" }}>
        <div className="text-xs">{children}</div>
      </Card.Body>
    </Card>
  );
}

function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between gap-2 p-1">
      <span className="text-gray-400">{label}:</span>
      <span className="text-right font-semibold text-gray-600">{value}</span>
    </div>
  );
}

function Item({ children }) {
  return <p className="p-1 text-sm font-semibold text-teal-700">{children}</p>;
}

function Subheading({ children }) {
  return <p className="p-1 font-semibold text-gray-600">{children}</p>;
}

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
    </div>
  );
}
