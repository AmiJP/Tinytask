import { axiosClient } from "../axiosClient";
import { getUserUrl } from "./urls";

export async function getAccount(userId:string): Promise<void> {
const url = getUserUrl(userId);
const response = await axiosClient.get<void>(url.href);
return response.data;
}