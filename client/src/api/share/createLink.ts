import { axiosClient } from "../axiosClient";
import { createShareURL } from "./urls";


export const createLink = async (data:any) => {
  const url = createShareURL()
  const response = await axiosClient.post(url.href, data);
  return response.data;
}
