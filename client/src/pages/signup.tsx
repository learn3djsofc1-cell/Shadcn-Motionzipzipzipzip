import { useState } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { signupSchema } from "@shared/schema";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { Lock, ArrowRight, Eye, EyeOff, CheckCircle2, Copy, Shield, Sparkles, Zap, Fingerprint } from "lucide-react";
import { z } from "zod";
import swyftpayLogo from "@assets/Frame_1171275091_1768299715980.png";

const formSchema = signupSchema.extend({
  confirmPassword: z.string(),
}).refine(data => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type SignupFormValues = z.infer<typeof formSchema>;

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [generatedZkId, setGeneratedZkId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const { signup, isSigningUp } = useAuth();
  const { toast } = useToast();

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      password: "",
      confirmPassword: "",
    },
  });

  const onSubmit = async (data: SignupFormValues) => {
    try {
      const response = await signup(data.password);
      setGeneratedZkId(response.zkId);
      toast({ title: "Account created!" });
    } catch (error: any) {
      toast({ 
        title: "Signup failed", 
        description: error?.message || "Something went wrong",
        variant: "destructive"
      });
    }
  };

  const copyZkId = () => {
    if (generatedZkId) {
      navigator.clipboard.writeText(generatedZkId);
      setCopied(true);
      toast({ title: "ZK ID copied!" });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const goToDashboard = () => {
    window.location.href = "/dashboard";
  };

  if (generatedZkId) {
    return (
      <div className="min-h-screen bg-[#0B1630] flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Card className="bg-[#0F2A44] border border-white/10 shadow-2xl">
            <CardContent className="pt-10 pb-8 px-8 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="w-16 h-16 bg-[#CFF6FF] rounded-2xl flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 className="w-8 h-8 text-black" />
              </motion.div>
              
              <h1 className="text-2xl font-bold mb-2 text-[#E9FBFF]">You're In!</h1>
              <p className="text-[#E9FBFF]/50 mb-8">
                Save your ZK ID somewhere safe. It's your only way to access your account.
              </p>

              <div className="bg-[#0B1630]/50 border border-[#CFF6FF]/30 rounded-xl p-4 mb-6">
                <div className="flex items-center gap-2 mb-3">
                  <Fingerprint className="w-4 h-4 text-[#CFF6FF]" />
                  <span className="text-xs font-medium text-[#CFF6FF] uppercase tracking-wider">Your ZK ID</span>
                </div>
                <div className="flex items-center gap-2">
                  <code className="flex-1 bg-[#0B1630] rounded-lg px-4 py-3 text-sm font-mono break-all text-left text-[#E9FBFF]/80 border border-white/10">
                    {generatedZkId}
                  </code>
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={copyZkId}
                    className="border-[#CFF6FF]/30 text-[#CFF6FF] hover:bg-[#CFF6FF]/10 h-11 w-11"
                  >
                    {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              <div className="bg-[#CFF6FF]/5 border border-[#CFF6FF]/20 rounded-xl p-4 mb-8 text-left">
                <div className="flex gap-3">
                  <Shield className="w-5 h-5 text-[#CFF6FF] flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-[#E9FBFF]/60">
                    <strong className="text-[#CFF6FF]">Important:</strong> We can't recover your ZK ID. 
                    Write it down or store it in a password manager.
                  </p>
                </div>
              </div>

              <Button 
                className="w-full h-12 bg-[#CFF6FF] hover:bg-[#CFF6FF]/90 text-black font-semibold rounded-xl" 
                onClick={goToDashboard}
              >
                Go to Dashboard
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0B1630] flex">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-[#CFF6FF]/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/3 w-[300px] h-[300px] bg-[#CFF6FF]/10 rounded-full blur-[100px]" />
        </div>

        <div className="relative z-10 flex flex-col justify-center px-12 xl:px-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link href="/" className="inline-flex items-center gap-2.5 mb-12">
              <img src={swyftpayLogo} alt="GhostTap" className="w-10 h-10" />
              <span className="text-xl font-bold text-[#CFF6FF]">GhostTap</span>
            </Link>

            <h1 className="text-4xl xl:text-5xl font-bold text-[#E9FBFF] mb-4 leading-tight">
              Join the
              <br />
              <span className="text-[#CFF6FF]">Privacy Revolution.</span>
            </h1>

            <p className="text-[#E9FBFF]/50 text-lg mb-10 max-w-md leading-relaxed">
              No email. No phone. No personal data. Just a password and your unique ZK ID.
            </p>

            <div className="space-y-4">
              {[
                { icon: Sparkles, text: "Account created in seconds" },
                { icon: Fingerprint, text: "Anonymous ZK identity" },
                { icon: Zap, text: "Instant crypto-to-card access" },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#CFF6FF]/10 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-[#CFF6FF]" />
                  </div>
                  <span className="text-[#E9FBFF]/70">{feature.text}</span>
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
          <div className="text-center mb-8 lg:hidden">
            <Link href="/" className="inline-flex items-center gap-2 mb-6">
              <img src={swyftpayLogo} alt="GhostTap" className="w-10 h-10" />
              <span className="text-xl font-bold text-[#CFF6FF]">GhostTap</span>
            </Link>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold mb-2 text-[#E9FBFF]">Create Account</h1>
            <p className="text-[#E9FBFF]/50">Set a password to generate your ZK ID</p>
          </div>

          <Card className="bg-[#0F2A44] border border-white/10 shadow-2xl">
            <CardContent className="pt-8 pb-8 px-8">
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[#E9FBFF]/70">Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#E9FBFF]/30" />
                            <Input 
                              type={showPassword ? "text" : "password"}
                              placeholder="Create a strong password" 
                              className="pl-11 pr-11 h-12 bg-[#0B1630]/50 border-white/10 text-[#E9FBFF] placeholder:text-[#E9FBFF]/30 focus:border-[#CFF6FF] focus:ring-[#CFF6FF]/20 rounded-xl"
                              {...field} 
                            />
                            <button
                              type="button"
                              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#E9FBFF]/30 hover:text-[#CFF6FF] transition-colors"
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

                  <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-[#E9FBFF]/70">Confirm Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#E9FBFF]/30" />
                            <Input 
                              type={showPassword ? "text" : "password"}
                              placeholder="Confirm password" 
                              className="pl-11 h-12 bg-[#0B1630]/50 border-white/10 text-[#E9FBFF] placeholder:text-[#E9FBFF]/30 focus:border-[#CFF6FF] focus:ring-[#CFF6FF]/20 rounded-xl"
                              {...field} 
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <Button 
                    type="submit" 
                    className="w-full h-12 bg-[#CFF6FF] hover:bg-[#CFF6FF]/90 text-black font-semibold rounded-xl" 
                    disabled={isSigningUp}
                  >
                    {isSigningUp ? "Creating..." : "Generate My ZK ID"}
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              </Form>

              <div className="mt-6 text-center">
                <p className="text-sm text-[#E9FBFF]/40">
                  Already have an account?{" "}
                  <Link href="/login" className="text-[#CFF6FF] font-medium hover:underline">
                    Sign in
                  </Link>
                </p>
              </div>
            </CardContent>
          </Card>

          <p className="text-center text-sm text-[#E9FBFF]/30 mt-6">
            <Link href="/" className="hover:text-[#CFF6FF] transition-colors">
              Back to home
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
