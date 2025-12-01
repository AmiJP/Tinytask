import type {  User } from "../../types/type";
import { axiosClient } from "../axiosClient";
import { registerURL } from "./urls";

export async function registerUser(user: Partial<User>): Promise<User> {
    const url = registerURL();
    const response = await axiosClient.post<User>(url.href, user);
    return response.data;
}