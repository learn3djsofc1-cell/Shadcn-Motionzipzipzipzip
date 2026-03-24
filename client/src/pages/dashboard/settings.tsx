import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Shield,
  Smartphone,
  CheckCircle2,
  ArrowRight,
  User,
  Bell,
  Lock,
  KeyRound,
  Eye,
  EyeOff,
  ChevronRight,
  Fingerprint,
  Globe,
  AlertTriangle,
  Loader2,
} from "lucide-react";
import { GlowLine, useMotionSafe, AnimatedVerificationBadge, PageTransitionWrapper } from "@/components/ui/svg-animations";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

interface VerificationLevel {
  id: string;
  name: string;
  description: string;
  limit: string;
  requirements: string[];
  completed: boolean;
  current: boolean;
}

const verificationLevels: VerificationLevel[] = [
  {
    id: "basic",
    name: "Basic",
    description: "No verification required",
    limit: "$250/month",
    requirements: ["Email verification"],
    completed: true,
    current: true,
  },
  {
    id: "standard",
    name: "Standard",
    description: "Privacy-preserving verification",
    limit: "$2,500/month",
    requirements: ["Age attestation (18+)", "Country attestation"],
    completed: false,
    current: false,
  },
  {
    id: "premium",
    name: "Premium",
    description: "Full identity verification",
    limit: "$25,000/month",
    requirements: ["Government ID", "Proof of address", "Selfie verification"],
    completed: false,
    current: false,
  },
];

type SettingsSection = "profile" | "security" | "verification" | "notifications";

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState<SettingsSection>("profile");
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [transactionAlerts, setTransactionAlerts] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [showZkId, setShowZkId] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();
  const motionSafe = useMotionSafe();

  const handleSaveProfile = () => {
    toast({ title: "Profile updated successfully" });
  };

  const handleEnable2FA = () => {
    setTwoFactorEnabled(!twoFactorEnabled);
    toast({ 
      title: twoFactorEnabled ? "2FA disabled" : "2FA enabled",
      description: twoFactorEnabled ? "Two-factor authentication disabled" : "Your account is now more secure"
    });
  };

  const navItems = [
    { id: "profile" as const, label: "Profile", icon: User, desc: "Personal information" },
    { id: "security" as const, label: "Security", icon: Lock, desc: "Password & 2FA" },
    { id: "verification" as const, label: "Verification", icon: Shield, desc: "Increase limits" },
    { id: "notifications" as const, label: "Notifications", icon: Bell, desc: "Alert preferences" },
  ];

  const currentLevel = verificationLevels.find(l => l.current);
  const completedSteps = verificationLevels.filter(l => l.completed).length;

  return (
    <PageTransitionWrapper className="space-y-8 max-w-6xl mx-auto">
      <div>
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#D9FF9A]/10 border border-[#D9FF9A]/20 mb-3"
        >
          <Lock className="w-3.5 h-3.5 text-[#D9FF9A]" />
          <span className="text-xs text-[#D9FF9A] font-medium">Privacy Settings</span>
        </motion.div>
        <h1 className="text-3xl font-bold text-white">Settings</h1>
        <p className="text-white/50 mt-1">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <Card className="border border-white/10 bg-[#111] rounded-2xl sticky top-6">
            <CardContent className="p-2">
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  whileHover={{ x: 4 }}
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                    activeSection === item.id
                      ? "bg-[#D9FF9A] text-black"
                      : "text-white/70 hover:bg-white/5"
                  }`}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate">{item.label}</p>
                    <p className={`text-xs truncate ${activeSection === item.id ? "text-black/60" : "text-white/40"}`}>
                      {item.desc}
                    </p>
                  </div>
                  <ChevronRight className={`w-4 h-4 flex-shrink-0 ${activeSection === item.id ? "text-black/60" : "text-white/30"}`} />
                </motion.button>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {activeSection === "profile" && (
              <motion.div
                key="profile"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <Card className="border border-white/10 bg-[#111] rounded-2xl">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-white mb-6">Profile Information</h3>
                    
                    <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
                      <div className="relative">
                        <Avatar className="w-24 h-24 border-2 border-[#D9FF9A]/30">
                          <AvatarFallback className="bg-gradient-to-br from-[#D9FF9A] to-[#B8E070] text-black text-3xl">
                            <KeyRound className="w-10 h-10" />
                          </AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#D9FF9A] flex items-center justify-center">
                          <CheckCircle2 className="w-4 h-4 text-black" />
                        </div>
                      </div>
                      <div className="flex-1 space-y-4">
                        <div>
                          <p className="text-white/50 text-sm mb-2">Your ZK ID</p>
                          <div className="flex items-center gap-2">
                            <div className="flex-1 font-mono text-sm text-[#D9FF9A] bg-black/50 px-4 py-3 rounded-xl break-all">
                              {showZkId ? (user?.zkId || "Not logged in") : "••••••••••••••••••••••••••••••••"}
                            </div>
                            <button
                              onClick={() => setShowZkId(!showZkId)}
                              className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
                            >
                              {showZkId ? <EyeOff className="w-4 h-4 text-white/50" /> : <Eye className="w-4 h-4 text-white/50" />}
                            </button>
                          </div>
                          <p className="text-xs text-white/40 mt-2">Your unique privacy-preserving identifier</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                      <div className="space-y-2">
                        <Label className="text-white/70">Display Name</Label>
                        <Input 
                          placeholder="Enter display name" 
                          className="h-12 rounded-xl bg-black/50 border-white/10 text-white placeholder:text-white/30" 
                        />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-white/70">Email (optional)</Label>
                        <Input 
                          type="email" 
                          placeholder="For notifications only" 
                          className="h-12 rounded-xl bg-black/50 border-white/10 text-white placeholder:text-white/30" 
                        />
                      </div>
                    </div>

                    <Button 
                      onClick={handleSaveProfile}
                      className="bg-[#D9FF9A] hover:bg-[#D9FF9A]/90 text-black rounded-xl h-11 px-6 font-semibold"
                    >
                      Save Changes
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeSection === "security" && (
              <motion.div
                key="security"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <Card className="border border-white/10 bg-[#111] rounded-2xl">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-white mb-6">Security Center</h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className={`p-5 rounded-2xl border-2 transition-all cursor-pointer ${
                          twoFactorEnabled 
                            ? "border-[#D9FF9A] bg-[#D9FF9A]/5" 
                            : "border-white/10 bg-white/5 hover:border-white/20"
                        }`}
                        onClick={handleEnable2FA}
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            twoFactorEnabled ? "bg-[#D9FF9A]/20" : "bg-white/10"
                          }`}>
                            <Smartphone className={`w-6 h-6 ${twoFactorEnabled ? "text-[#D9FF9A]" : "text-white/50"}`} />
                          </div>
                          <Switch checked={twoFactorEnabled} />
                        </div>
                        <h4 className="font-semibold text-white mb-1">Two-Factor Auth</h4>
                        <p className="text-sm text-white/50">
                          {twoFactorEnabled ? "Active protection" : "Add extra security"}
                        </p>
                      </motion.div>

                      <motion.div
                        whileHover={{ scale: 1.02 }}
                        className="p-5 rounded-2xl border-2 border-white/10 bg-white/5 hover:border-white/20 transition-all cursor-pointer"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                            <Fingerprint className="w-6 h-6 text-white/50" />
                          </div>
                          <Badge className="bg-white/10 text-white/50">Coming</Badge>
                        </div>
                        <h4 className="font-semibold text-white mb-1">Biometric Login</h4>
                        <p className="text-sm text-white/50">Face ID / Touch ID</p>
                      </motion.div>
                    </div>

                    <div className="p-4 rounded-xl bg-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-[#D9FF9A]/10 flex items-center justify-center">
                          <Globe className="w-5 h-5 text-[#D9FF9A]" />
                        </div>
                        <div>
                          <p className="font-medium text-white">Current Device</p>
                          <p className="text-sm text-white/40">Browser session</p>
                        </div>
                      </div>
                      <Badge className="bg-[#D9FF9A]/10 text-[#D9FF9A] border border-[#D9FF9A]/20">Active</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border border-white/10 bg-[#111] rounded-2xl">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-white mb-6">Change Password</h3>
                    
                    <div className="space-y-4 max-w-md">
                      <div className="space-y-2">
                        <Label className="text-white/70">Current Password</Label>
                        <Input type="password" className="h-12 rounded-xl bg-black/50 border-white/10 text-white" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-white/70">New Password</Label>
                        <Input type="password" className="h-12 rounded-xl bg-black/50 border-white/10 text-white" />
                      </div>
                      <div className="space-y-2">
                        <Label className="text-white/70">Confirm Password</Label>
                        <Input type="password" className="h-12 rounded-xl bg-black/50 border-white/10 text-white" />
                      </div>
                      <Button variant="outline" className="rounded-xl border-white/10 text-white hover:bg-[#D9FF9A]/10 hover:text-[#D9FF9A] hover:border-[#D9FF9A]/30">
                        Update Password
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeSection === "verification" && (
              <motion.div
                key="verification"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <Card className="border border-white/10 bg-[#111] rounded-2xl">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center gap-4">
                        <AnimatedVerificationBadge className="flex-shrink-0" />
                        <div>
                          <h3 className="text-xl font-bold text-white">Verification Ladder</h3>
                          <p className="text-white/50 text-sm">Unlock higher spending limits</p>
                        </div>
                      </div>
                      <Badge className="bg-[#D9FF9A] text-black font-semibold px-3 py-1">
                        {currentLevel?.name} Tier
                      </Badge>
                    </div>

                    <div className="mb-8">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-white/50 text-sm">Progress</span>
                        <span className="text-[#D9FF9A] font-medium">{completedSteps}/{verificationLevels.length}</span>
                      </div>
                      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${(completedSteps / verificationLevels.length) * 100}%` }}
                          className="h-full bg-gradient-to-r from-[#D9FF9A] to-[#B8E070] rounded-full"
                        />
                      </div>
                    </div>
                    
                    <div className="relative">
                      <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-white/10">
                        <motion.div
                          className="w-full bg-gradient-to-b from-[#D9FF9A] to-[#D9FF9A]/30"
                          initial={motionSafe ? { height: 0 } : false}
                          animate={{ height: `${(completedSteps / verificationLevels.length) * 100}%` }}
                          transition={motionSafe ? { duration: 1, delay: 0.5, ease: "easeOut" } : { duration: 0 }}
                        />
                      </div>
                      <div className="space-y-4">
                        {verificationLevels.map((level, index) => (
                          <motion.div
                            key={level.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative pl-14 p-5 rounded-2xl transition-all ${
                              level.current 
                                ? "bg-[#D9FF9A]/5 border-2 border-[#D9FF9A]" 
                                : level.completed 
                                ? "bg-[#D9FF9A]/5 border border-[#D9FF9A]/30"
                                : "bg-white/5 border border-white/10"
                            }`}
                          >
                            <div className={`absolute left-4 top-6 w-5 h-5 rounded-full flex items-center justify-center ${
                              level.completed ? "bg-[#D9FF9A]" : "bg-white/20"
                            }`}>
                              {level.completed ? (
                                <CheckCircle2 className="w-3 h-3 text-black" />
                              ) : (
                                <span className="text-xs text-white/50">{index + 1}</span>
                              )}
                            </div>

                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-bold text-white">{level.name}</h4>
                                  {level.current && <Badge className="bg-[#D9FF9A] text-black text-xs">Current</Badge>}
                                </div>
                                <p className="text-sm text-white/50 mb-2">{level.description}</p>
                                <p className="text-[#D9FF9A] font-semibold">{level.limit}</p>
                                <div className="mt-3 flex flex-wrap gap-2">
                                  {level.requirements.map((req, i) => (
                                    <span
                                      key={i}
                                      className={`text-xs px-2.5 py-1 rounded-lg ${
                                        level.completed 
                                          ? "bg-[#D9FF9A]/20 text-[#D9FF9A]" 
                                          : "bg-white/10 text-white/50"
                                      }`}
                                    >
                                      {level.completed && <CheckCircle2 className="w-3 h-3 inline mr-1" />}
                                      {req}
                                    </span>
                                  ))}
                                </div>
                              </div>
                              {!level.completed && (
                                <Button 
                                  className="bg-[#D9FF9A] hover:bg-[#D9FF9A]/90 text-black rounded-xl font-semibold"
                                >
                                  Upgrade
                                  <ArrowRight className="w-4 h-4 ml-2" />
                                </Button>
                              )}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border border-[#D9FF9A]/20 bg-[#D9FF9A]/5 rounded-2xl relative overflow-hidden">
                  <GlowLine className="top-0" />
                  <CardContent className="p-5">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-[#D9FF9A] flex items-center justify-center flex-shrink-0">
                        <Shield className="w-6 h-6 text-black" />
                      </div>
                      <div>
                        <h3 className="font-bold text-[#D9FF9A] mb-1">Zero-Knowledge Verification</h3>
                        <p className="text-sm text-white/50">
                          We use selective disclosure - you prove what's needed without revealing full documents. Your privacy is protected at every step.
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeSection === "notifications" && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <Card className="border border-white/10 bg-[#111] rounded-2xl">
                  <CardContent className="p-6">
                    <h3 className="text-xl font-bold text-white mb-6">Notification Preferences</h3>
                    
                    <div className="space-y-2">
                      {[
                        { id: "email", label: "Email Notifications", desc: "Receive updates via email", icon: Bell, state: emailNotifications, setter: setEmailNotifications },
                        { id: "push", label: "Push Notifications", desc: "Browser push notifications", icon: Smartphone, state: pushNotifications, setter: setPushNotifications },
                        { id: "tx", label: "Transaction Alerts", desc: "Get notified for every transaction", icon: AlertTriangle, state: transactionAlerts, setter: setTransactionAlerts },
                        { id: "marketing", label: "Marketing Updates", desc: "News and promotional offers", icon: Globe, state: marketingEmails, setter: setMarketingEmails },
                      ].map((item, index) => (
                        <motion.div
                          key={item.id}
                          whileHover={{ x: 4 }}
                          className={`flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-all cursor-pointer ${
                            index < 3 ? "border-b border-white/5" : ""
                          }`}
                          onClick={() => item.setter(!item.state)}
                        >
                          <div className="flex items-center gap-4">
                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                              item.state ? "bg-[#D9FF9A]/10" : "bg-white/5"
                            }`}>
                              <item.icon className={`w-5 h-5 ${item.state ? "text-[#D9FF9A]" : "text-white/40"}`} />
                            </div>
                            <div>
                              <p className="font-medium text-white">{item.label}</p>
                              <p className="text-sm text-white/40">{item.desc}</p>
                            </div>
                          </div>
                          <Switch checked={item.state} onCheckedChange={item.setter} />
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </PageTransitionWrapper>
  );
}
