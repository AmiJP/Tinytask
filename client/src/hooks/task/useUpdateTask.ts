import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateTask } from "../../api/task/updateTask"
import type { Task } from "../../types/type";

export const useUpdateTask = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: ({id,task} : {id:string, task:Partial<Task>}) => updateTask(id,task),

       onSuccess: (result, {id}) => {
        if(result.data) {
            queryClient.setQueryData(["tasks"],(oldTask:any) => {
                return oldTask.map((ele:any) => {
                    if(ele.id == id) {
                        return result.data
                    }
                    return ele
                })
            })
        }
       },
        onError: (error) => {
      console.error(error);
    },

    })
}

