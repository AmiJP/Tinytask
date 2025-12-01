import { useMutation } from "@tanstack/react-query";
import { createLink } from "../../api/share/createLink";


export const useCreateShareLink = () => {
  return useMutation({
    mutationFn: createLink,
    onSuccess: (data) => {
      console.log("✅ Share link created:", data);
    },
    onError: (error: any) => {
      console.error("Error creating share link:", error.message);
    },
  });
};
