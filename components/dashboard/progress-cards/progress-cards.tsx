import {
  faFolderClosed,
  faChartBar,
  faFolder,
} from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

const ProgressCards = () => {
  const progressDetails = [
    {
      title: "Overall Progress",
      icon: faChartBar,
      value: "78.65%",
    },
    {
      title: "Total Criteria",
      icon: faFolderClosed,
      value: "95",
    },
    {
      title: "Completed Criteria",
      icon: faFolder,
      value: "52",
    },
    {
      title: "Evidence Documents",
      icon: faChartBar,
      value: "386",
    },
    {
      title: "Evidence (Completed)",
      icon: faChartBar,
      value: "302",
    },
    {
      title: "Uploaded to DGA",
      icon: faChartBar,
      value: "258",
    },
  ];
  return (
    <div className="my-6 flex justify-between">
      {progressDetails.map((rec) => (
        <div className="w-44 h-20 bg-white p-4 rounded-md" key={rec.title}>
          <div className="flex justify-between gap-1">
            <div className="flex flex-col gap-2">
              <p className="text-[18px] font-bold">{rec.value}</p>
              <p className="text-[11px] text-gray-500">{rec.title}</p>
            </div>
            <FontAwesomeIcon icon={rec.icon} color="red" size="lg" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProgressCards;
