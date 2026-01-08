import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { loginSchema } from "@shared/schema";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { KeyRound, Lock, ArrowRight, Eye, EyeOff, Shield } from "lucide-react";
import { z } from "zod";
import etheraPayLogo from "@assets/Frame_1171275056_1767537137073.png";

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const { login, isLoggingIn } = useAuth();
  const { toast } = useToast();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      zkId: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      await login(data);
      toast({ title: "Welcome back!" });
      window.location.href = "/dashboard";
    } catch (error: any) {
      toast({ 
        title: "Login failed", 
        description: error?.message || "Invalid ZK ID or password",
        variant: "destructive"
      });
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 mb-6" data-testid="link-logo">
            <img src={etheraPayLogo} alt="EtheraPay" className="w-10 h-10 rounded-full" />
            <span className="text-xl font-bold text-white">EtheraPay</span>
          </Link>
          <h1 className="text-3xl font-bold mb-2 text-white" data-testid="text-login-title">Welcome Back</h1>
          <p className="text-white/70">Enter your ZK ID to access your account</p>
        </div>

        <Card className="bg-[#111] backdrop-blur-sm shadow-2xl border border-white/10">
          <CardContent className="pt-6">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-[#D7FE51]/10 flex items-center justify-center">
                <Shield className="w-8 h-8 text-[#D7FE51]" />
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="zkId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/80">ZK ID</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D7FE51]/60" />
                          <Input 
                            placeholder="zk_xxxx..." 
                            className="pl-10 bg-black border-[#D7FE51]/50 text-white placeholder:text-white/40 focus:border-[#D7FE51] focus:ring-[#D7FE51]"
                            data-testid="input-zkid"
                            {...field} 
                          />
                        </div>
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
                      <FormLabel className="text-white/80">Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D7FE51]/60" />
                          <Input 
                            type={showPassword ? "text" : "password"}
                            placeholder="Enter your password" 
                            className="pl-10 pr-10 bg-black border-[#D7FE51]/50 text-white placeholder:text-white/40 focus:border-[#D7FE51] focus:ring-[#D7FE51]"
                            data-testid="input-password"
                            {...field} 
                          />
                          <button
                            type="button"
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#D7FE51]"
                            onClick={() => setShowPassword(!showPassword)}
                            data-testid="button-toggle-password"
                          >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                          </button>
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button 
                  type="submit" 
                  className="w-full bg-[#D7FE51] hover:bg-[#C4E946] text-black font-semibold py-6" 
                  disabled={isLoggingIn}
                  data-testid="button-login"
                >
                  {isLoggingIn ? "Signing in..." : "Sign In"}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </Form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500">
                Don't have an account?{" "}
                <Link href="/signup" className="text-[#D7FE51] font-medium hover:underline" data-testid="link-signup">
                  Create one
                </Link>
              </p>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-sm text-white/60 mt-6">
          <Link href="/" className="hover:text-white hover:underline transition-colors" data-testid="link-back-home">
            Back to home
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
