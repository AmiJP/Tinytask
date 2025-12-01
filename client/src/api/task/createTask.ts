import type { Task } from "../../types/type";
import { axiosClient } from "../axiosClient";
import { addTaskURL } from "./urls";

export const createTask = async (task: Partial<Task>) => {
  const url = addTaskURL()
  const response = await axiosClient.post<Task>(url.href, task);
  return response.data;
}