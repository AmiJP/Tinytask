import type { Task } from "../../types/type";
import { axiosClient } from "../axiosClient";
import { getAllTasksURL } from "./urls";

export async function getTasks(): Promise<Task[]> {
  const url = getAllTasksURL();
  const response = await axiosClient.get<Task[]>(url.href);
  return response.data;
}