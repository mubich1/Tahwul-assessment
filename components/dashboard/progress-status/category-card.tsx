import { Status } from "./progress-constants";
import { StatusDot } from "./status-dot";

export const CategoryCard = ({
  title,
  items,
}: {
  title: string;
  items: { value: number; status: Status }[];
}) => {
  return (
    <div className="bg-slate-100 rounded-lg p-3 space-y-2 mt-4 ">
      <div className="text-xs font-semibold text-slate-700">{title}</div>

      <div className="flex flex-wrap gap-2">
        {items.map((item, idx) => (
          <StatusDot key={idx} {...item} />
        ))}
      </div>
    </div>
  );
};
