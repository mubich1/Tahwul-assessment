import { dashboardData } from "./progress-constants";
import { ScoreColumn } from "./score-column";

export const ProgressStatusList = () => {
  return (
    <div className="p-6 h-[430] overflow-auto">
      <div className="flex gap-4">
        {dashboardData.map((column, index) => (
          <ScoreColumn key={index} {...column} />
        ))}
      </div>
    </div>
  );
};
