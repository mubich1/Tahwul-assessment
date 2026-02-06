import { Card, Descriptions } from "antd";
import { transformationData } from "./helper";

const TransformationCard = () => {
  return (
    <div className="rounded-4xl my-4 bg-gray-50 ">
      <Card className="shadow-lg rounded-lg">
        {transformationData.map((item, index) => (
          <Descriptions
            key={index}
            className="mb-4 "
            layout="horizontal"
            column={1}
            styles={{
              label: {
                fontWeight: "600",
                width: "250px",
                color: "#4b5563",
              },
              content: {
                color: "#111827",
              },
            }}
          >
            <Descriptions.Item
              label={item.category}
              styles={{
                label: {
                  background: "#1B35570D",
                  margin: "6px",
                  borderRadius: "10px",
                  padding: "10px",
                },
              }}
            >
              {Array.isArray(item.details) ? (
                <ul className="list-none space-y-2 bg-[#1B35570D] my-1 p-3 rounded-xl">
                  {item.details.map((detail, idx) => (
                    <li key={idx}>{detail}</li>
                  ))}
                </ul>
              ) : (
                <p className="bg-[#1B35570D] my-1 w-full p-3 rounded-xl">
                  {item.details}
                </p>
              )}
            </Descriptions.Item>
          </Descriptions>
        ))}
      </Card>
    </div>
  );
};

export default TransformationCard;
