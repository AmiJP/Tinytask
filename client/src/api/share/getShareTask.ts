import { axiosClient } from "../axiosClient";
import { getShareURL } from "./urls";

export async function getShareTask(shareId: string): Promise<any> {
  const url = getShareURL(shareId);
  const response = await axiosClient.get<any>(url.href);
  return response.data;
}