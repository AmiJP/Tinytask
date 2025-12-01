import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } 
  from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useRegister } from "@/hooks/user/useRegister";

const formSchema = z.object({
  name: z.string().min(2, "Name required").max(50),
  email: z.string().email("Invalid email"),
  password: z.string().min(4, "Min 4 chars"),
});

import  { useState } from "react";

function RegisterPage() {
  const navigate  = useNavigate();
  const registerMutation = useRegister();
  const [userExists, setUserExists] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setUserExists(false);
    registerMutation.mutate(values, {
      onSuccess: (res) => {
        if (res.success === false) {
          setUserExists(true);
          console.log("User exists");
        } else {
          setUserExists(false);
          console.log("User registered");
          navigate("/login");
        }
      },
      onError: (err) => {
        setUserExists(false);
        console.error("Register error:", err);
      },
    });
  }

  return (
    <div className="flex justify-center mt-10">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Register</CardTitle>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

              {/* Name */}
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Email */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your email" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Password */}
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="******" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="submit" className="w-full">Register</Button>

            </form>
          </Form>
        </CardContent>
        {userExists && (<p className="text-red-500 text-center">User already exists</p>
        )}
      </Card>
    </div>
  );
}

export default RegisterPage;
