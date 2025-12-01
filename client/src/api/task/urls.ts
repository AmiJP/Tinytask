import { baseURL } from "../url";

export const baseTaskURL = () => {
  const url = new URL(baseURL);
  url.pathname += "task/";
  return url;
};

export const addTaskURL = () => {
  const url = baseTaskURL();
  url.pathname += "create/";
  return url;
}

export const getTaskURL = (taskId: string) => {
  const url = baseTaskURL();
  url.pathname += `${taskId}/`;
  return url;
}

export const updateTaskURL = (taskId: string) => {
  const url = baseTaskURL();
  url.pathname += `${taskId}/`;
  return url;
}

export const deleteTaskURL = (taskId: string) => {
  const url = baseTaskURL();
  url.pathname += `${taskId}/`;
  return url;
}

export const getAllTasksURL = () => {
  return baseTaskURL();
}       

