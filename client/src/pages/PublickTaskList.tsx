import { useParams } from "react-router-dom";
import { useGetSharedTasks } from "@/hooks/share/useGetSharedTasks";

export default function PublicTaskList() {
  const { token } = useParams();
  const { data, isLoading, isError } = useGetSharedTasks(token!);
  console.log(token)

  if (isLoading) return <div>Loading shared tasks...</div>;
  if (isError || !data?.success)
    return <div className="text-red-500">Invalid share link</div>;

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Shared Tasks</h1>

      {data.data.map((task: any) => (
        <div key={task.id} className="p-3 border rounded mb-3">
          <p className="font-semibold">{task.title}</p>
          <p className="text-sm opacity-70">{task.notes}</p>
        </div>
      ))}
    </div>
  );
}
