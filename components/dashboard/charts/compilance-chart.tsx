"use client";

import { Progress } from "antd";

export const ComplianceChart = ({ score, labelText }) => {
  return (
    <div className="w-full h-[283] justify-between flex flex-col py-5  bg-white rounded-3xl">
      <h1 className=" mx-5 text-[16px] mb-6 font-bold">
        Overall Compliance Score
      </h1>
      <div className="relative overflow-hidden h-[150] mx-auto">
        <Progress
          type="dashboard"
          percent={score}
          gapDegree={180}
          size={300}
          strokeColor={{
            "0%": "#ef4444",
            "100%": "#ef4444",
          }}
          format={(percent) => (
            <div>
              <div
                className="relative -top-7 text-[#1D3557]"
                style={{ fontSize: "2rem", fontWeight: "bold" }}
              >
                {percent}%
              </div>
              <div
                style={{
                  fontSize: "0.8rem",
                  color: "#9ca3af",
                }}
                className="relative -top-6"
              >
                {labelText}
              </div>
            </div>
          )}
        />
      </div>
    </div>
  );
};
