export const definedStatus = [
    {
        title: "Not Started ",
        color: "gray"
    },
    {
        title: "In Progress ",
        color: "orange"
    },
    {
        title: "Completed ",
        color: "green"
    },
    {
        title: "Partially Uploaded ",
        color: "purple"
    },
    {
        title: "Fully Uploaded ",
        color: "#0078D7"
    },
    {
        title: "Delayed ",
        color: "red"
    },
]


export type Status = "green" | "yellow" | "red" | "gray";

export interface CategoryItem {
    value: number;
    status: Status;
}

export interface Category {
    title: string;
    items: CategoryItem[];
}

export interface ScoreColumnData {
    title: string;
    score: string;
    categories: Category[];
}

export const dashboardData: ScoreColumnData[] = [
    {
        title: "Strategy And Planning",
        score: "97.78%",
        categories: [
            {
                title: "Digital Transformation",
                items: [
                    { value: 1, status: "green" },
                    { value: 2, status: "green" },
                    { value: 3, status: "green" },
                ],
            },
            {
                title: "Digital Governance",
                items: [
                    { value: 1, status: "green" },
                    { value: 2, status: "green" },
                    { value: 3, status: "yellow" },
                ],
            },
            {
                title: "Enterprise Architecture",
                items: [
                    { value: 1, status: "green" },
                    { value: 2, status: "green" },
                    { value: 3, status: "green" },
                    { value: 4, status: "green" },
                ],
            },
        ],
    },

    {
        title: "Organization And Culture",
        score: "70.83%",
        categories: [
            {
                title: "Digital Culture And Environment",
                items: [
                    { value: 1, status: "green" },
                    { value: 2, status: "yellow" },
                    { value: 3, status: "green" },
                ],
            },
            {
                title: "Leadership Development",
                items: [
                    { value: 1, status: "green" },
                    { value: 2, status: "green" },
                    { value: 3, status: "green" },
                    { value: 4, status: "green" },
                ],
            },
            {
                title: "Skills & Capacity Building",
                items: [
                    { value: 1, status: "yellow" },
                    { value: 2, status: "yellow" },
                    { value: 3, status: "yellow" },
                ],
            },
        ],
    },

    {
        title: "Operations And Execution",
        score: "80.00%",
        categories: [
            {
                title: "Business Processes",
                items: [
                    { value: 1, status: "green" },
                    { value: 2, status: "yellow" },
                    { value: 3, status: "yellow" },
                    { value: 4, status: "green" },
                ],
            },
        ],
    },

    {
        title: "Business Continuity",
        score: "90.59%",
        categories: [
            {
                title: "Risk Management",
                items: [
                    { value: 1, status: "green" },
                    { value: 2, status: "green" },
                    { value: 3, status: "green" },
                    { value: 4, status: "green" },
                    { value: 5, status: "green" },
                ],
            },
            {
                title: "Business Continuity",
                items: [
                    { value: 1, status: "green" },
                    { value: 2, status: "gray" },
                    { value: 3, status: "gray" },
                    { value: 4, status: "green" },
                    { value: 5, status: "gray" },
                    { value: 6, status: "gray" },
                    { value: 7, status: "green" },
                ],
            },
        ],
    },

    {
        title: " Information Technology",
        score: "75.65%",
        categories: [
            {
                title: "Support Systems",
                items: [
                    { value: 1, status: "gray" },
                    { value: 2, status: "green" },
                    { value: 3, status: "green" },
                    { value: 4, status: "green" },
                ],
            },
            {
                title: " IT Infrastructure",
                items: [
                    { value: 1, status: "yellow" },
                    { value: 2, status: "green" },
                    { value: 3, status: "green" },
                    { value: 4, status: "gray" },
                    { value: 5, status: "green" },
                    { value: 6, status: "green" },
                    { value: 7, status: "green" },
                ],
            },
        ],
    },
    {
        title: "Comprehensive Governance",
        score: "17.65%",
        categories: [
            {
                title: "Governance Platforms",
                items: [
                    { value: 1, status: "green" },
                    { value: 2, status: "green" },
                    { value: 3, status: "green" },
                    { value: 4, status: "green" },
                    { value: 5, status: "green" },
                    { value: 6, status: "green" },
                    { value: 7, status: "green" },
                    { value: 8, status: "green" },
                ],
            },
        ],
    },
    {
        title: " Channels and Services",
        score: "100%",
        categories: [
            {
                title: "Service Quality",
                items: [
                    { value: 1, status: "green" },
                    { value: 2, status: "green" },
                    { value: 3, status: "green" },
                    { value: 4, status: "green" },
                ],
            },
            {
                title: "User Relationship",
                items: [
                    { value: 1, status: "green" },
                    { value: 2, status: "yellow" },
                    { value: 2, status: "yellow" },
                ],
            },
        ],
    },
    {
        title: " Beneficiary Centralization",
        score: "60.65%",
        categories: [
            {
                title: "User Engagement",
                items: [
                    { value: 1, status: "yellow" },
                    { value: 2, status: "yellow" },
                    { value: 3, status: "yellow" },
                    { value: 4, status: "yellow" },
                ],
            },
            {
                title: " User Relationship",
                items: [
                    { value: 1, status: "yellow" },
                    { value: 2, status: "red" },
                ],
            },
        ],
    },
    {
        title: "Government Data",
        score: "87.65%",
        categories: [
            {
                title: "Data Governance",
                items: [
                    { value: 1, status: "green" },
                    { value: 2, status: "yellow" },
                    { value: 3, status: "yellow" },
                    { value: 4, status: "yellow" },
                ],
            },
            {
                title: " Data Usage & Availability",
                items: [
                    { value: 1, status: "green" },
                    { value: 2, status: "yellow" },
                    { value: 2, status: "yellow" },
                ],
            },
        ],
    },
    {
        title: "Research And Innovation",
        score: "17.65%",
        categories: [
            {
                title: "Innovation",
                items: [
                    { value: 1, status: "red" },
                    { value: 2, status: "red" },
                    { value: 3, status: "red" },
                    { value: 4, status: "red" },
                ],
            },
            {
                title: "Creative Solutions",
                items: [
                    { value: 1, status: "yellow" },
                    { value: 2, status: "red" },
                ],
            },
        ],
    },
];
