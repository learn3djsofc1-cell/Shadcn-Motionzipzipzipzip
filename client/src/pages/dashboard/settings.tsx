import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Shield,
  Smartphone,
  CheckCircle2,
  ArrowRight,
  User,
  Bell,
  Lock,
  Zap,
  Camera,
  KeyRound,
} from "lucide-react";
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

export default function SettingsPage() {
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [transactionAlerts, setTransactionAlerts] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const { toast } = useToast();
  const { user } = useAuth();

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

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-white/50">Manage your account preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="bg-white/10 p-1 rounded-xl h-auto flex flex-wrap gap-1">
          <TabsTrigger value="profile" className="data-[state=active]:bg-[#111] data-[state=active]:shadow-sm rounded-lg px-4 py-2.5 gap-2">
            <User className="w-4 h-4" />
            Profile
          </TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:bg-[#111] data-[state=active]:shadow-sm rounded-lg px-4 py-2.5 gap-2">
            <Lock className="w-4 h-4" />
            Security
          </TabsTrigger>
          <TabsTrigger value="verification" className="data-[state=active]:bg-[#111] data-[state=active]:shadow-sm rounded-lg px-4 py-2.5 gap-2">
            <Shield className="w-4 h-4" />
            Verification
          </TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-[#111] data-[state=active]:shadow-sm rounded-lg px-4 py-2.5 gap-2">
            <Bell className="w-4 h-4" />
            Notifications
          </TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card className="border border-white/10 bg-[#111] rounded-2xl">
            <CardContent className="p-6">
              <h3 className="font-semibold text-[#D7FE51] mb-6">Profile Information</h3>
              
              <div className="flex flex-col sm:flex-row items-start gap-6 mb-8">
                <div className="relative">
                  <Avatar className="w-24 h-24">
                    <AvatarFallback className="bg-gradient-to-br from-[#D7FE51] to-[#a5c93f] text-black text-3xl">
                      <KeyRound className="w-10 h-10 text-black" />
                    </AvatarFallback>
                  </Avatar>
                  <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[#D7FE51] text-black flex items-center justify-center shadow-lg hover:bg-[#b8d946] transition-colors">
                    <Camera className="w-4 h-4 text-black" />
                  </button>
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-[#D7FE51] mb-1">Your ZK ID</p>
                  <p className="font-mono text-sm text-[#666666] bg-white/5 px-3 py-2 rounded-lg break-all">
                    {user?.zkId || "Not logged in"}
                  </p>
                  <p className="text-xs text-[#666666] mt-2">This is your unique privacy-preserving identifier</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                <div className="space-y-2">
                  <Label className="text-[#D7FE51]">Display Name</Label>
                  <Input placeholder="Enter display name" className="rounded-xl h-12 bg-black border border-white/20 text-[#D7FE51] placeholder:text-[#666666]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[#D7FE51]">Email (optional)</Label>
                  <Input type="email" placeholder="For notifications only" className="rounded-xl h-12 bg-black border border-white/20 text-[#D7FE51] placeholder:text-[#666666]" />
                </div>
              </div>

              <Button className="bg-[#D7FE51] hover:bg-[#D7FE51]/90 text-black rounded-xl h-11 px-6" onClick={handleSaveProfile}>
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card className="border border-white/10 bg-[#111] rounded-2xl">
            <CardContent className="p-6">
              <h3 className="font-semibold text-[#D7FE51] mb-6">Two-Factor Authentication</h3>
              
              <div className="flex items-center justify-between p-4 rounded-xl bg-white/5">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    twoFactorEnabled ? "bg-[#D7FE51]/10 border border-[#D7FE51]" : "bg-transparent border border-[#D7FE51]"
                  }`}>
                    <Smartphone className={`w-6 h-6 ${twoFactorEnabled ? "text-[#D7FE51]" : "text-[#D7FE51]"}`} />
                  </div>
                  <div>
                    <p className="font-semibold text-[#D7FE51]">Authenticator App</p>
                    <p className="text-sm text-[#666666]">
                      {twoFactorEnabled ? "2FA is active" : "Add extra security to your account"}
                    </p>
                  </div>
                </div>
                <Switch 
                  checked={twoFactorEnabled} 
                  onCheckedChange={handleEnable2FA}
                />
              </div>
            </CardContent>
          </Card>

          <Card className="border border-white/10 bg-[#111] rounded-2xl">
            <CardContent className="p-6">
              <h3 className="font-semibold text-[#D7FE51] mb-6">Change Password</h3>
              
              <div className="space-y-4 max-w-md">
                <div className="space-y-2">
                  <Label className="text-[#D7FE51]">Current Password</Label>
                  <Input type="password" className="rounded-xl h-12 bg-black border border-white/20 text-[#D7FE51]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[#D7FE51]">New Password</Label>
                  <Input type="password" className="rounded-xl h-12 bg-black border border-white/20 text-[#D7FE51]" />
                </div>
                <div className="space-y-2">
                  <Label className="text-[#D7FE51]">Confirm Password</Label>
                  <Input type="password" className="rounded-xl h-12 bg-black border border-white/20 text-[#D7FE51]" />
                </div>
                <Button variant="outline" className="rounded-xl border-[#D7FE51] text-[#D7FE51] hover:bg-[#D7FE51]/10">
                  Update Password
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-white/10 bg-[#111] rounded-2xl">
            <CardContent className="p-6">
              <h3 className="font-semibold text-[#D7FE51] mb-6">Active Sessions</h3>
              
              <div className="p-4 rounded-xl bg-white/5 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#D7FE51]/10 flex items-center justify-center">
                    <Smartphone className="w-5 h-5 text-[#D7FE51]" />
                  </div>
                  <div>
                    <p className="font-medium text-[#D7FE51]">Current Device</p>
                    <p className="text-sm text-[#666666]">Browser session</p>
                  </div>
                </div>
                <Badge className="bg-[#D7FE51]/20 text-[#D7FE51]">Active</Badge>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verification" className="space-y-6">
          <Card className="border border-white/10 bg-[#111] rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="font-semibold text-[#D7FE51]">Verification Tiers</h3>
                  <p className="text-sm text-[#666666]">Unlock higher limits with verification</p>
                </div>
                <Badge className="bg-[#D7FE51] text-[#D7FE51]">Basic Tier</Badge>
              </div>
              
              <div className="space-y-4">
                {verificationLevels.map((level, index) => (
                  <motion.div
                    key={level.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-5 rounded-2xl border-2 transition-all ${
                      level.current 
                        ? "border-[#D7FE51] bg-[#D7FE51]/5" 
                        : level.completed 
                        ? "border-[#D7FE51]/30 bg-[#D7FE51]/10"
                        : "border-white/10 bg-[#111]"
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <h4 className="font-semibold text-[#D7FE51]">{level.name}</h4>
                          {level.current && <Badge className="bg-[#D7FE51] text-xs">Current</Badge>}
                          {level.completed && !level.current && (
                            <Badge className="bg-[#D7FE51]/20 text-[#D7FE51] text-xs">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Done
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-[#666666] mb-3">{level.description}</p>
                        <div className="flex items-center gap-4 text-sm">
                          <span className="text-[#666666]">Limit:</span>
                          <span className="font-semibold text-[#D7FE51]">{level.limit}</span>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {level.requirements.map((req, i) => (
                            <span
                              key={i}
                              className={`text-xs px-2 py-1 rounded-lg ${
                                level.completed 
                                  ? "bg-[#D7FE51]/20 text-[#D7FE51]" 
                                  : "bg-white/10 text-[#666666]"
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
                          className={level.current 
                            ? "border-[#D7FE51] text-[#D7FE51] hover:bg-[#D7FE51]/10" 
                            : "bg-[#D7FE51] hover:bg-[#b8d946]"
                          }
                          variant={level.current ? "outline" : "default"}
                        >
                          {level.current ? "Upgrade" : "Verify"}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 shadow-sm bg-gradient-to-r from-[#D7FE51]/10 to-[#a5c93f]/10 rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#D7FE51] flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-black" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#D7FE51] mb-1">Zero-Knowledge Verification</h3>
                  <p className="text-sm text-[#666666]">
                    We use selective disclosure - you prove what's needed without revealing full documents. Your privacy is protected.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card className="border border-white/10 bg-[#111] rounded-2xl">
            <CardContent className="p-6">
              <h3 className="font-semibold text-[#D7FE51] mb-6">Notification Preferences</h3>
              
              <div className="space-y-1">
                {[
                  { id: "email", label: "Email Notifications", desc: "Receive updates via email", state: emailNotifications, setter: setEmailNotifications },
                  { id: "push", label: "Push Notifications", desc: "Browser push notifications", state: pushNotifications, setter: setPushNotifications },
                  { id: "tx", label: "Transaction Alerts", desc: "Get notified for every transaction", state: transactionAlerts, setter: setTransactionAlerts },
                  { id: "marketing", label: "Marketing Updates", desc: "News and promotional offers", state: marketingEmails, setter: setMarketingEmails },
                ].map((item, index) => (
                  <div
                    key={item.id}
                    className={`flex items-center justify-between p-4 rounded-xl hover:bg-white/5 transition-colors ${
                      index < 3 ? "border-b border-white/10" : ""
                    }`}
                  >
                    <div>
                      <p className="font-medium text-[#D7FE51]">{item.label}</p>
                      <p className="text-sm text-[#666666]">{item.desc}</p>
                    </div>
                    <Switch checked={item.state} onCheckedChange={item.setter} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
