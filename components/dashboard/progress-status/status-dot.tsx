type Status = "green" | "yellow" | "red" | "gray";
const statusColorMap = {
  green: "bg-green-500 text-white",
  yellow: "bg-yellow-400 text-white",
  red: "bg-red-500 text-white",
  gray: "bg-gray-300 text-gray-700",
};
export const StatusDot = ({
  value,
  status,
}: {
  value: number;
  status: Status;
}) => {
  return (
    <div
      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold ${statusColorMap[status]}`}
    >
      {value}
    </div>
  );
};
