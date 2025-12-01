import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteTask } from "../../api/task/deleteTask";

export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (taskId: string) => deleteTask(taskId),

    onSuccess: (_, taskId) => {
      // taskId is accessible HERE
      console.log("Deleting task:", taskId);

      queryClient.setQueryData(["tasks"], (oldData: any) => {
        if (!oldData || !Array.isArray(oldData.data)) {
          console.warn("oldData.data is not an array", oldData);
          return oldData;
        }

        return {
          ...oldData,
          data: oldData.data.filter((t: any) => t.id !== taskId),
        };
      });
    },

    onError: (error) => {
      console.error("Delete error:", error);
    },
  });
};
