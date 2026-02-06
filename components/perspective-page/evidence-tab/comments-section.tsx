import { faPaperPlane } from "@fortawesome/free-regular-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { Avatar, Button } from "antd";
import TextArea from "antd/es/input/TextArea";

export const CommentSection = () => {
  const commentsList = [
    {
      name: "Sara Ibrahim",
      image: "/pic1.jpg",
      comment: "Ensure the plan includes a clear governance model. ",
      date: "2025-08-05",
    },
    {
      name: "Mona Hamed",
      image: "/pic1.jpg",
      comment: "Ensure the plan includes a clear governance model. ",
      date: "2025-08-05",
    },
  ];
  return (
    <div className="border border-gray-200 bg-white rounded-xl p-4 w-full">
      <h1 className="font-bold">Comments</h1>
      <div>
        {commentsList.map((res, index) => (
          <div
            key={index}
            className="flex justify-between border border-gray-200 p-4 rounded-xl my-2"
          >
            <div className="flex flex-col justify-between">
              <div className="flex gap-3 items-center">
                <Avatar src={res.image} />
                <p className="font-bold">{res.name}</p>
              </div>
              <p>{res.comment}</p>
            </div>
            <p className="text-gray-500">{res.date}</p>
          </div>
        ))}
        <TextArea rows={5} className="rounded-xl!" />
        <Button
          icon={<FontAwesomeIcon icon={faPaperPlane} />}
          style={{
            backgroundColor: "#1D3557",
            color: "#fff",
          }}
          className="bg-[#1D3557] text-white rounded-lg! mt-4"
        >
          Post Comment
        </Button>
      </div>
    </div>
  );
};
