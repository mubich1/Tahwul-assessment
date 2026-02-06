"use client";

import { Divider, Progress } from "antd";

export const AuditChart = ({ score, labelText }) => {
  return (
    <div className="min-w-[368] h-[322] justify-between flex flex-col py-5  bg-white rounded-3xl">
      <h1 className=" mx-5 text-[16px] mb-2 font-bold">Audit Readiness</h1>
      <div className="relative overflow-hidden h-[150] mx-auto">
        <Progress
          type="dashboard"
          percent={score}
          gapDegree={180}
          size={300}
          strokeLinecap="round"
          strokeColor={{
            "0%": "#1EA54E",
            "100%": "#1EA54E",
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
      <Divider />
      <div className="flex justify-around text-center">
        <div>
          <p className="font-bold text-xl">12</p>
          <p className="text-gray-400">Overdue Stds</p>
        </div>
        <div>
          <h1 className="font-bold text-xl">5</h1>
          <p className="text-gray-400">Missing Evidence</p>
        </div>
      </div>
    </div>
  );
};
