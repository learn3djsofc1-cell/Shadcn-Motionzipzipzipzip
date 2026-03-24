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
import { KeyRound, Lock, ArrowRight, Eye, EyeOff, Shield, Zap, CreditCard, Fingerprint } from "lucide-react";
import { AnimatedHexGrid, FloatingOrb, ParticleField, PulsingRing, GlowLine, AnimatedShieldIcon } from "@/components/ui/svg-animations";
import { z } from "zod";
const nexafinLogo = "/nexafin-logo.png";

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
    <div className="min-h-screen bg-black flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <AnimatedHexGrid opacity={0.04} />
        <ParticleField count={20} className="opacity-30" />
        <div className="absolute inset-0">
          <FloatingOrb className="bg-[#D9FF9A]/20 blur-[120px]" size={400} delay={0} />
          <FloatingOrb className="bg-[#D9FF9A]/10 blur-[100px] bottom-1/4 right-1/4" size={300} delay={2} />
        </div>
        <PulsingRing size={300} className="top-10 right-10 opacity-20" delay={0} />
        <PulsingRing size={200} className="bottom-20 left-10 opacity-15" delay={1.5} />

        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/" className="inline-flex items-center gap-2.5 mb-12">
              <img src={nexafinLogo} alt="Nexa.Fin" className="w-10 h-10" />
              <span className="text-xl font-bold text-[#D9FF9A]">Nexa.Fin</span>
            </Link>

            <h1 className="text-4xl xl:text-5xl font-bold text-white mb-4 leading-tight">
              Welcome Back
              <br />
              <span className="text-[#D9FF9A]">to Privacy.</span>
            </h1>

            <p className="text-white/50 text-lg mb-10 max-w-md leading-relaxed">
              Your self-custody wallet awaits. Access your virtual cards and crypto balance securely.
            </p>

            <div className="space-y-4">
              {[
                { icon: Fingerprint, text: "Zero-knowledge authentication" },
                { icon: Shield, text: "End-to-end encrypted access" },
                { icon: CreditCard, text: "Instant card management" },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#D9FF9A]/10 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-[#D9FF9A]" />
                  </div>
                  <span className="text-white/70">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="text-center mb-8 lg:hidden relative">
            <div className="absolute inset-0 -m-6 overflow-hidden pointer-events-none">
              <AnimatedHexGrid opacity={0.03} />
              <PulsingRing size={120} className="top-0 right-0 opacity-15" delay={0} />
            </div>
            <Link href="/" className="inline-flex items-center gap-2 mb-6 relative z-10">
              <img src={nexafinLogo} alt="Nexa.Fin" className="w-10 h-10" />
              <span className="text-xl font-bold text-[#D9FF9A]">Nexa.Fin</span>
            </Link>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2 text-white">Sign In</h1>
            <p className="text-white/50">Enter your ZK ID to continue</p>
          </div>

          <Card className="bg-[#111] border border-white/10 shadow-2xl relative overflow-hidden">
            <GlowLine className="top-0" />
            <CardContent className="pt-8 pb-8 px-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <FormField
                    control={form.control}
                    name="zkId"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-white/70">ZK ID</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <KeyRound className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                            <Input 
                              placeholder="zk_xxxx..." 
                              className="pl-11 h-12 bg-black/50 border-white/10 text-white placeholder:text-white/30 focus:border-[#D9FF9A] focus:ring-[#D9FF9A]/20 rounded-xl"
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
                        <FormLabel className="text-white/70">Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                            <Input 
                              type={showPassword ? "text" : "password"}
                              placeholder="Enter password" 
                              className="pl-11 pr-11 h-12 bg-black/50 border-white/10 text-white placeholder:text-white/30 focus:border-[#D9FF9A] focus:ring-[#D9FF9A]/20 rounded-xl"
                              {...field} 
                            />
                            <button
                              type="button"
                              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 hover:text-[#D9FF9A] transition-colors"
                              onClick={() => setShowPassword(!showPassword)}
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
                    className="w-full h-12 bg-[#D9FF9A] hover:bg-[#D9FF9A]/90 text-black font-semibold rounded-xl" 
                    disabled={isLoggingIn}
                  >
                    {isLoggingIn ? "Signing in..." : "Continue"}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              </Form>

              <div className="mt-6 text-center">
                <p className="text-sm text-white/40">
                  New to Nexa.Fin?{" "}
                  <Link href="/signup" className="text-[#D9FF9A] font-medium hover:underline">
                    Create account
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>

          <p className="text-center text-sm text-white/30 mt-6">
            <Link href="/" className="hover:text-[#D9FF9A] transition-colors">
              Back to home
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
