import { Table } from "antd";
import { columns } from "./table-config";
const data = [
  {
    key: "1",
    documentNumber: "5.4.1.1",
    documentName: "Digital_Transformation_Plan.Pdf",
    documentLead: "Ahmed Khaled",
    documentPreparer: "Ahmed Khaled",
    date: "2025-08-01",
    dueDate: "2025-08-01",
    status: "Approved",
  },
  {
    key: "2",
    documentNumber: "5.4.1.2",
    documentName: "KPI_Framework.xlsx",
    documentLead: "Mona Hamed",
    documentPreparer: "Mona Hamed",
    date: "2025-08-01",
    dueDate: "2025-08-01",
    status: "Pending Review",
  },
  {
    key: "3",
    documentNumber: "5.4.1.3",
    documentName: "Roadmap_Version_1.Docx",
    documentLead: "Rami AlSharif",
    documentPreparer: "Rami AlSharif",
    date: "2025-08-01",
    dueDate: "2025-08-01",
    status: "Pending Review",
  },
];

export const LeadTable = () => {
  return (
    <Table
      columns={columns}
      dataSource={data}
      pagination={false}
      className="shadow-lg rounded-lg overflow-hidden"
    />
  );
};
