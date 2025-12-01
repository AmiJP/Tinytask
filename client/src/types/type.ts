export interface Task {
    data: any;
    id: string;
    title: string;
    note: string;
    status: "pending" | "in-progress" | "completed";
    userId: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    password: string;
    shareToken?: string;
}