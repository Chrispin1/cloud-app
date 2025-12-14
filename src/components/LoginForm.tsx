import { useFetcher } from "react-router";
import { useEffect, useCallback } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cn } from "@/lib/utils";

import { Button } from "./ui/button";
import { Link } from "react-router";
import { Input } from "@/components/ui/input";
import { GoogleLogo } from "../../public/assets/logo/google";
import {
  Card,
  CardHeader,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from "./ui/card";
import {
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormMessage,
  FormField,
} from "./ui/form";
import { Loader2Icon } from "lucide-react";
import type { SubmitHandler } from "react-hook-form";

const formSchema = z.object({
  email: z.string().min(1, "Email is required"),
  password: z.string().min(8, "Password must be at least 8 characters long"),
});

export default function LoginForm({
  className,
  ...props
}: React.ComponentProps<"div">) {
  const fetcher = useFetcher();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });
  const isLoading = fetcher.state == "idle";

  //handleError
  useEffect(() => {}, []);

  const onSubmit: SubmitHandler<z.infer<typeof formSchema>> = useCallback(
    (values) => {
      fetcher.submit(values, {
        method: "post",
        encType: "application/json",
      });
    },
    [fetcher]
  );
  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle>Welcome back! Sign in to your account.</CardTitle>
          <CardDescription>
            Login with your Google or Apple account
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="grid gap-6">
              <div>
                <Button
                  type="button"
                  variant={"outline"}
                  onClick={() => {}}
                  className="w-full cursor-pointer"
                >
                  <GoogleLogo colorful /> Login with Google
                </Button>
              </div>
              <div className="after:border-border relative text-center after:absolute text-sm after:inset-0 after:top-1/2 after:z-0 after:flex after:items-center after:border-t">
                <span className="bg-card text-muted-foreground z-10 relative">
                  Or continue with
                </span>
              </div>
              <div>
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="johndoe@gmail.com"
                          type="email"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex items-center mt-4">
                        <FormLabel>Password</FormLabel>
                        <Link
                          to="/auth/forgot-password"
                          className="text-sm hover:underline underline-offset-4 ml-auto"
                        >
                          Forgot password
                        </Link>
                      </div>
                      <FormControl>
                        <Input
                          placeholder="•••••••••"
                          className="tracking-wider"
                          type="password"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full mt-4">
                  {isLoading && <Loader2Icon className="animate-spin" />}
                  Login
                </Button>
              </div>
              <div className="text-center">
                Don&apos;t have an account?{" "}
                <Link to="/auth/signup">Signup</Link>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
      <div className="text-muted-foreground *:[a]:hover:text-primary *:[a]:underline *:[a]:underline-offset:4 text-balance text-center">
        By clicking continue, you agree to our <a href="#">Terms of service</a>{" "}
        and <a href="#">Privacy Policy</a>
      </div>
    </div>
  );
}
