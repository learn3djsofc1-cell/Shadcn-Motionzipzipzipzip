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
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  User,
  Shield,
  Bell,
  Key,
  Smartphone,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Lock,
  Mail,
  FileText,
  Eye,
  EyeOff,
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
        <h2 className="text-2xl font-bold" data-testid="text-settings-title">Settings</h2>
        <p className="text-muted-foreground">Manage your account settings and preferences</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-4">
          <TabsTrigger value="profile" data-testid="tab-profile">Profile</TabsTrigger>
          <TabsTrigger value="security" data-testid="tab-security">Security</TabsTrigger>
          <TabsTrigger value="verification" data-testid="tab-verification">Verify</TabsTrigger>
          <TabsTrigger value="notifications" data-testid="tab-notifications">Alerts</TabsTrigger>
        </TabsList>

        <TabsContent value="profile" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Update your account details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <Avatar className="w-20 h-20">
                  <AvatarFallback className="bg-[#2D5A4A] text-white text-2xl">U</AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline" data-testid="button-change-avatar">Change Avatar</Button>
                  <p className="text-sm text-muted-foreground mt-2">JPG, PNG or GIF. Max 2MB</p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="displayName">Display Name</Label>
                  <Input id="displayName" placeholder="Enter display name" data-testid="input-display-name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="Enter email" data-testid="input-email" />
                </div>
              </div>

              <div className="flex justify-end">
                <Button className="bg-[#2D5A4A]" onClick={handleSaveProfile} data-testid="button-save-profile">
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Two-Factor Authentication</CardTitle>
              <CardDescription>Add an extra layer of security to your account</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    twoFactorEnabled ? "bg-green-100" : "bg-muted"
                  }`}>
                    <Smartphone className={`w-6 h-6 ${twoFactorEnabled ? "text-green-600" : "text-muted-foreground"}`} />
                  </div>
                  <div>
                    <p className="font-medium">Authenticator App</p>
                    <p className="text-sm text-muted-foreground">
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

          <Card>
            <CardHeader>
              <CardTitle>Change Password</CardTitle>
              <CardDescription>Update your password regularly for better security</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currentPassword">Current Password</Label>
                <Input id="currentPassword" type="password" data-testid="input-current-password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="newPassword">New Password</Label>
                <Input id="newPassword" type="password" data-testid="input-new-password" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm New Password</Label>
                <Input id="confirmPassword" type="password" data-testid="input-confirm-password" />
              </div>
              <Button variant="outline" data-testid="button-change-password">Update Password</Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Active Sessions</CardTitle>
              <CardDescription>Manage your active sessions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#2D5A4A]/10 flex items-center justify-center">
                      <Smartphone className="w-5 h-5 text-[#2D5A4A]" />
                    </div>
                    <div>
                      <p className="font-medium">Current Session</p>
                      <p className="text-sm text-muted-foreground">Browser - This device</p>
                    </div>
                  </div>
                  <Badge className="bg-green-100 text-green-700">Active</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="verification" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Verification Status</CardTitle>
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
                        ? "border-[#2D5A4A] bg-[#2D5A4A]/5" 
                        : level.completed 
                        ? "border-green-200 bg-green-50"
                        : "border-border"
                    }`}
                    data-testid={`verification-level-${level.id}`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <h3 className="font-semibold text-lg">{level.name}</h3>
                          {level.current && (
                            <Badge className="bg-[#2D5A4A]">Current</Badge>
                          )}
                          {level.completed && !level.current && (
                            <Badge className="bg-green-100 text-green-700">
                              <CheckCircle2 className="w-3 h-3 mr-1" />
                              Completed
                            </Badge>
                          )}
                        </div>
                        <p className="text-muted-foreground mb-4">{level.description}</p>
                        <div className="flex items-center gap-2 mb-4">
                          <span className="text-sm text-muted-foreground">Spending limit:</span>
                          <span className="font-semibold text-[#2D5A4A]">{level.limit}</span>
                        </div>
                        <div className="space-y-2">
                          <p className="text-sm font-medium">Requirements:</p>
                          <ul className="space-y-1">
                            {level.requirements.map((req, i) => (
                              <li key={i} className="flex items-center gap-2 text-sm">
                                {level.completed ? (
                                  <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                                ) : (
                                  <div className="w-4 h-4 rounded-full border-2 border-muted-foreground/30 flex-shrink-0" />
                                )}
                                <span className="break-words">{req}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      {!level.completed && (
                        <Button 
                          className={`w-full sm:w-auto flex-shrink-0 ${level.current ? "" : "bg-[#2D5A4A]"}`}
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

          <Card className="bg-[#F5F5F5] border-0">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#2D5A4A]/10 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-[#2D5A4A]" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">Selective Disclosure</h3>
                  <p className="text-sm text-muted-foreground">
                    Our verification uses zero-knowledge attestations. You only share what is necessary, 
                    nothing more. Your full identity documents are never stored on our servers.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Notification Preferences</CardTitle>
              <CardDescription>Choose how you want to receive updates</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label>Email Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive notifications via email</p>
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
                  <Label>Push Notifications</Label>
                  <p className="text-sm text-muted-foreground">Receive push notifications in browser</p>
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
                  <Label>Transaction Alerts</Label>
                  <p className="text-sm text-muted-foreground">Get notified for every transaction</p>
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
                  <Label>Marketing Emails</Label>
                  <p className="text-sm text-muted-foreground">Receive news and promotional offers</p>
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
