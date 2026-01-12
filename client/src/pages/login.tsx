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
import { KeyRound, Lock, ArrowRight, Eye, EyeOff, Shield, Zap, CreditCard, Globe } from "lucide-react";
import { z } from "zod";
import swyftpayLogo from "@assets/Frame_1171275086_1768219853618.png";

type LoginFormValues = z.infer<typeof loginSchema>;

function FloatingCard({ delay = 0 }: { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: [0.3, 0.6, 0.3],
        y: [0, -10, 0],
        rotateY: [0, 5, 0]
      }}
      transition={{ 
        duration: 4,
        delay,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      className="absolute w-48 h-28 rounded-xl bg-gradient-to-br from-[#6366f1]/20 to-[#6366f1]/5 border border-[#6366f1]/30 backdrop-blur-sm"
      style={{
        left: `${20 + delay * 15}%`,
        top: `${30 + delay * 10}%`,
        transform: `perspective(1000px) rotateX(10deg)`
      }}
    >
      <div className="p-3">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-6 h-4 bg-[#6366f1]/40 rounded" />
          <div className="flex-1 h-2 bg-white/10 rounded" />
        </div>
        <div className="h-2 bg-white/5 rounded w-3/4 mb-1" />
        <div className="h-2 bg-white/5 rounded w-1/2" />
      </div>
    </motion.div>
  );
}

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

  const features = [
    { icon: Zap, text: "Instant card issuance in under 60 seconds" },
    { icon: Shield, text: "Zero-knowledge privacy protection" },
    { icon: CreditCard, text: "Spend crypto anywhere cards are accepted" },
    { icon: Globe, text: "Non-custodial - you control your funds" }
  ];

  return (
    <div className="min-h-screen bg-black flex">
      {/* Left Side - Animation & Text (Desktop Only) */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-black border-r border-white/5">
        {/* Background Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(#6366f1 1px, transparent 1px), linear-gradient(90deg, #6366f1 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        {/* Floating Cards Animation */}
        <FloatingCard delay={0} />
        <FloatingCard delay={1} />
        <FloatingCard delay={2} />

        {/* Glowing Orb */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-[#6366f1]/20 rounded-full blur-3xl"
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-20">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Link href="/" className="inline-flex items-center gap-3 mb-8">
              <img src={swyftpayLogo} alt="SwyftPay" className="w-12 h-12" />
              <span className="text-2xl font-bold text-[#DFDFD6]">SwyftPay</span>
            </Link>

            <h1 className="text-4xl xl:text-5xl font-bold text-[#DFDFD6] mb-6 leading-tight">
              Crypto to Card,
              <br />
              <span className="text-[#6366f1]">Instantly.</span>
            </h1>

            <p className="text-[#98989F] text-lg mb-10 max-w-md">
              Convert your cryptocurrency into virtual payment cards with complete privacy. 
              No custody, no tracking, just sovereign spending.
            </p>

            <div className="space-y-4">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#6366f1]/10 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-[#6366f1]" />
                  </div>
                  <span className="text-[#DFDFD6]">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-4 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          {/* Mobile Logo */}
          <div className="text-center mb-8 lg:hidden">
            <Link href="/" className="inline-flex items-center gap-2 mb-6" data-testid="link-logo">
              <img src={swyftpayLogo} alt="SwyftPay" className="w-10 h-10" />
              <span className="text-xl font-bold text-[#DFDFD6]">SwyftPay</span>
            </Link>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2 text-[#DFDFD6]" data-testid="text-login-title">Welcome Back</h1>
            <p className="text-[#98989F]">Enter your ZK ID to access your account</p>
          </div>

          <Card className="bg-[#111] backdrop-blur-sm shadow-2xl border border-white/10">
            <CardContent className="pt-6">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-[#6366f1]/10 flex items-center justify-center">
                  <Shield className="w-8 h-8 text-[#6366f1]" />
                </div>
              </div>

              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                  <FormField
                    control={form.control}
                    name="zkId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[#DFDFD6]">ZK ID</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6366f1]/60" />
                            <Input 
                              placeholder="zk_xxxx..." 
                              className="pl-10 bg-black border-[#6366f1]/50 text-[#DFDFD6] placeholder:text-[#98989F] focus:border-[#6366f1] focus:ring-[#6366f1]"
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
                        <FormLabel className="text-[#DFDFD6]">Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#6366f1]/60" />
                            <Input 
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter your password" 
                              className="pl-10 pr-10 bg-black border-[#6366f1]/50 text-[#DFDFD6] placeholder:text-[#98989F] focus:border-[#6366f1] focus:ring-[#6366f1]"
                              data-testid="input-password"
                              {...field} 
                            />
                            <button
                              type="button"
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#6366f1]"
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
                    className="w-full bg-[#6366f1] hover:bg-[#4f46e5] text-black font-semibold py-6" 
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
                  <Link href="/signup" className="text-[#6366f1] font-medium hover:underline" data-testid="link-signup">
                    Create one
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>

          <p className="text-center text-sm text-[#98989F] mt-6">
            <Link href="/" className="hover:text-[#DFDFD6] hover:underline transition-colors" data-testid="link-back-home">
              Back to home
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
