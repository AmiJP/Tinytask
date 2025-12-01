import { baseURL } from "../url";

export const baseTaskURL = () => {
  const url = new URL(baseURL);
  url.pathname += "share/";
  return url;
};

export const createShareURL = () => {
  const url = baseTaskURL();
  url.pathname += "create/";
  return url;
}

export const getShareURL = (shareId: string) => {
  const url = baseTaskURL();
  url.pathname += `${shareId}/`;
  return url;
}