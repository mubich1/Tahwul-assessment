import { Avatar, Divider } from "antd";

const PerspectiveLeaders = () => {
  const leadersList = [
    {
      image: "/pic1.jpg",
      name: "Ahmed Al-Ali",
      info: "Strategy Perspective",
      performance: "96%",
    },
    {
      image: "/pic2.jpg",
      name: "Sarah Al-Khaled",
      info: "Beneficiary Perspective",
      performance: "96%",
    },
    {
      image: "/pic3.jpg",
      name: "Mohammad Al-Mansour",
      info: "IT Perspective",
      performance: "96%",
    },
  ];
  return (
    <div className="max-h-[283] w-full overflow-y-auto overflow-x-hidden bg-white rounded-3xl p-5">
      <h1 className=" text-[16px] mb-6 font-bold">
        Top Performing Perspective Leaders
      </h1>
      {leadersList.map((res, index) => (
        <div key={res.name}>
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Avatar src={res.image} size={"large"} />
              <div className="flex justify-between flex-col">
                <p>{res.name}</p>
                <p className="text-gray-500 text-[16px]">{res.info}</p>
              </div>
            </div>
            <p className="font-bold">{res.performance}</p>
          </div>
          {index !== leadersList.length - 1 && <Divider className="m-2!" />}
        </div>
      ))}
    </div>
  );
};

export default PerspectiveLeaders;
