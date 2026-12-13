import { Card } from "@nextui-org/react";
import React from "react";

export function SummaryCard({ title, badge = "record", children }) {
  const badgeColor =
    badge === "new" ? "bg-red-500 text-white" : "bg-green-300 text-green-900";

  return (
    <Card css={{ height: "100%" }}>
      <Card.Header css={{ padding: "$xs $sm" }}>
        <div className="w-full flex justify-between items-center gap-2">
          <h3 className="text-sm font-semibold uppercase text-gray-600">
            {title}
          </h3>
          {badge && (
            <span
              className={`whitespace-nowrap rounded-full px-3 py-0.5 text-xs font-semibold ${badgeColor}`}
            >
              {badge}
            </span>
          )}
        </div>
      </Card.Header>
      <Card.Divider />
      <Card.Body css={{ padding: "$xs $sm" }}>
        <div className="text-xs">{children}</div>
      </Card.Body>
    </Card>
  );
}

export function DetailRow({ label, value }) {
  return (
    <div className="flex justify-between gap-2 p-1">
      <span className="text-gray-400">{label}:</span>
      <span className="text-right font-semibold text-gray-600">{value}</span>
    </div>
  );
}

export function Item({ children }) {
  return <p className="p-1 text-sm font-semibold text-teal-700">{children}</p>;
}

export function Subheading({ children }) {
  return <p className="p-1 font-semibold text-gray-600">{children}</p>;
}
