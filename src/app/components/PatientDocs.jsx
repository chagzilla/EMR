import React from "react";
import { BiCheckCircle, BiErrorCircle } from "react-icons/bi";
import { DetailRow, Item, Subheading, SummaryCard } from "./SummaryCard";

const documents = [
  { title: "Cardiac", type: "Radiography", date: "Apr 10, 2023" },
  { title: "Cardiology", type: "Inspection", date: "Jan 11, 2023" },
];

const referrals = [
  {
    provider: "Dr. Alan Brooks",
    reason: "Mental health evaluation",
    date: "Aug 8, 2023",
  },
  {
    provider: "Dr. Mary Shelton",
    reason: "Asthma management",
    date: "Feb 28, 2023",
  },
  {
    provider: "Dr. Frenk Meten",
    reason: "Surgical consultation",
    date: "Feb 2, 2023",
  },
  {
    provider: "Dr. Diana Grand",
    reason: "Coronary artery disease evaluation",
    date: "Jan 4, 2023",
  },
];

// A form is complete once it has a signed date.
const consentForms = [
  { name: "General Consent to Treat", signed: "Jan 11, 2023" },
  {
    name: "HIPAA Notice of Privacy Practices Acknowledgment",
    signed: "Jan 11, 2023",
  },
  { name: "Authorization to Release Medical Records", signed: "Jan 11, 2023" },
  { name: "Financial Responsibility Agreement", signed: "Jan 11, 2023" },
  { name: "Insurance Assignment of Benefits", signed: "Jan 11, 2023" },
  { name: "Consent to Share Information with Family", signed: "Jan 11, 2023" },
  { name: "Phone, Text and Email Communication Consent", signed: "Jan 11, 2023" },
  { name: "Patient Portal Agreement", signed: "Feb 16, 2023" },
  { name: "Telehealth Consent", signed: null },
  { name: "Immunization Consent", signed: "Sep 27, 2023" },
  { name: "Minor Procedure Consent", signed: null },
  { name: "Controlled Substance Agreement", signed: null },
  { name: "Advance Directive / Health Care Proxy", signed: null },
];
const completedForms = consentForms.filter(({ signed }) => signed).length;

function ConsentStatus({ complete }) {
  const Icon = complete ? BiCheckCircle : BiErrorCircle;

  return (
    <span
      className={`inline-flex items-center gap-1 font-semibold ${
        complete ? "text-green-700" : "text-amber-700"
      }`}
    >
      <Icon size={14} aria-hidden="true" />
      {complete ? "Complete" : "Incomplete"}
    </span>
  );
}

export default function PatientDocs() {
  return (
    <div className="grid gap-3 grid-cols-1 lg:grid-cols-2">
      <SummaryCard title="Medical Diagnoses" badge="19 markers">
        <Item>Coronary Artery Disease</Item>
        <DetailRow label="Status" value="Remission period" />
      </SummaryCard>

      <SummaryCard title="Provider's Notes" badge="24 entries">
        <Subheading>Notes from the care team</Subheading>
      </SummaryCard>

      <div className="lg:col-span-2">
        <SummaryCard title="Uploaded Documents" badge={null}>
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

      <div className="lg:col-span-2">
        <SummaryCard title="Referrals" badge={null}>
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500">
                <th className="p-1 font-semibold">Provider Name</th>
                <th className="p-1 font-semibold">Referral Reason</th>
                <th className="p-1 text-right font-semibold">Referral Date</th>
              </tr>
            </thead>
            <tbody>
              {referrals.map(({ provider, reason, date }) => (
                <tr
                  key={`${provider}-${date}`}
                  className="border-t border-gray-100"
                >
                  <td className="px-1 py-1.5 font-semibold text-gray-600">
                    {provider}
                  </td>
                  <td className="px-1 py-1.5 text-gray-600">{reason}</td>
                  <td className="whitespace-nowrap px-1 py-1.5 text-right text-gray-600">
                    {date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </SummaryCard>
      </div>

      <div className="lg:col-span-2">
        <SummaryCard
          title="Patient Consent"
          badge={`${completedForms} of ${consentForms.length} complete`}
        >
          <table className="w-full text-left">
            <thead>
              <tr className="text-gray-500">
                <th className="p-1 font-semibold">Document</th>
                <th className="p-1 font-semibold">Status</th>
                <th className="p-1 text-right font-semibold">Date Signed</th>
              </tr>
            </thead>
            <tbody>
              {consentForms.map(({ name, signed }) => (
                <tr key={name} className="border-t border-gray-100">
                  <td className="px-1 py-1.5 font-semibold text-gray-600">
                    {name}
                  </td>
                  <td className="px-1 py-1.5">
                    <ConsentStatus complete={Boolean(signed)} />
                  </td>
                  <td className="whitespace-nowrap px-1 py-1.5 text-right text-gray-600">
                    {signed ?? "Not signed"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </SummaryCard>
      </div>
    </div>
  );
}
