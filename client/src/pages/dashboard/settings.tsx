import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import {
  Shield,
  Smartphone,
  CheckCircle2,
  ArrowRight,
  Settings,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
    description: "Selective Disclosure",
    limit: "$2,500/month",
    requirements: ["Age attestation (18+)", "Country attestation"],
    completed: false,
    current: false,
  },
  {
    id: "premium",
    name: "Premium",
    description: "Full Verification",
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

  const handleSaveProfile = () => {
    toast({ title: "Profile updated successfully" });
  };

  const handleEnable2FA = () => {
    setTwoFactorEnabled(!twoFactorEnabled);
    toast({ 
      title: twoFactorEnabled ? "2FA disabled" : "2FA enabled",
      description: twoFactorEnabled ? "Two-factor authentication has been disabled" : "Two-factor authentication is now active"
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900" data-testid="text-settings-title">Settings</h2>
        <p className="text-gray-500">Manage your account settings and preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-4 bg-gray-100">
          <TabsTrigger value="profile" className="data-[state=active]:bg-[#8F37FF] data-[state=active]:text-white" data-testid="tab-profile">Profile</TabsTrigger>
          <TabsTrigger value="security" className="data-[state=active]:bg-[#8F37FF] data-[state=active]:text-white" data-testid="tab-security">Security</TabsTrigger>
          <TabsTrigger value="verification" className="data-[state=active]:bg-[#8F37FF] data-[state=active]:text-white" data-testid="tab-verification">Verify</TabsTrigger>
          <TabsTrigger value="notifications" className="data-[state=active]:bg-[#8F37FF] data-[state=active]:text-white" data-testid="tab-notifications">Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card className="bg-white border-gray-100">
            <CardHeader>
              <CardTitle className="text-gray-900">Profile Information</CardTitle>
              <CardDescription>Update your account details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <Avatar className="w-20 h-20">
                  <AvatarFallback className="bg-[#8F37FF] text-white text-2xl">U</AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline" className="border-[#8F37FF] text-[#8F37FF] hover:bg-[#8F37FF]/10" data-testid="button-change-avatar">Change Avatar</Button>
                  <p className="text-sm text-gray-500 mt-2">JPG, PNG or GIF. Max 2MB</p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName" className="text-gray-700">Display Name</Label>
                  <Input id="displayName" placeholder="Enter display name" className="focus:border-[#8F37FF] focus:ring-[#8F37FF]" data-testid="input-display-name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-gray-700">Email</Label>
                  <Input id="email" type="email" placeholder="Enter email" className="focus:border-[#8F37FF] focus:ring-[#8F37FF]" data-testid="input-email" />
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-[#8F37FF] hover:bg-[#7C2FE0]" onClick={handleSaveProfile} data-testid="button-save-profile">
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card className="bg-white border-gray-100">
            <CardHeader>
              <CardTitle className="text-gray-900">Two-Factor Authentication</CardTitle>
              <CardDescription>Add an extra layer of security to your account</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    twoFactorEnabled ? "bg-[#8F37FF]/10" : "bg-gray-100"
                  }`}>
                    <Smartphone className={`w-6 h-6 ${twoFactorEnabled ? "text-[#8F37FF]" : "text-gray-400"}`} />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Authenticator App</p>
                    <p className="text-sm text-gray-500">
                      {twoFactorEnabled ? "2FA is enabled" : "Use an authenticator app for 2FA"}
                    </p>
                  </div>
                </div>
                <Switch 
                  checked={twoFactorEnabled} 
                  onCheckedChange={handleEnable2FA}
                  data-testid="switch-2fa"
                />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-gray-100">
            <CardHeader>
              <CardTitle className="text-gray-900">Change Password</CardTitle>
              <CardDescription>Update your password regularly for better security</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currentPassword" className="text-gray-700">Current Password</Label>
                <Input id="currentPassword" type="password" className="focus:border-[#8F37FF] focus:ring-[#8F37FF]" data-testid="input-current-password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="newPassword" className="text-gray-700">New Password</Label>
                <Input id="newPassword" type="password" className="focus:border-[#8F37FF] focus:ring-[#8F37FF]" data-testid="input-new-password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword" className="text-gray-700">Confirm New Password</Label>
                <Input id="confirmPassword" type="password" className="focus:border-[#8F37FF] focus:ring-[#8F37FF]" data-testid="input-confirm-password" />
              </div>
              <Button variant="outline" className="border-[#8F37FF] text-[#8F37FF] hover:bg-[#8F37FF]/10" data-testid="button-change-password">Update Password</Button>
            </CardContent>
          </Card>

          <Card className="bg-white border-gray-100">
            <CardHeader>
              <CardTitle className="text-gray-900">Active Sessions</CardTitle>
              <CardDescription>Manage your active sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#8F37FF]/10 flex items-center justify-center">
                      <Smartphone className="w-5 h-5 text-[#8F37FF]" />
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">Current Session</p>
                      <p className="text-sm text-gray-500">Browser - This device</p>
                    </div>
                  </div>
                  <Badge className="bg-[#8F37FF]/10 text-[#8F37FF]">Active</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verification" className="space-y-6">
          <Card className="bg-white border-gray-100">
            <CardHeader>
              <CardTitle className="text-gray-900">Verification Status</CardTitle>
              <CardDescription>
                Privacy when you want it. Compliance when you need it.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {verificationLevels.map((level, index) => (
                  <motion.div
                    key={level.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className={`p-6 rounded-lg border-2 ${
                      level.current 
                        ? "border-[#8F37FF] bg-[#8F37FF]/5" 
                        : level.completed 
                        ? "border-green-200 bg-green-50"
                        : "border-gray-100"
                    }`}
                    data-testid={`verification-level-${level.id}`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <h3 className="font-semibold text-lg text-gray-900">{level.name}</h3>
                          {level.current && (
                            <Badge className="bg-[#8F37FF]">Current</Badge>
                          )}
                          {level.completed && !level.current && (
                            <Badge className="bg-green-100 text-green-700">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Completed
                            </Badge>
                          )}
                        </div>
                        <p className="text-gray-500 mb-4">{level.description}</p>
                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-sm text-gray-500">Spending limit:</span>
                          <span className="font-semibold text-[#8F37FF]">{level.limit}</span>
                        </div>
                        <div className="space-y-2">
                          <p className="text-sm font-medium text-gray-700">Requirements:</p>
                          <ul className="space-y-1">
                            {level.requirements.map((req, i) => (
                              <li key={i} className="flex items-center gap-2 text-sm">
                                {level.completed ? (
                                  <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                                ) : (
                                  <div className="w-4 h-4 rounded-full border-2 border-gray-300 flex-shrink-0" />
                                )}
                                <span className="break-words text-gray-600">{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      {!level.completed && (
                        <Button 
                          className={`w-full sm:w-auto flex-shrink-0 ${level.current ? "border-[#8F37FF] text-[#8F37FF] hover:bg-[#8F37FF]/10" : "bg-[#8F37FF] hover:bg-[#7C2FE0]"}`}
                          variant={level.current ? "outline" : "default"}
                          data-testid={`button-verify-${level.id}`}
                        >
                          {level.current ? "Upgrade" : "Start Verification"}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-[#8F37FF]/5 border-[#8F37FF]/20">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#8F37FF]/10 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-[#8F37FF]" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1 text-gray-900">Selective Disclosure</h3>
                  <p className="text-sm text-gray-600">
                    Our verification uses zero-knowledge attestations. You only share what is necessary, 
                    nothing more. Your full identity documents are never stored on our servers.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card className="bg-white border-gray-100">
            <CardHeader>
              <CardTitle className="text-gray-900">Notification Preferences</CardTitle>
              <CardDescription>Choose how you want to receive updates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-gray-900">Email Notifications</Label>
                  <p className="text-sm text-gray-500">Receive notifications via email</p>
                </div>
                <Switch 
                  checked={emailNotifications} 
                  onCheckedChange={setEmailNotifications}
                  data-testid="switch-email-notifications"
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-gray-900">Push Notifications</Label>
                  <p className="text-sm text-gray-500">Receive push notifications in browser</p>
                </div>
                <Switch 
                  checked={pushNotifications} 
                  onCheckedChange={setPushNotifications}
                  data-testid="switch-push-notifications"
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-gray-900">Transaction Alerts</Label>
                  <p className="text-sm text-gray-500">Get notified for every transaction</p>
                </div>
                <Switch 
                  checked={transactionAlerts} 
                  onCheckedChange={setTransactionAlerts}
                  data-testid="switch-transaction-alerts"
                />
              </div>

              <Separator />

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-gray-900">Marketing Emails</Label>
                  <p className="text-sm text-gray-500">Receive news and promotional offers</p>
                </div>
                <Switch 
                  checked={marketingEmails} 
                  onCheckedChange={setMarketingEmails}
                  data-testid="switch-marketing-emails"
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
