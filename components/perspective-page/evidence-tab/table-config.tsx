import { TableColumnsType, Tag } from "antd";

const statusColorMap: Record<string, string> = {
  Approved: "green",
  "Pending Review": "orange",
  Rejected: "red",
};
export const columns: TableColumnsType = [
  {
    title: "Document Number",
    dataIndex: "documentNumber",
    sorter: (a, b) => a.documentNumber.localeCompare(b.documentNumber),
  },
  {
    title: "Document Name",
    dataIndex: "documentName",
    sorter: (a, b) => a.documentName.localeCompare(b.documentName),
  },
  {
    title: "Document Lead",
    dataIndex: "documentLead",
    sorter: (a, b) => a.documentLead.localeCompare(b.documentLead),
  },
  {
    title: "Document Preparer",
    dataIndex: "documentPreparer",
    sorter: (a, b) => a.documentPreparer.localeCompare(b.documentPreparer),
  },
  {
    title: "Date",
    dataIndex: "date",
    sorter: (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  },
  {
    title: "Due Date",
    dataIndex: "dueDate",
    sorter: (a, b) =>
      new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime(),
  },
  {
    title: "Status",
    dataIndex: "status",
    render: (status: string) => (
      <Tag color={statusColorMap[status] || "default"}>{status}</Tag>
    ),
  },
];
