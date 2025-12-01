import type { User } from "../../types/type";
import { axiosClient } from "../axiosClient";
import { loginURL } from "./urls";


export async function loginUser(user: Partial<User>): Promise<User> {   
const url = loginURL();
const response = await axiosClient.post<User>(url.href, user);
return response.data;
}