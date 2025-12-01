import { axiosClient } from "../axiosClient";
import { deleteTaskURL } from "./urls";

export async function deleteTask(taskId: string): Promise<void> {
  const url = deleteTaskURL(taskId);
  await axiosClient.delete(url.href);
}