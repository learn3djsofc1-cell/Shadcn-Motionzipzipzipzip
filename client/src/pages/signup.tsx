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
import { Lock, ArrowRight, Eye, EyeOff, CheckCircle2, Copy, Shield, Sparkles } from "lucide-react";
import { z } from "zod";
import etheraPayLogo from "@assets/Frame_1171275056_1767537137073.png";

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
      toast({ title: "Account created successfully!" });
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
      toast({ title: "ZK ID copied to clipboard" });
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const goToDashboard = () => {
    window.location.href = "/dashboard";
  };

  if (generatedZkId) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <Card className="bg-[#111] backdrop-blur-sm shadow-2xl border border-white/10">
            <CardContent className="pt-6 text-center">
              <div className="w-16 h-16 bg-[#D7FE51]/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-8 h-8 text-[#D7FE51]" />
              </div>
              
              <h1 className="text-2xl font-bold mb-2 text-white" data-testid="text-success-title">Account Created!</h1>
              <p className="text-white/60 mb-6">
                Your unique ZK ID has been generated. Save it securely - you'll need it to log in.
              </p>

              <div className="bg-[#D7FE51]/5 border-2 border-[#D7FE51] rounded-lg p-4 mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <Shield className="w-5 h-5 text-[#D7FE51]" />
                  <span className="text-sm font-medium text-[#D7FE51]">Your ZK ID</span>
                </div>
                <div className="flex items-center gap-2">
                  <code 
                    className="flex-1 bg-black rounded px-3 py-2 text-sm font-mono break-all text-left border border-[#D7FE51]/50 text-white"
                    data-testid="text-zkid"
                  >
                    {generatedZkId}
                  </code>
                  <Button 
                    variant="outline" 
                    size="icon"
                    onClick={copyZkId}
                    className="border-[#D7FE51] text-[#D7FE51] hover:bg-[#D7FE51]/10"
                    data-testid="button-copy-zkid"
                  >
                    {copied ? <CheckCircle2 className="w-4 h-4 text-[#D7FE51]" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6 text-left">
                <p className="text-sm text-amber-800">
                  <strong>Important:</strong> Save your ZK ID somewhere safe. This is your only way to access your account. We cannot recover it for you.
                </p>
              </div>

              <Button 
                className="w-full bg-[#D7FE51] hover:bg-[#C4E946] text-black font-semibold py-6" 
                onClick={goToDashboard}
                data-testid="button-go-dashboard"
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
          <h1 className="text-3xl font-bold mb-2 text-white" data-testid="text-signup-title">Create Your Account</h1>
          <p className="text-white/70">Set a password and we'll generate your unique ZK ID</p>
        </div>

        <Card className="bg-[#111] backdrop-blur-sm shadow-2xl border border-white/10">
          <CardContent className="pt-6">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-[#D7FE51]/10 flex items-center justify-center">
                <Sparkles className="w-8 h-8 text-[#D7FE51]" />
              </div>
            </div>

            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
                            placeholder="Create a strong password" 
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

                <FormField
                  control={form.control}
                  name="confirmPassword"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-white/80">Confirm Password</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D7FE51]/60" />
                          <Input 
                            type={showPassword ? "text" : "password"}
                            placeholder="Confirm your password" 
                            className="pl-10 bg-black border-[#D7FE51]/50 text-white placeholder:text-white/40 focus:border-[#D7FE51] focus:ring-[#D7FE51]"
                            data-testid="input-confirm-password"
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
                  className="w-full bg-[#D7FE51] hover:bg-[#C4E946] text-black font-semibold py-6" 
                  disabled={isSigningUp}
                  data-testid="button-signup"
                >
                  {isSigningUp ? "Creating account..." : "Generate My ZK ID"}
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </form>
            </Form>

            <div className="mt-6 text-center">
              <p className="text-sm text-white/60">
                Already have an account?{" "}
                <Link href="/login" className="text-[#D7FE51] font-medium hover:underline" data-testid="link-login">
                  Sign in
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
