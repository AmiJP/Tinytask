import { createTask } from "../../api/task/createTask";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const useAddTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (task: any) => createTask(task),

    onSuccess: (result) => {
      const newTask = result.data;

      queryClient.setQueryData(["tasks"], (oldData: any) => {
        if (!oldData) return { data: [newTask] };

        // If backend returned { data: [] }
        if (!Array.isArray(oldData.data)) return oldData;

        return {
          ...oldData,
          data: [...oldData.data, newTask],
        };
      });

      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },

    onError: (error) => {
      console.error(error);
    },
  });
};
