import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import {  z } from "zod";
import { useNavigate } from "react-router-dom";
import  { useState } from "react";
import { Button } from "@/components/ui/button";
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } 
  from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useLogin } from "@/hooks/user/useLogin";

import { useSetAtom } from "jotai";
import { setAuthUserAtom, setAuthTokenAtom } from "@/atoms/authAtom";



const formSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(4, "Password required"),
});

function LoginPage() {
  const loginMutation = useLogin();
  const navigate = useNavigate();
  const [errorMessage, setErrorMessage] = useState("");
   // ✅ Jotai setters
  const setAuthUser = useSetAtom(setAuthUserAtom);
  const setAuthToken = useSetAtom(setAuthTokenAtom);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    loginMutation.mutate(values, {
      onSuccess: (data) => {
        console.log("Login success:", data);

        // 🔥 Store user to Jotai
        setAuthUser(data.user);

        // 🔥 Because backend uses session, store fake token
        setAuthToken("session");

        navigate("/dashboard");
      },
      onError: () => console.error("Login error:", setErrorMessage("Invalid email or password")),
    });
  }

  return (
    <div className="flex justify-center mt-10">
      <Card className="w-[400px]">
        <CardHeader>
          <CardTitle className="text-2xl text-center">Login</CardTitle>
        </CardHeader>

        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">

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

              <Button type="submit" className="w-full">Login</Button>

            </form>
          </Form>
        </CardContent>
        {errorMessage && (
          <div className="text-red-500 text-center mb-4">
            {errorMessage}
          </div>
        )}
      </Card>
    </div>
  );
}

export default LoginPage;
