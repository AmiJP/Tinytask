
import { useQuery } from "@tanstack/react-query";
import { getAccount } from "../../api/user/getAccount";

export const useAccount = ({ enabled = true }: { enabled?: boolean }) => {
    return useQuery({
        queryKey: ["account"],
        queryFn: getAccount,
        enabled,
    });
};