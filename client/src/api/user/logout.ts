import axios from "axios";
import { logoutURL } from "./urls";


export async function logoutUser(): Promise<void> {
   const url = logoutURL();
   const response = await axios.post<void>(url.href);
   return response.data;
}