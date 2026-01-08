import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CreditCard,
  Plus,
  ArrowUpRight,
  ArrowDownLeft,
  TrendingUp,
  Eye,
  EyeOff,
  Wallet,
  Sparkles,
  ArrowRight,
  Loader2,
  Shield,
  Zap,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { SiSolana, SiEthereum } from "react-icons/si";

const fadeIn = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3 }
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
  last4: string;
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
  const cards = cardsData?.cards || [];

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {isNewUser ? (
        <motion.div {...fadeIn}>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#D7FE51] via-[#7C2FE0] to-[#6B21A8] p-8 md:p-12">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <span className="text-white/80 font-medium">Welcome to EtheraPay</span>
              </div>
              
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-3">
                Start Your Journey
              </h1>
              <p className="text-white/70 text-lg max-w-lg mb-8">
                Create your first crypto wallet to receive funds and generate virtual cards for private, borderless payments.
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link href="/dashboard/topup">
                  <Button size="lg" className="bg-white text-[#D7FE51] hover:bg-white/90 rounded-xl px-6 h-12 font-semibold shadow-lg">
                    <Wallet className="w-5 h-5 mr-2" />
                    Create First Wallet
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div {...fadeIn}>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#D7FE51] via-[#7C2FE0] to-[#6B21A8] p-6 md:p-8">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <p className="text-white/60 text-sm font-medium mb-1">Total Balance</p>
                <div className="flex items-center gap-3">
                  <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                    {isLoadingBalance ? (
                      <Loader2 className="w-8 h-8 animate-spin" />
                    ) : balanceVisible ? (
                      `$${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                    ) : (
                      "••••••"
                    )}
                  </h2>
                  <button
                    className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    onClick={() => setBalanceVisible(!balanceVisible)}
                  >
                    {balanceVisible ? <Eye className="w-5 h-5 text-white/70" /> : <EyeOff className="w-5 h-5 text-white/70" />}
                  </button>
                </div>
                <p className="text-white/50 text-sm mt-2">
                  {walletsData?.wallets?.length || 0} active wallet{(walletsData?.wallets?.length || 0) !== 1 ? 's' : ''}
                </p>
              </div>
              
              <div className="flex gap-3">
                <Link href="/dashboard/topup">
                  <Button className="bg-white text-[#D7FE51] hover:bg-white/90 rounded-xl h-11 px-5 font-semibold">
                    <Plus className="w-4 h-4 mr-2" />
                    Top Up
                  </Button>
                </Link>
                <Link href="/dashboard/cards">
                  <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 rounded-xl h-11 px-5">
                    <CreditCard className="w-4 h-4 mr-2" />
                    New Card
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {isNewUser && (
        <motion.div {...fadeIn} transition={{ delay: 0.1 }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { step: 1, title: "Create Wallet", desc: "SOL or ETH", active: true, icon: Wallet },
              { step: 2, title: "Deposit Crypto", desc: "Fund your wallet", active: false, icon: ArrowDownLeft },
              { step: 3, title: "Get Virtual Card", desc: "Spend anywhere", active: false, icon: CreditCard },
            ].map((item) => (
              <div
                key={item.step}
                className={`relative p-5 rounded-2xl border-2 transition-all ${
                  item.active 
                    ? "border-[#D7FE51] bg-[#D7FE51]/5" 
                    : "border-gray-100 bg-white"
                }`}
              >
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${
                  item.active ? "bg-[#D7FE51] text-white" : "bg-gray-100 text-gray-400"
                }`}>
                  <item.icon className="w-5 h-5" />
                </div>
                <p className={`font-semibold ${item.active ? "text-gray-900" : "text-gray-400"}`}>
                  {item.title}
                </p>
                <p className={`text-sm ${item.active ? "text-gray-500" : "text-gray-300"}`}>
                  {item.desc}
                </p>
                <div className={`absolute top-4 right-4 w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                  item.active ? "bg-[#D7FE51] text-white" : "bg-gray-100 text-gray-400"
                }`}>
                  {item.step}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Active Cards", value: activeCardsCount, icon: CreditCard, color: "bg-[#D7FE51]", loading: isLoadingCards },
          { label: "Wallets", value: walletsData?.wallets?.length || 0, icon: Wallet, color: "bg-blue-500", loading: isLoadingWallets },
          { label: "This Month", value: "$0", icon: TrendingUp, color: "bg-orange-500", loading: false },
          { label: "Transactions", value: "0", icon: ArrowUpRight, color: "bg-emerald-500", loading: false },
        ].map((stat, i) => (
          <motion.div key={stat.label} {...fadeIn} transition={{ delay: 0.1 + i * 0.05 }}>
            <Card className="border-0 shadow-sm bg-white rounded-2xl overflow-hidden">
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-gray-500 text-sm font-medium">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 mt-1">
                      {stat.loading ? <Loader2 className="w-5 h-5 animate-spin" /> : stat.value}
                    </p>
                  </div>
                  <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
                    <stat.icon className="w-5 h-5 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div {...fadeIn} transition={{ delay: 0.2 }}>
          <Card className="border-0 shadow-sm bg-white rounded-2xl h-full">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900 text-lg">Your Wallets</h3>
                <Link href="/dashboard/topup">
                  <Button variant="ghost" size="sm" className="text-[#D7FE51] hover:bg-[#D7FE51]/10 rounded-lg">
                    Manage <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
              
              {isLoadingWallets ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-[#D7FE51]" />
                </div>
              ) : !hasWallets ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
                    <Wallet className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-500 mb-4">No wallets yet</p>
                  <Link href="/dashboard/topup">
                    <Button className="bg-[#D7FE51] hover:bg-[#7C2FE0] rounded-xl">
                      <Plus className="w-4 h-4 mr-2" />
                      Create Wallet
                    </Button>
                  </Link>
                </div>
              ) : (
                <div className="space-y-3">
                  {walletsData?.wallets?.map((wallet) => {
                    const isSol = wallet.currency === "SOL";
                    const balance = balanceData?.balances?.find(b => b.currency === wallet.currency);
                    return (
                      <div
                        key={wallet.id}
                        className="flex items-center justify-between p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                            isSol ? "bg-purple-100 text-purple-600" : "bg-blue-100 text-blue-600"
                          }`}>
                            {isSol ? <SiSolana className="w-6 h-6" /> : <SiEthereum className="w-6 h-6" />}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900">{wallet.currency}</p>
                            <p className="text-sm text-gray-500 font-mono">
                              {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900">
                            ${(balance?.usdValue || 0).toFixed(2)}
                          </p>
                          <p className="text-sm text-gray-500">
                            {(balance?.balance || 0).toFixed(4)} {wallet.currency}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div {...fadeIn} transition={{ delay: 0.25 }}>
          <Card className="border-0 shadow-sm bg-white rounded-2xl h-full">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900 text-lg">Virtual Cards</h3>
                <Link href="/dashboard/cards">
                  <Button variant="ghost" size="sm" className="text-[#D7FE51] hover:bg-[#D7FE51]/10 rounded-lg">
                    View All <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
              
              {isLoadingCards ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-[#D7FE51]" />
                </div>
              ) : cards.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center mx-auto mb-4">
                    <CreditCard className="w-8 h-8 text-gray-400" />
                  </div>
                  <p className="text-gray-500 mb-1">No cards created</p>
                  <p className="text-sm text-gray-400 mb-4">
                    {isNewUser ? "Create a wallet first" : "Create your first card"}
                  </p>
                  {!isNewUser && (
                    <Link href="/dashboard/cards">
                      <Button className="bg-[#D7FE51] hover:bg-[#7C2FE0] rounded-xl">
                        <Plus className="w-4 h-4 mr-2" />
                        Create Card
                      </Button>
                    </Link>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  {cards.slice(0, 3).map((card) => (
                    <div
                      key={card.id}
                      className="flex items-center justify-between p-4 rounded-xl bg-gray-50"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          card.cardType === "visa" 
                            ? "bg-gradient-to-br from-[#D7FE51] to-[#6B21A8]" 
                            : "bg-gradient-to-br from-[#6B21A8] to-[#4C1D95]"
                        }`}>
                          <CreditCard className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <p className="font-semibold text-gray-900">{card.name}</p>
                          <p className="text-sm text-gray-500">•••• {card.last4}</p>
                        </div>
                      </div>
                      <Badge className={card.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-600"}>
                        {card.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div {...fadeIn} transition={{ delay: 0.3 }}>
        <Card className="border-0 shadow-sm bg-gradient-to-r from-[#D7FE51]/10 to-[#6B21A8]/10 rounded-2xl overflow-hidden">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#D7FE51] flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-gray-900">Upgrade Your Limits</h3>
                    <Badge className="bg-[#D7FE51] text-white text-xs">Basic</Badge>
                  </div>
                  <p className="text-sm text-gray-600">
                    Complete verification to unlock higher spending limits up to $25,000/month
                  </p>
                </div>
              </div>
              <Link href="/dashboard/settings">
                <Button className="bg-[#D7FE51] hover:bg-[#7C2FE0] rounded-xl whitespace-nowrap">
                  <Zap className="w-4 h-4 mr-2" />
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
