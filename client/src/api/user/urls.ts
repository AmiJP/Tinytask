import { baseURL } from "../url";

export const baseTaskURL = () => {
  const url = new URL(baseURL);
  url.pathname += "user/";
  return url;
};

export const loginURL = () => {
  const url = baseTaskURL();
  url.pathname += "login/";
  return url;
}

export const registerURL = () => {
  const url = baseTaskURL();
  url.pathname += "register";
  return url;
}

export const logoutURL = () => {
  const url = baseTaskURL();
  url.pathname += "logout/";
  return url;
}

export const getUserUrl = (userId:string) => {
  const url = baseTaskURL();
  url.pathname += `${userId}/`;
  return url;
}