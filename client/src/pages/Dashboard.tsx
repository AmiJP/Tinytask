import { Button } from "@/components/ui/button";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";
import { useTasks } from "@/hooks/task/useTasks";
import { useDeleteTask } from "@/hooks/task/useDeleteTask";
import { useCreateShareLink } from "@/hooks/share/useCreateShareLink";


export function Dashboard({ userId}: {userId:any}) {
  const [clicked, setClicked] = useState(false);
  const [shareLink, setShareLink] = useState<string | null>(null);


  const { token } = useParams();
    console.log(token)

  const handleClick = () => {
    setClicked(true);   
    createLink.mutate(
      { userId },
      {
        onSuccess: (data: any) => {
           const backendLink = data.link;
        const token = backendLink.split("/").pop();
        const frontendLink = `http://localhost:5173/${token}`;
          setShareLink(frontendLink); 
        },
      }
    );
  };
  const createLink = useCreateShareLink();

  const navigate = useNavigate();
  const taskQuery = useTasks();
  const deleteTaskMutation = useDeleteTask();

  const handleDelete = (id: string) => {
    deleteTaskMutation.mutate(id, {
      onSuccess: () => {
        console.log("Task Deleted!");
      },
      onError: () => {
        console.error("Error deleting task");
      },
    });
  };

  if (taskQuery.isLoading) return <div>Loading...</div>;
  if (taskQuery.isError)
    return <div className="text-red-500">{taskQuery.error.message}</div>;

  const tasks = taskQuery.data?.data ?? [];

  return (
    <div className="flex flex-col mx-8">
      {/* Header */}
      <div className="m-3">
        <Link to="/create">
          <Button className="my-3 cursor-pointer">Add Task</Button>
        </Link>
         <Button
      className={`px-4 py-2 rounded text-white cursor-pointer m-3 transition-all
        ${clicked ? "bg-blue-800" : "bg-blue-600"}`}
      onClick={handleClick}
    >
      Create Share Link
    </Button>
    <Button
          disabled={!shareLink}
          onClick={() => {
            if (shareLink) {
              navigator.clipboard.writeText(shareLink);
              alert("Link copied!");
            }
          }}
          className="copy-btn mx-3"
        >
          Copy Link
        </Button>
      </div>

      {/* Task Cards */}
      <div className="flex flex-wrap">
        {tasks.map((task) => (
          <Card key={task.id} className="w-[350px] m-4 shadow">
            <CardHeader>
              <CardTitle className="flex justify-between items-center">
                {task.title}
                <Badge
                  className={
                    task.status == "DONE"
                      ? "bg-green-600 text-white"
                      : "bg-yellow-500 text-black"
                  }
                >
                  {task.status}
                </Badge>
              </CardTitle>
            </CardHeader>

            <CardContent>
              <p className="text-gray-700">
                {task.notes && task.notes.trim() !== "" ? task.notes : "No notes added."}
              </p>
            </CardContent>

            <CardFooter className="flex justify-between">
              {/* EDIT */}
              <Button
                onClick={() => navigate(`/edit/${task.id}`)}
                variant="outline"
              >
                Edit
              </Button>

              {/* DELETE */}
              <Button
                onClick={() => handleDelete(task.id)}
                variant="destructive"
              >
                Delete
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
