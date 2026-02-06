import { Badge, Divider } from "antd";

const RecentActivity = () => {
  const activities = [
    {
      time: "5 mins ago",
      info: "Document “Strategy_Review.pdf” was uploaded by Ahmed Khaled",
    },
    {
      time: "20 mins ago",
      info: "Task “Review Compliance Files” was assigned to Mona Hamed",
    },
    {
      time: "1 hour ago",
      info: "New criterion “5.3 Digital Identity” was created by Admin",
    },
  ];
  return (
    <div className="max-h-[283] w-full overflow-y-auto overflow-x-hidden bg-white rounded-xl p-5">
      <h1 className=" text-[16px] mb-6 font-bold">
        Top Performing Perspective Leaders
      </h1>
      {activities.map((res, index) => (
        <div key={index}>
          <Divider className="m-2!" />
          <div className="flex justify-between items-start bg-primary">
            <div className="flex items-start gap-4">
              <Badge dot className="top-3" />
              <p className="max-w-[240]">{res.info}</p>
            </div>
            <p className="text-xs top-3">{res.time}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecentActivity;
