import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CreditCard,
  Plus,
  ArrowLeftRight,
  TrendingUp,
  Eye,
  EyeOff,
  Wallet,
  Sparkles,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4 }
};

interface WalletData {
  id: string;
  currency: string;
  address: string;
  createdAt: string;
}

interface BalanceData {
  totalUsd: number;
  balances: { currency: string; balance: number; usdValue: number }[];
  prices: { sol: number; eth: number };
}

interface VirtualCard {
  id: string;
  name: string;
  status: string;
  cardType: string;
  walletCurrency: string;
}

export default function DashboardOverview() {
  const [balanceVisible, setBalanceVisible] = useState(true);

  const { data: walletsData, isLoading: isLoadingWallets } = useQuery<{ wallets: WalletData[] }>({
    queryKey: ["/api/wallets"],
    queryFn: async () => {
      const response = await fetch("/api/wallets", { credentials: "include" });
      if (!response.ok) throw new Error("Failed to fetch wallets");
      return response.json();
    },
  });

  const { data: balanceData, isLoading: isLoadingBalance } = useQuery<BalanceData>({
    queryKey: ["/api/balance"],
    queryFn: async () => {
      const response = await fetch("/api/balance", { credentials: "include" });
      if (!response.ok) throw new Error("Failed to fetch balance");
      return response.json();
    },
    refetchInterval: 60000,
  });

  const { data: cardsData, isLoading: isLoadingCards } = useQuery<{ cards: VirtualCard[] }>({
    queryKey: ["/api/cards"],
    queryFn: async () => {
      const response = await fetch("/api/cards", { credentials: "include" });
      if (!response.ok) throw new Error("Failed to fetch cards");
      return response.json();
    },
  });

  const hasWallets = walletsData?.wallets && walletsData.wallets.length > 0;
  const isNewUser = !hasWallets && !isLoadingWallets;
  const totalBalance = balanceData?.totalUsd ?? 0;
  const activeCardsCount = cardsData?.cards?.filter(c => c.status === "active").length ?? 0;

  return (
    <div className="space-y-6">
      <motion.div {...fadeInUp}>
        <Card className="bg-gradient-to-br from-[#2D5A4A] to-[#1a3a2e] text-white border-0 overflow-hidden">
          <CardContent className="p-6 relative">
            {isNewUser && (
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            )}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                {isNewUser ? (
                  <>
                    <div className="flex items-center gap-2 mb-2">
                      <Sparkles className="w-5 h-5 text-[#7BC9A6]" />
                      <span className="text-[#7BC9A6] text-sm font-medium">Welcome to ShadowSpend</span>
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold mb-2" data-testid="text-welcome-title">
                      Let's Get Started
                    </h2>
                    <p className="text-white/70 text-sm max-w-md">
                      Create your first crypto wallet to start receiving funds and create virtual cards for private payments.
                    </p>
                  </>
                ) : (
                  <>
                    <p className="text-white/70 text-sm mb-1">Total Balance</p>
                    <div className="flex items-center gap-3">
                      <h2 className="text-3xl md:text-4xl font-bold" data-testid="text-total-balance">
                        {isLoadingBalance ? (
                          <span className="inline-flex items-center gap-2">
                            <Loader2 className="w-6 h-6 animate-spin" />
                          </span>
                        ) : balanceVisible ? (
                          `$${totalBalance.toFixed(2)}`
                        ) : (
                          "****"
                        )}
                      </h2>
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-white/70 hover:text-white hover:bg-white/10"
                        onClick={() => setBalanceVisible(!balanceVisible)}
                        data-testid="button-toggle-balance"
                      >
                        {balanceVisible ? <Eye className="w-5 h-5" /> : <EyeOff className="w-5 h-5" />}
                      </Button>
                    </div>
                    <p className="text-white/50 text-sm mt-1">
                      {walletsData?.wallets?.length || 0} wallet{(walletsData?.wallets?.length || 0) !== 1 ? 's' : ''} connected
                    </p>
                  </>
                )}
              </div>
              <div className="flex flex-wrap gap-2">
                {isNewUser ? (
                  <Link href="/dashboard/topup">
                    <Button className="bg-white text-[#2D5A4A] hover:bg-white/90" data-testid="button-get-started">
                      <Wallet className="w-4 h-4 mr-2" />
                      Create Wallet
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                ) : (
                  <>
                    <Link href="/dashboard/topup">
                      <Button className="bg-white text-[#2D5A4A] hover:bg-white/90" data-testid="button-quick-topup">
                        <Plus className="w-4 h-4 mr-2" />
                        Top Up
                      </Button>
                    </Link>
                    <Link href="/dashboard/cards">
                      <Button variant="outline" className="border-white/30 text-white hover:bg-white/10" data-testid="button-quick-create-card">
                        <CreditCard className="w-4 h-4 mr-2" />
                        Create Card
                      </Button>
                    </Link>
                  </>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {isNewUser && (
        <motion.div {...fadeInUp} transition={{ delay: 0.1 }}>
          <Card className="border-dashed border-2 border-[#2D5A4A]/30 bg-[#2D5A4A]/5">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-[#2D5A4A]/10 flex items-center justify-center">
                    <span className="text-xl font-bold text-[#2D5A4A]">1</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Create Your First Wallet</h3>
                    <p className="text-sm text-muted-foreground">Choose Solana or Ethereum to receive crypto deposits</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-xl font-bold text-muted-foreground">2</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-muted-foreground">Top Up Your Balance</h3>
                    <p className="text-sm text-muted-foreground">Send crypto to your wallet address</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                    <span className="text-xl font-bold text-muted-foreground">3</span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-muted-foreground">Create Virtual Cards</h3>
                    <p className="text-sm text-muted-foreground">Make private payments anywhere</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <motion.div {...fadeInUp} transition={{ delay: isNewUser ? 0.2 : 0.1 }}>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Cards</p>
                  <p className="text-2xl font-bold mt-1" data-testid="text-active-cards">
                    {isLoadingCards ? (
                      <Loader2 className="w-5 h-5 animate-spin" />
                    ) : (
                      activeCardsCount
                    )}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#7BC9A6]/20 flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-[#7BC9A6]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div {...fadeInUp} transition={{ delay: isNewUser ? 0.25 : 0.15 }}>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">This Month</p>
                  <p className="text-2xl font-bold mt-1" data-testid="text-monthly-spending">$0.00</p>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#FF6B35]/20 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-[#FF6B35]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div {...fadeInUp} transition={{ delay: isNewUser ? 0.3 : 0.2 }}>
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Wallets</p>
                  <p className="text-2xl font-bold mt-1" data-testid="text-wallet-count">
                    {walletsData?.wallets?.length || 0}
                  </p>
                </div>
                <div className="w-12 h-12 rounded-full bg-[#0066FF]/20 flex items-center justify-center">
                  <Wallet className="w-6 h-6 text-[#0066FF]" />
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div {...fadeInUp} transition={{ delay: isNewUser ? 0.35 : 0.25 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
              <CardTitle className="text-lg">Recent Transactions</CardTitle>
              <Link href="/dashboard/transactions">
                <Button variant="ghost" size="sm" data-testid="button-view-all-transactions">
                  View All
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                  <ArrowLeftRight className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground" data-testid="text-no-transactions">No transactions yet</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Your transaction history will appear here
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div {...fadeInUp} transition={{ delay: isNewUser ? 0.4 : 0.3 }}>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between gap-4 pb-4">
              <CardTitle className="text-lg">Your Cards</CardTitle>
              <Link href="/dashboard/cards">
                <Button variant="ghost" size="sm" data-testid="button-view-all-cards">
                  View All
                </Button>
              </Link>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-4">
                  <CreditCard className="w-8 h-8 text-muted-foreground" />
                </div>
                <p className="text-muted-foreground" data-testid="text-no-cards">No cards created</p>
                <p className="text-sm text-muted-foreground mt-1 mb-4">
                  {isNewUser 
                    ? "Create a wallet first, then create virtual cards"
                    : "Create your first virtual card to get started"
                  }
                </p>
                {!isNewUser && (
                  <Link href="/dashboard/cards">
                    <Button className="bg-[#2D5A4A]" data-testid="button-create-first-card">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Card
                    </Button>
                  </Link>
                )}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div {...fadeInUp} transition={{ delay: isNewUser ? 0.45 : 0.35 }}>
        <Card className="bg-[#F5F5F5] border-0">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <Badge className="bg-[#7BC9A6] text-white mb-2">Verification</Badge>
                <h3 className="text-lg font-semibold">Unlock Higher Limits</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Complete selective disclosure verification to increase your spending limits
                </p>
              </div>
              <Link href="/dashboard/settings">
                <Button variant="outline" data-testid="button-verify-identity">
                  Verify Now
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
