import { motion, AnimatePresence } from "framer-motion";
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
  Lock,
  Globe,
} from "lucide-react";
import { NetworkNodes, GlowLine, DataFlowLines, PageTransitionWrapper } from "@/components/ui/svg-animations";
import { useState } from "react";
import { Link } from "wouter";
import { useQuery } from "@tanstack/react-query";

const fadeIn = {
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
  const activeCardsCount = cardsData?.cards ? cardsData.cards.filter(c => c.status === "active").length : 0;
  const cards = cardsData?.cards ?? [];

  return (
    <PageTransitionWrapper className="space-y-6 max-w-6xl mx-auto">
      {isNewUser ? (
        <motion.div {...fadeIn}>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-white/10 p-6 sm:p-10">
            <DataFlowLines />
            <GlowLine className="top-0" />
            <div className="absolute top-0 right-0 w-96 h-96 bg-[#D9FF9A]/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#D9FF9A]/5 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
            
            <div className="relative z-10">
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", damping: 15 }}
                className="w-16 h-16 rounded-2xl bg-[#D9FF9A] flex items-center justify-center mb-6"
              >
                <Sparkles className="w-8 h-8 text-black" />
              </motion.div>
              
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                Welcome to <span className="text-[#D9FF9A]">Nexa.Fin</span>

              </h1>
              <p className="text-white/50 text-base sm:text-lg max-w-lg mb-8">
                Create your first crypto wallet to receive funds and generate virtual cards for private, borderless payments.
              </p>
              
              <Link href="/dashboard/topup">
                <Button size="lg" className="bg-[#D9FF9A] text-black hover:bg-[#D9FF9A]/90 rounded-xl px-6 h-12 font-semibold">
                  <Wallet className="w-5 h-5 mr-2" />
                  Create First Wallet
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      ) : (
        <motion.div {...fadeIn}>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#111] to-[#0a0a0a] border border-[#D9FF9A]/20 p-6 sm:p-8">
            <NetworkNodes className="opacity-40" />
            <GlowLine className="top-0" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#D9FF9A]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative z-10">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <div className="w-8 h-8 rounded-lg bg-[#D9FF9A]/10 flex items-center justify-center">
                      <Shield className="w-4 h-4 text-[#D9FF9A]" />
                    </div>
                    <span className="text-white/40 text-sm">Privacy Vault</span>
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                      {isLoadingBalance ? (
                        <Loader2 className="w-8 h-8 animate-spin text-[#D9FF9A]" />
                      ) : balanceVisible ? (
                        `$${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
                      ) : (
                        "••••••"
                      )}
                    </h2>
                    <button
                      className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
                      onClick={() => setBalanceVisible(!balanceVisible)}
                    >
                      {balanceVisible ? <Eye className="w-5 h-5 text-white/50" /> : <EyeOff className="w-5 h-5 text-white/50" />}
                    </button>
                  </div>
                  
                  <p className="text-white/40 text-sm mt-2">
                    {walletsData?.wallets?.length || 0} wallet{(walletsData?.wallets?.length || 0) !== 1 ? 's' : ''} · {activeCardsCount} active card{activeCardsCount !== 1 ? 's' : ''}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-3">
                  <Link href="/dashboard/topup">
                    <Button className="bg-[#D9FF9A] text-black hover:bg-[#D9FF9A]/90 rounded-xl h-11 px-5 font-semibold">
                      <Plus className="w-4 h-4 mr-2" />
                      Top Up
                    </Button>
                  </Link>
                  <Link href="/dashboard/cards">
                    <Button variant="outline" className="border-white/20 text-white hover:bg-white/5 rounded-xl h-11 px-5">
                      <CreditCard className="w-4 h-4 mr-2" />
                      New Card
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {isNewUser && (
        <motion.div {...fadeIn} transition={{ delay: 0.1 }}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              { step: 1, title: "Create Wallet", desc: "SOL or ETH", active: true, icon: Wallet },
              { step: 2, title: "Deposit Crypto", desc: "Fund your wallet", active: false, icon: ArrowDownLeft },
              { step: 3, title: "Get Virtual Card", desc: "Spend anywhere", active: false, icon: CreditCard },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + index * 0.1 }}
                className={`relative p-5 rounded-2xl border-2 transition-all ${
                  item.active 
                    ? "border-[#D9FF9A] bg-[#D9FF9A]/5" 
                    : "border-white/10 bg-[#111]"
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                  item.active ? "bg-[#D9FF9A]" : "bg-white/5"
                }`}>
                  <item.icon className={`w-6 h-6 ${item.active ? "text-black" : "text-white/30"}`} />
                </div>
                <p className={`font-semibold ${item.active ? "text-white" : "text-white/40"}`}>
                  {item.title}
                </p>
                <p className={`text-sm ${item.active ? "text-white/60" : "text-white/20"}`}>
                  {item.desc}
                </p>
                <div className={`absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center text-sm font-bold ${
                  item.active ? "bg-[#D9FF9A] text-black" : "bg-white/5 text-white/30"
                }`}>
                  {item.step}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Active Cards", value: activeCardsCount, icon: CreditCard, loading: isLoadingCards },
          { label: "Wallets", value: walletsData?.wallets?.length || 0, icon: Wallet, loading: isLoadingWallets },
          { label: "This Month", value: "$0", icon: TrendingUp, loading: false },
          { label: "Transactions", value: "0", icon: ArrowUpRight, loading: false },
        ].map((stat, i) => (
          <motion.div key={stat.label} {...fadeIn} transition={{ delay: 0.15 + i * 0.05 }}>
            <Card className="border border-white/10 bg-[#111] rounded-2xl overflow-hidden hover:border-white/20 transition-colors">
              <CardContent className="p-4 sm:p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-white/40 text-xs sm:text-sm font-medium">{stat.label}</p>
                    <p className="text-xl sm:text-2xl font-bold text-white mt-1">
                      {stat.loading ? <Loader2 className="w-5 h-5 animate-spin text-[#D9FF9A]" /> : stat.value}
                    </p>
                  </div>
                  <div className="w-10 h-10 rounded-xl bg-[#D9FF9A]/10 flex items-center justify-center">
                    <stat.icon className="w-5 h-5 text-[#D9FF9A]" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.div {...fadeIn} transition={{ delay: 0.25 }}>
          <Card className="border border-white/10 bg-[#111] rounded-2xl h-full overflow-hidden">
            <CardContent className="p-5 sm:p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#D9FF9A]/10 flex items-center justify-center">
                    <Wallet className="w-5 h-5 text-[#D9FF9A]" />
                  </div>
                  <h3 className="font-semibold text-white">Your Wallets</h3>
                </div>
                <Link href="/dashboard/topup">
                  <Button variant="ghost" size="sm" className="text-[#D9FF9A] hover:bg-[#D9FF9A]/10 rounded-lg">
                    Manage <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
              
              {isLoadingWallets ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-[#D9FF9A]" />
                </div>
              ) : !hasWallets ? (
                <div className="text-center py-10">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
                    <Wallet className="w-7 h-7 text-white/20" />
                  </div>
                  <p className="text-white/40 mb-4">No wallets yet</p>
                  <Link href="/dashboard/topup">
                    <Button className="bg-[#D9FF9A] text-black hover:bg-[#D9FF9A]/90 rounded-xl">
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
                      <motion.div
                        key={wallet.id}
                        whileHover={{ scale: 1.01 }}
                        className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-4">
                          <div className="w-11 h-11 rounded-xl flex items-center justify-center overflow-hidden bg-white/5">
                            <img 
                              src={isSol ? "/solana-logo.png" : "/ethereum-logo.png"} 
                              alt={isSol ? "Solana" : "Ethereum"} 
                              className="w-8 h-8 object-contain"
                            />
                          </div>
                          <div>
                            <p className="font-semibold text-white">{wallet.currency}</p>
                            <p className="text-xs text-white/40 font-mono">
                              {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-[#D9FF9A]">
                            ${(balance?.usdValue || 0).toFixed(2)}
                          </p>
                          <p className="text-xs text-white/40">
                            {(balance?.balance || 0).toFixed(4)} {wallet.currency}
                          </p>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        <motion.div {...fadeIn} transition={{ delay: 0.3 }}>
          <Card className="border border-white/10 bg-[#111] rounded-2xl h-full overflow-hidden">
            <CardContent className="p-5 sm:p-6">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#D9FF9A]/10 flex items-center justify-center">
                    <CreditCard className="w-5 h-5 text-[#D9FF9A]" />
                  </div>
                  <h3 className="font-semibold text-white">Virtual Cards</h3>
                </div>
                <Link href="/dashboard/cards">
                  <Button variant="ghost" size="sm" className="text-[#D9FF9A] hover:bg-[#D9FF9A]/10 rounded-lg">
                    View All <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </Link>
              </div>
              
              {isLoadingCards ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-[#D9FF9A]" />
                </div>
              ) : cards.length === 0 ? (
                <div className="text-center py-10">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center mx-auto mb-4">
                    <CreditCard className="w-7 h-7 text-white/20" />
                  </div>
                  <p className="text-white/40 mb-1">No cards created</p>
                  <p className="text-xs text-white/30 mb-4">
                    {isNewUser ? "Create a wallet first" : "Create your first card"}
                  </p>
                  {!isNewUser && (
                    <Link href="/dashboard/cards">
                      <Button className="bg-[#D9FF9A] text-black hover:bg-[#D9FF9A]/90 rounded-xl">
                        <Plus className="w-4 h-4 mr-2" />
                        Create Card
                      </Button>
                    </Link>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  {cards.slice(0, 3).map((card) => (
                    <motion.div
                      key={card.id}
                      whileHover={{ scale: 1.01 }}
                      className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${
                          card.cardType === "visa" 
                            ? "bg-[#D9FF9A]/10" 
                            : "bg-white/10"
                        }`}>
                          <CreditCard className={`w-5 h-5 ${card.cardType === "visa" ? "text-[#D9FF9A]" : "text-white/50"}`} />
                        </div>
                        <div>
                          <p className="font-semibold text-white">{card.name}</p>
                          <p className="text-xs text-white/40">•••• {card.last4}</p>
                        </div>
                      </div>
                      <Badge className={card.status === "active" ? "bg-[#D9FF9A]/10 text-[#D9FF9A] border-0" : "bg-white/5 text-white/40 border-0"}>
                        {card.status}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      <motion.div {...fadeIn} transition={{ delay: 0.35 }}>
        <Card className="border border-[#D9FF9A]/20 bg-gradient-to-r from-[#D9FF9A]/5 to-transparent rounded-2xl overflow-hidden">
          <CardContent className="p-5 sm:p-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#D9FF9A] flex items-center justify-center flex-shrink-0">
                  <Zap className="w-6 h-6 text-black" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-white">Upgrade Your Limits</h3>
                    <Badge className="bg-[#D9FF9A]/20 text-[#D9FF9A] text-xs border-0">Basic</Badge>
                  </div>
                  <p className="text-sm text-white/50">
                    Complete verification to unlock higher spending limits up to $25,000/month
                  </p>
                </div>
              </div>
              <Link href="/dashboard/settings">
                <Button className="bg-[#D9FF9A] text-black hover:bg-[#D9FF9A]/90 rounded-xl whitespace-nowrap">
                  Verify Now
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div {...fadeIn} transition={{ delay: 0.4 }}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { icon: Shield, title: "Zero-Knowledge", desc: "Your identity stays private" },
            { icon: Lock, title: "Self-Custody", desc: "You control your funds" },
            { icon: Globe, title: "Global Access", desc: "Spend anywhere worldwide" },
          ].map((feature, i) => (
            <div key={feature.title} className="p-4 rounded-xl bg-white/5 border border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-[#D9FF9A]/10 flex items-center justify-center">
                  <feature.icon className="w-4 h-4 text-[#D9FF9A]" />
                </div>
                <div>
                  <p className="font-medium text-white text-sm">{feature.title}</p>
                  <p className="text-xs text-white/40">{feature.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </PageTransitionWrapper>
  );
}
