"use client";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Card, ConfigProvider, Progress, Segmented, Tag } from "antd";
import { StatusCards } from "./status-cards";
import { useState } from "react";
import { OverviewTab } from "./overview-tab.tsx/overview-tab";
import { EvidenceTab } from "./evidence-tab/evidence-tab";

export const PerspectivePage = () => {
  const [selectedView, setSelectedView] = useState("Overview");
  const renderContent = () => {
    switch (selectedView) {
      case "Overview":
        return <OverviewTab />;
      case "Evidence":
        return <EvidenceTab />;
      default:
        return null;
    }
  };
  return (
    <>
      <div className="flex items-center mb-5 gap-2">
        <FontAwesomeIcon icon={faArrowLeft} />
        <h1 className="font-bold ">
          Digital Transformation Strategic Planning
        </h1>
      </div>
      <Card className="rounded-2xl">
        <div className="flex justify-between">
          <div className="flex flex-col justify-between">
            <div>
              {" "}
              <Tag className="p-6 rounded-2xl">Strategy & Planning</Tag>
            </div>
            <h1 className="font-bold text-4">
              Digital Transformation Strategic Planning
            </h1>
            <p className="text-gray-500 text-3">
              Develop comprehensive strategic plans for digital transformation
              aligned with organizational goals
            </p>
          </div>
          <Progress
            type="circle"
            percent={100}
            format={(percent) => `${percent}%`}
            size={80}
          />
        </div>
      </Card>
      <StatusCards />
      <ConfigProvider
        theme={{
          components: {
            Segmented: {
              borderRadius: 12,
            },
          },
        }}
      >
        <Segmented
          options={["Overview", "Evidence"]}
          value={selectedView}
          onChange={setSelectedView}
          size={"large"}
          className="rounded-3xl"
        />
      </ConfigProvider>

      <div style={{ marginTop: 16 }}>{renderContent()}</div>
    </>
  );
};
