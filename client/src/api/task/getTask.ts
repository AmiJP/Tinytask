import type { Task } from "../../types/type";
import { axiosClient } from "../axiosClient";
import { getTaskURL } from "./urls";

export async function getTask(taskId: string): Promise<Task> {
  const url = getTaskURL(taskId);
  const response = await axiosClient.get<Task>(url.href);
  return response.data;
}