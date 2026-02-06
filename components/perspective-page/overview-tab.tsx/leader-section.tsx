import { Avatar } from "antd";

export const LeadersSection = () => {
  return (
    <div className="bg-white border border-gray-200 p-4 rounded-xl  ">
      <h1 className="font-bold">Leaders</h1>
      <div className="flex gap-4">
        <div className="bg-gray-100 rounded-xl flex items-center gap-3 w-max p-2">
          <Avatar src="/pic2.jpg" size={"large"} />
          <div className="flex flex-col justify-between">
            <h1 className="text-sm">Ahmed Al-Ali</h1>
            <div className="text-gray-400 text-sm">Strategy Perspective</div>
          </div>
        </div>
        <div className="bg-gray-100 rounded-xl flex items-center gap-3 w-max p-2">
          <Avatar src="/pic2.jpg" size={"large"} />
          <div className="flex flex-col justify-between">
            <h1 className="text-sm">Ahmed Al-Ali</h1>
            <div className="text-gray-400 text-sm">Strategy Perspective</div>
          </div>
        </div>
      </div>
    </div>
  );
};
