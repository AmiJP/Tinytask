import { useQuery } from "@tanstack/react-query";
import { getTask } from "../../api/task/getTask";


export const useTask =  (id:string) => {
    return useQuery({
        queryKey: ["tasks",id],
        queryFn: () => getTask(id)
    })
}