import { useQuery } from "@tanstack/react-query";
import { getShareTask } from "../../api/share/getShareTask";


export const useGetSharedTasks = (token: string) => {
  return useQuery({
    queryKey: ["sharedTasks", token],
    queryFn: () => getShareTask(token),
  });
};
