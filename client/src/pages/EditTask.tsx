import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormControl,
} from "@/components/ui/form";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { useUpdateTask } from "@/hooks/task/useUpdateTask";
import { useTask } from "@/hooks/task/useTask";

const taskSchema = z.object({
  title: z.string(),
  notes: z.string().optional(),
  status: z.enum(["TODO", "DONE"]),
});

type TaskFormValues = z.infer<typeof taskSchema>;

export default function EditTask() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const updateTask = useUpdateTask();
  const { data: taskData, isLoading, isError, error } = useTask(id!);

  const form = useForm<TaskFormValues>({
    resolver: zodResolver(taskSchema),
    defaultValues: {
      title: "",
      notes: "",
      status: "TODO",
    },
  });

 
  useEffect(() => {
    if (taskData) {
      const task =
        taskData.data?.data ??
        taskData.data ??
        taskData;

      if (!task) return;

      form.reset({
        title: task.title ?? "",
        notes: task.notes ?? "",
        status: task.status ?? "TODO",
      });
    }
  }, [taskData, form]);

  function onSubmit(values: TaskFormValues) {
    updateTask.mutate(
      { id: id!, task: values },
      {
        onSuccess: () => navigate("/dashboard"),
      }
    );
  }

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div className="text-red-500">{(error as Error).message}</div>;

  return (
    <div className="max-w-xl mx-auto mt-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Edit Task</CardTitle>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

              {/* Title */}
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />

              {/* Notes */}
              <FormField
                control={form.control}
                name="notes"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Notes</FormLabel>
                    <FormControl>
                      <Textarea {...field} />
                    </FormControl>
                  </FormItem>
                )}
              />

              {/* Status */}
              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status</FormLabel>
                    <FormControl>
                      <Select value={field.value} onValueChange={field.onChange}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select status" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="TODO">TODO</SelectItem>
                          <SelectItem value="DONE">DONE</SelectItem>
                        </SelectContent>
                      </Select>
                    </FormControl>
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full">Update Task</Button>

            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
