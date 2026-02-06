import { faFile, faFileLines } from "@fortawesome/free-regular-svg-icons";
import { faFileCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export const StatusCards = () => {
  const data = [
    {
      icon: faFileLines,
      value: "4",
      name: "Total Evidence",
    },
    {
      icon: faFile,
      value: "3",
      name: "Under Review Evidence",
    },
    {
      icon: faFile,
      value: "2",
      name: "In Progress Evidence",
    },
    {
      icon: faFileCircleCheck,
      value: "5",
      name: "Completed Evidence",
    },
  ];
  return (
    <div className="w-full gap-4 my-4 flex justify-between">
      {data.map((res, index) => (
        <div
          key={index}
          className="bg-white w-full p-4 border border-gray-200 rounded-xl flex gap-2 items-center"
        >
          <FontAwesomeIcon icon={res.icon} color="red" size="lg" />
          <div className="flex flex-col justify-between">
            <h1 className="font-bold text-2xl">{res.value}</h1>
            <p className="text-gray-500">{res.name}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
