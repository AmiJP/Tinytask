import type { Task } from "../../types/type";
import { axiosClient } from "../axiosClient";
import { updateTaskURL } from "./urls";

export async function updateTask(taskId: string, task: Partial<Task>): Promise<Task> {
    const url = updateTaskURL(taskId);
    const response = await axiosClient.put<Task>(url.href, task);
    return response.data;
}