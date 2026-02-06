import { Badge, Card } from "antd";
import { definedStatus } from "./progress-constants";
import { ProgressStatusList } from "./progress-status-cards";

const ProgressStatus = () => {
  return (
    <Card className="h-[530]">
      <div className="flex justify-between">
        <p className="text-[16px] mb-6 font-bold">Progress Status</p>
        <div className="flex gap-4">
          {definedStatus.map((res) => (
            <div
              className="flex justify-center gap-3 align-middle"
              key={res.color}
            >
              <Badge dot color={res.color} className="" />
              <p>{res.title}</p>
            </div>
          ))}
        </div>
      </div>
      <ProgressStatusList />
    </Card>
  );
};
export default ProgressStatus;
