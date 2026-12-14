"use client";

import {
  Card,
  Text,
  Grid,
  Button,
  Row,
  Spacer,
  Table,
  Avatar,
  Image,
  Box,
  Divider,
} from "@nextui-org/react";
import { styled } from "@mui/system";
import React, { useState } from "react";
import { flushSync } from "react-dom";
import { BiEdit } from "react-icons/bi";
import PatientDocs from "../components/PatientDocs";
import PatientImaging from "../components/PatientImaging";
import PatientLabs from "../components/PatientLabs";
import PatientSummary from "../components/PatientSummary";

const MetallicGlossyHeader = styled(Card.Header)`
  background-image: linear-gradient(
    to bottom,
    #c2c2c2,
    #ebebeb,
    #c2c2c2,
    #ebebeb
  );
  background-repeat: no-repeat;
  background-size: 100% 200%;
  color: #071236;
  padding: 16px;
  font-weight: bold;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
  border-top-left-radius: 8px;
  border-top-right-radius: 8px;
`;

const TABS = [
  { id: "summary", label: "Summary" },
  { id: "docs", label: "Docs" },
  { id: "labs", label: "Labs" },
  { id: "imaging", label: "Imaging" },
  { id: "billing", label: "Billing" },
];

export default function Users() {
  const [activeTab, setActiveTab] = useState("summary");

  const showBloodType = () => {
    // Render the Labs tab first, since a hidden card can't be scrolled to.
    flushSync(() => setActiveTab("labs"));
    const card = document.getElementById("blood-type-card");
    card?.focus({ preventScroll: true });
    card?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <section className="p-2">
      <div className="grid gap-3 grid-cols-1 md:grid-cols-4">
        <div className="col-span-1 row-span-2">
          {/* Patient Profile */}
          <Card>
            <Card.Header>
              <div className="w-full flex justify-between items-center text-gray-600 font-semibold">
                Patient Profile
                <BiEdit size={20} />
              </div>
            </Card.Header>
            <Card.Body>
              <div className="grid justify-items-center">
                <Avatar
                  css={{ height: "$36", width: "$36" }}
                  bordered
                  src={"/assets/images/profile-pic.jpg"}
                ></Avatar>
              </div>
              <div className="grid justify-items-center m-3">
                <span className="font-semibold text-gray-600">
                  Jessica Taylor
                </span>
                <span className="text-xs text-gray-400">Female, 45 years</span>
              </div>
              <div className="grid grid-cols-3 justify-items-center pt-5">
                <button
                  type="button"
                  onClick={showBloodType}
                  title="View blood type in Labs"
                  className="flex flex-col items-start rounded text-left hover:underline"
                >
                  <span className="font-semibold text-xs text-teal-700">
                    Blood
                  </span>
                  <span className="font-semibold text-sm text-gray-600 underline decoration-teal-700 underline-offset-2">
                    -B
                  </span>
                </button>
                <div className="flex flex-col">
                  <span className="font-semibold text-xs text-teal-700">
                    Height
                  </span>
                  <span className="font-semibold text-sm text-gray-600">
                    170 cm
                  </span>
                </div>
                <div className="flex flex-col">
                  <span className="font-semibold text-xs text-teal-700">
                    Weight
                  </span>
                  <span className="font-semibold text-sm text-gray-600">
                    60 kg
                  </span>
                </div>
              </div>
              <Spacer />
              <section className="patient-info text-xs">
                <div className="flex justify-between p-1">
                  <label className="text-gray-400">Date of Birth:</label>
                  <p className="text-gray-600 font-semibold">
                    October 15, 1978
                  </p>
                </div>
                <div className="flex justify-between p-1">
                  <label className="text-gray-400">Phone:</label>
                  <p className="text-gray-600 font-semibold">(862) 215-9763</p>
                </div>
                <div className="flex justify-between p-1">
                  <label className="text-gray-400">Address:</label>
                  <p className="grid justify-items-end text-gray-600 font-semibold">
                    <span>123 Address Street</span>
                    <span className="pt-1">Middletown, NJ 08712</span>
                  </p>
                </div>
                <Spacer />
                <Divider />
                <Spacer />
                <div className="flex justify-between gap-2 p-1">
                  <label className="text-gray-400">Primary Care Physician:</label>
                  <p className="whitespace-nowrap text-gray-600 font-semibold">
                    Dr. Jane Doe
                  </p>
                </div>
                <div className="flex justify-between p-1">
                  <label className="text-gray-400">Insurance:</label>
                  <p className="text-gray-600 font-semibold">
                    UnitedHealthCare
                  </p>
                </div>
                <div className="flex justify-between p-1">
                  <label className="text-gray-400">Allergies:</label>
                  <p className="text-gray-600 font-semibold">Penicillin</p>
                </div>
                <div className="flex justify-between p-1">
                  <label className="text-gray-400">Past Surgeries:</label>
                  <p className="text-gray-600 font-semibold">N/A</p>
                </div>
              </section>
            </Card.Body>
          </Card>
          {/* Upcoming Appointment Info */}
          <Card css={{ marginTop: 10 }}>
            <Card.Header>
              <span className="font-semibold text-gray-600">
                Upcoming Appointments
              </span>
            </Card.Header>
            <Card.Body css={{ pt: 0 }}>
              <div className="flex justify-between p-1 text-xs">
                <label className="text-gray-400">Follow-up: </label>
                <p className="text-gray-600 font-semibold">Dr. Laura Adams</p>
              </div>
              <div className="flex justify-between gap-2 p-1 text-xs">
                <label className="text-gray-400">Follow-up Reason: </label>
                <p className="text-right text-gray-600 font-semibold">
                  Low hemoglobin
                </p>
              </div>
              <div className="flex justify-between p-1 text-xs">
                <label className="text-gray-400">Date: </label>
                <p className="text-gray-600 font-semibold">September 9, 2024</p>
              </div>
              <div className="flex justify-between p-1 text-xs">
                <label className="text-gray-400">Time: </label>
                <p className="text-gray-600 font-semibold">9:45 AM</p>
              </div>
            </Card.Body>
          </Card>
        </div>
        <div className="min-w-0 md:col-span-3">
          <div
            role="tablist"
            aria-label="Patient record"
            className="mb-3 inline-flex max-w-full flex-wrap overflow-hidden rounded-lg bg-white shadow"
          >
            {TABS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                role="tab"
                id={`${id}-tab`}
                aria-selected={activeTab === id}
                aria-controls={`${id}-panel`}
                onClick={() => setActiveTab(id)}
                className={`px-6 py-2 text-sm font-semibold ${
                  activeTab === id
                    ? "bg-teal-700 text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div
            role="tabpanel"
            id="summary-panel"
            aria-labelledby="summary-tab"
            hidden={activeTab !== "summary"}
          >
            <PatientSummary />
          </div>

          <div
            role="tabpanel"
            id="docs-panel"
            aria-labelledby="docs-tab"
            hidden={activeTab !== "docs"}
          >
            <PatientDocs />
          </div>

          <div
            role="tabpanel"
            id="labs-panel"
            aria-labelledby="labs-tab"
            hidden={activeTab !== "labs"}
          >
            <PatientLabs />
          </div>

          <div
            role="tabpanel"
            id="imaging-panel"
            aria-labelledby="imaging-tab"
            hidden={activeTab !== "imaging"}
          >
            <PatientImaging />
          </div>

          <div
            role="tabpanel"
            id="billing-panel"
            aria-labelledby="billing-tab"
            hidden={activeTab !== "billing"}
            className="lg:w-2/3"
          >
            {/* Patient Coverage */}
            <Card css={{ marginBottom: 10 }}>
              <Card.Header css={{ padding: "$xs $sm" }}>
                <Text b style={{ color: "#071236" }}>
                  Patient Coverage
                </Text>
              </Card.Header>
              <Card.Divider />
              <Card.Body css={{ padding: "$xs $sm" }}>
                <div className="p-1 text-xs">
                  <span className="font-semibold text-teal-700">
                    Jessica Taylor
                  </span>
                  <span className="text-gray-400">
                    {" "}
                    - Patient is the guarantor
                  </span>
                </div>
                <div className="flex flex-wrap justify-between gap-x-4 p-1 text-xs">
                  <span className="font-semibold text-teal-700">
                    Epic Us Healthcare - Point Of Service
                  </span>
                  <span className="text-gray-400">
                    Effective from{" "}
                    <span className="text-gray-600 font-semibold">1/1/2012</span>
                  </span>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 text-xs">
                  <div className="flex justify-between p-1">
                    <label className="text-gray-400">Phone:</label>
                    <p className="text-gray-600 font-semibold">608-555-9000</p>
                  </div>
                  <div className="flex justify-between p-1">
                    <label className="text-gray-400">Fax:</label>
                    <p className="text-gray-600 font-semibold">608-555-9500</p>
                  </div>
                  <div className="flex justify-between p-1">
                    <label className="text-gray-400">Group:</label>
                    <p className="text-gray-600 font-semibold">Gold</p>
                  </div>
                  <div className="flex justify-between p-1">
                    <label className="text-gray-400">Group #:</label>
                    <p className="text-gray-600 font-semibold">1500</p>
                  </div>
                  <div className="flex justify-between p-1">
                    <label className="text-gray-400">Subscriber:</label>
                    <p className="text-gray-600 font-semibold">Jessica Taylor</p>
                  </div>
                  <div className="flex justify-between p-1">
                    <label className="text-gray-400">Subscriber #:</label>
                    <p className="text-gray-600 font-semibold">12398987</p>
                  </div>
                </div>
              </Card.Body>
            </Card>

            {/* Visits */}
            <Card css={{ marginBottom: 10 }}>
              <Card.Header css={{ padding: "$xs $sm" }}>
                <Text className="font-semibold">Visits</Text>
              </Card.Header>
              <Card.Divider />
              <Card.Body className="visits" css={{ padding: 0 }}>
                <Table
                  striped
                  sticked
                  lined
                  compact
                  shadow={false}
                  borderWeight={0}
                  css={{
                    height: "auto",
                    minWidth: "100%",
                    paddingTop: 10,
                  }}
                  aria-label="Example table with static content"
                >
                  <Table.Header>
                    <Table.Column hideHeader>Date</Table.Column>
                    <Table.Column hideHeader>NAME</Table.Column>
                    <Table.Column>INSURANCE</Table.Column>
                    <Table.Column>SELF-PAY</Table.Column>
                  </Table.Header>
                  <Table.Body>
                    <Table.Row key="1">
                      <Table.Cell>01/16/2012</Table.Cell>
                      <Table.Cell>Tony Reichert</Table.Cell>
                      <Table.Cell>120.00</Table.Cell>
                      <Table.Cell>00.00</Table.Cell>
                    </Table.Row>
                    <Table.Row key="2">
                      <Table.Cell>01/16/2012</Table.Cell>
                      <Table.Cell>Zoey Lang</Table.Cell>
                      <Table.Cell>23.54</Table.Cell>
                      <Table.Cell>00.00</Table.Cell>
                    </Table.Row>
                    <Table.Row key="3">
                      <Table.Cell>01/16/2012</Table.Cell>
                      <Table.Cell>Jane Fisher</Table.Cell>
                      <Table.Cell>89.10</Table.Cell>
                      <Table.Cell>00.00</Table.Cell>
                    </Table.Row>
                    <Table.Row key="4">
                      <Table.Cell>01/16/2012</Table.Cell>
                      <Table.Cell>William Howard</Table.Cell>
                      <Table.Cell>00.00</Table.Cell>
                      <Table.Cell>00.00</Table.Cell>
                    </Table.Row>
                  </Table.Body>
                </Table>
              </Card.Body>
            </Card>

            {/* Payments */}
            <Card css={{ marginBottom: 10 }}>
              <Card.Header css={{ padding: "$xs $sm" }}>
                <Text b style={{ color: "#071236" }}>
                  Payments
                </Text>
              </Card.Header>
              <Card.Divider />
              <Card.Body className="visits" css={{ padding: 0 }}>
                <Table
                  striped
                  sticked
                  lined
                  compact
                  shadow={false}
                  borderWeight={0}
                  css={{
                    height: "auto",
                    minWidth: "100%",
                    paddingTop: 10,
                  }}
                >
                  <Table.Header>
                    <Table.Column>DATE</Table.Column>
                    <Table.Column>TYPE</Table.Column>
                    <Table.Column>PRICE</Table.Column>
                    <Table.Column>PAYMENT METHOD</Table.Column>
                  </Table.Header>
                  <Table.Body>
                    <Table.Row key="1">
                      <Table.Cell>01/16/2012</Table.Cell>
                      <Table.Cell>CO-PAYMENT</Table.Cell>
                      <Table.Cell>89.10</Table.Cell>
                      <Table.Cell>CREDIT CARD</Table.Cell>
                    </Table.Row>
                    <Table.Row key="2">
                      <Table.Cell>01/16/2012</Table.Cell>
                      <Table.Cell>CO-PAYMENT</Table.Cell>
                      <Table.Cell>89.10</Table.Cell>
                      <Table.Cell>CREDIT CARD</Table.Cell>
                    </Table.Row>
                    <Table.Row key="3">
                      <Table.Cell>01/16/2012</Table.Cell>
                      <Table.Cell>CO-PAYMENT</Table.Cell>
                      <Table.Cell>89.10</Table.Cell>
                      <Table.Cell>CREDIT CARD</Table.Cell>
                    </Table.Row>
                    <Table.Row key="4">
                      <Table.Cell>01/16/2012</Table.Cell>
                      <Table.Cell>CO-PAYMENT</Table.Cell>
                      <Table.Cell>89.10</Table.Cell>
                      <Table.Cell>CREDIT CARD</Table.Cell>
                    </Table.Row>
                  </Table.Body>
                </Table>
              </Card.Body>
            </Card>

            {/* Statements */}
            <Card css={{ marginBottom: 10 }}>
              <Card.Header css={{ padding: "$xs $sm" }}>
                <Text b style={{ color: "#071236" }}>
                  Statements
                </Text>
              </Card.Header>
              <Card.Divider />
              <Card.Body className="visits" css={{ padding: 0 }}>
                <Table
                  striped
                  sticked
                  lined
                  compact
                  shadow={false}
                  borderWeight={0}
                  css={{
                    height: "auto",
                    minWidth: "100%",
                    paddingTop: 10,
                  }}
                >
                  <Table.Header>
                    <Table.Column>Date</Table.Column>
                    <Table.Column>INVOICE</Table.Column>
                    <Table.Column>CHARGED</Table.Column>
                    <Table.Column>OUTSTANDING</Table.Column>
                  </Table.Header>
                  <Table.Body>
                    <Table.Row key="1">
                      <Table.Cell>01/16/2012</Table.Cell>
                      <Table.Cell>514792</Table.Cell>
                      <Table.Cell>99.99</Table.Cell>
                      <Table.Cell>00.00</Table.Cell>
                    </Table.Row>
                    <Table.Row key="2">
                      <Table.Cell>01/16/2012</Table.Cell>
                      <Table.Cell>514792</Table.Cell>
                      <Table.Cell>99.99</Table.Cell>
                      <Table.Cell>00.00</Table.Cell>
                    </Table.Row>
                    <Table.Row key="3">
                      <Table.Cell>01/16/2012</Table.Cell>
                      <Table.Cell>514792</Table.Cell>
                      <Table.Cell>99.99</Table.Cell>
                      <Table.Cell>00.00</Table.Cell>
                    </Table.Row>
                    <Table.Row key="4">
                      <Table.Cell>01/16/2012</Table.Cell>
                      <Table.Cell>514792</Table.Cell>
                      <Table.Cell>99.99</Table.Cell>
                      <Table.Cell>00.00</Table.Cell>
                    </Table.Row>
                  </Table.Body>
                </Table>
              </Card.Body>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
