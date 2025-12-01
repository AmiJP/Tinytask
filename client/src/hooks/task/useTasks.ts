import { useQuery } from "@tanstack/react-query";
import { getTasks } from "../../api/task/getTasks";


export const useTasks = () => {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: getTasks,
  });
}