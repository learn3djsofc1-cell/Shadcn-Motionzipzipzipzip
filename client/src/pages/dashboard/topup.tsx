import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Copy,
  CheckCircle2,
  Wallet,
  Loader2,
  Key,
  QrCode,
  Shield,
  Lock,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Eye,
  EyeOff,
  Zap,
  AlertTriangle,
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { GlowLine, PulsingRing, PulseRingBorder, StepProgressConnector, PageTransitionWrapper } from "@/components/ui/svg-animations";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface WalletData {
  id: string;
  currency: string;
  address: string;
  createdAt: string;
}

interface QRCodeData {
  currency: string;
  address: string;
  qrCode: string;
}

interface CryptoOption {
  id: string;
  name: string;
  symbol: string;
  network: string;
  color: string;
}

const cryptoOptions: CryptoOption[] = [
  {
    id: "SOL",
    name: "Solana",
    symbol: "SOL",
    network: "Solana Network",
    color: "#9945FF",
  },
  {
    id: "ETH",
    name: "Ethereum",
    symbol: "ETH",
    network: "Ethereum Mainnet",
    color: "#627EEA",
  },
];

const quickAmounts = [50, 100, 200, 500];

interface BalanceData {
  totalUsd: number;
  balances: { currency: string; balance: number; usdValue: number }[];
  prices: { sol: number; eth: number };
}

export default function TopUpPage() {
  const [step, setStep] = useState(1);
  const [selectedCrypto, setSelectedCrypto] = useState<CryptoOption | null>(null);
  const [amount, setAmount] = useState("");
  const [showPrivateKeyDialog, setShowPrivateKeyDialog] = useState(false);
  const [generatedPrivateKey, setGeneratedPrivateKey] = useState("");
  const [privateKeyCopied, setPrivateKeyCopied] = useState(false);
  const [showPrivateKey, setShowPrivateKey] = useState(false);
  const [addressCopied, setAddressCopied] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: walletsData, isLoading: isLoadingWallets } = useQuery<{ wallets: WalletData[] }>({
    queryKey: ["/api/wallets"],
    queryFn: async () => {
      const response = await fetch("/api/wallets", { credentials: "include" });
      if (!response.ok) throw new Error("Failed to fetch wallets");
      return response.json();
    },
  });

  const { data: balanceData, isLoading: isLoadingPrices } = useQuery<BalanceData>({
    queryKey: ["/api/balance"],
    queryFn: async () => {
      const response = await fetch("/api/balance", { credentials: "include" });
      if (!response.ok) throw new Error("Failed to fetch prices");
      return response.json();
    },
    refetchInterval: 60000,
  });

  const getCryptoAmount = (usdAmount: number): string => {
    if (!balanceData?.prices || !selectedCrypto) return "...";
    const price = selectedCrypto.id === "SOL" ? balanceData.prices.sol : balanceData.prices.eth;
    if (!price || price === 0) return "...";
    const cryptoAmount = usdAmount / price;
    return selectedCrypto.id === "SOL" ? cryptoAmount.toFixed(4) : cryptoAmount.toFixed(6);
  };

  const { data: qrCodeData, isLoading: isLoadingQR } = useQuery<QRCodeData>({
    queryKey: ["/api/wallets", selectedCrypto?.id, "qrcode"],
    queryFn: async () => {
      const response = await fetch(`/api/wallets/${selectedCrypto?.id}/qrcode`, { credentials: "include" });
      if (!response.ok) return null;
      return response.json();
    },
    enabled: !!selectedCrypto && !!walletsData?.wallets?.some(w => w.currency === selectedCrypto.id),
  });

  const createWalletMutation = useMutation({
    mutationFn: async (currency: string) => {
      const response = await apiRequest("POST", "/api/wallets", { currency });
      return response.json();
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["/api/wallets"] });
      setGeneratedPrivateKey(data.privateKey);
      setShowPrivateKeyDialog(true);
      toast({ title: `${selectedCrypto?.symbol} wallet created!` });
    },
    onError: (error: any) => {
      toast({ 
        title: "Failed to create wallet", 
        description: error?.message || "Something went wrong",
        variant: "destructive" 
      });
    },
  });

  const currentWallet = selectedCrypto ? walletsData?.wallets?.find(w => w.currency === selectedCrypto.id) : null;
  const currentBalance = selectedCrypto ? balanceData?.balances?.find(b => b.currency === selectedCrypto.id) : null;

  const handleCopyAddress = () => {
    if (currentWallet) {
      navigator.clipboard.writeText(currentWallet.address);
      setAddressCopied(true);
      toast({ title: "Address copied!" });
      setTimeout(() => setAddressCopied(false), 2000);
    }
  };

  const handleCopyPrivateKey = () => {
    navigator.clipboard.writeText(generatedPrivateKey);
    setPrivateKeyCopied(true);
    toast({ title: "Private key copied!" });
    setTimeout(() => setPrivateKeyCopied(false), 2000);
  };

  const handleSelectCrypto = (crypto: CryptoOption) => {
    setSelectedCrypto(crypto);
    const hasWallet = walletsData?.wallets?.some(w => w.currency === crypto.id);
    if (hasWallet) {
      setStep(2);
    }
  };

  const handleCreateWallet = () => {
    if (selectedCrypto) {
      createWalletMutation.mutate(selectedCrypto.id);
    }
  };

  const steps = [
    { num: 1, label: "Select Asset" },
    { num: 2, label: "Deposit" },
    { num: 3, label: "Confirm" },
  ];

  return (
    <PageTransitionWrapper className="space-y-8 max-w-4xl mx-auto">
      <div>
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#D9FF9A]/10 border border-[#D9FF9A]/20 mb-3"
        >
          <Shield className="w-3.5 h-3.5 text-[#D9FF9A]" />
          <span className="text-xs text-[#D9FF9A] font-medium">Non-Custodial Deposits</span>
        </motion.div>
        <h1 className="text-3xl font-bold text-white">Top Up</h1>
        <p className="text-white/50 mt-1">Add crypto to your privacy-protected wallet</p>
      </div>

      <div className="flex items-center justify-center gap-2 sm:gap-4 mb-8">
        {steps.map((s, i) => (
          <div key={s.num} className="flex items-center">
            <motion.div
              initial={false}
              animate={{
                backgroundColor: step >= s.num ? "#D9FF9A" : "rgba(255,255,255,0.1)",
                scale: step === s.num ? 1.1 : 1,
              }}
              className="flex items-center gap-2 px-4 py-2 rounded-full"
            >
              <span className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold ${
                step >= s.num ? "bg-black text-[#D9FF9A]" : "bg-white/10 text-white/50"
              }`}>
                {step > s.num ? <CheckCircle2 className="w-4 h-4" /> : s.num}
              </span>
              <span className={`text-sm font-medium hidden sm:block ${
                step >= s.num ? "text-black" : "text-white/50"
              }`}>
                {s.label}
              </span>
            </motion.div>
            {i < steps.length - 1 && (
              <div className={`w-8 sm:w-12 h-0.5 mx-2 ${step > s.num ? "bg-[#D9FF9A]" : "bg-white/10"}`} />
            )}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Choose Your Asset</h2>
              <p className="text-white/50">Select which cryptocurrency you want to deposit</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto">
              {cryptoOptions.map((crypto) => {
                const hasWallet = walletsData?.wallets?.some(w => w.currency === crypto.id);
                const balance = balanceData?.balances?.find(b => b.currency === crypto.id);
                const isSelected = selectedCrypto?.id === crypto.id;

                return (
                  <motion.button
                    key={crypto.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelectCrypto(crypto)}
                    className={`relative p-6 rounded-2xl border-2 transition-all text-left ${
                      isSelected
                        ? "border-[#D9FF9A] bg-[#D9FF9A]/5"
                        : "border-white/10 bg-[#111] hover:border-white/20"
                    }`}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-14 h-14 rounded-2xl flex items-center justify-center" style={{ backgroundColor: `${crypto.color}20` }}>
                        <img 
                          src={crypto.id === "SOL" ? "/solana-logo.png" : "/ethereum-logo.png"} 
                          alt={crypto.name} 
                          className="w-8 h-8 object-contain" 
                        />
                      </div>
                      {hasWallet && (
                        <Badge className="bg-[#D9FF9A]/10 text-[#D9FF9A] border-[#D9FF9A]/20">
                          <Wallet className="w-3 h-3 mr-1" />
                          Active
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">{crypto.name}</h3>
                    <p className="text-white/40 text-sm mb-3">{crypto.network}</p>
                    {hasWallet && balance && (
                      <div className="pt-3 border-t border-white/10">
                        <p className="text-white/40 text-xs">Current Balance</p>
                        <p className="text-[#D9FF9A] font-bold">
                          {balance.balance.toFixed(4)} {crypto.symbol}
                        </p>
                        <p className="text-white/50 text-sm">${balance.usdValue.toFixed(2)}</p>
                      </div>
                    )}
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-4 right-4"
                      >
                        <CheckCircle2 className="w-6 h-6 text-[#D9FF9A]" />
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>

            {selectedCrypto && !walletsData?.wallets?.some(w => w.currency === selectedCrypto.id) && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto"
              >
                <Card className="border border-[#D9FF9A]/20 bg-[#D9FF9A]/5 rounded-2xl relative overflow-hidden">
                  <GlowLine className="top-0" />
                  <CardContent className="p-6 text-center">
                    <div className="w-16 h-16 rounded-2xl bg-[#D9FF9A]/10 flex items-center justify-center mx-auto mb-4 relative">
                      <Wallet className="w-8 h-8 text-[#D9FF9A]" />
                      <PulseRingBorder borderRadius="rounded-2xl" duration={2.5} />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Create {selectedCrypto.symbol} Wallet</h3>
                    <p className="text-white/50 mb-6">
                      You need a wallet to receive {selectedCrypto.name} deposits. This creates a secure, non-custodial address.
                    </p>
                    <Button
                      onClick={handleCreateWallet}
                      disabled={createWalletMutation.isPending}
                      className="bg-[#D9FF9A] hover:bg-[#D9FF9A]/90 text-black rounded-xl h-12 px-8 font-semibold"
                    >
                      {createWalletMutation.isPending ? (
                        <Loader2 className="w-5 h-5 animate-spin mr-2" />
                      ) : (
                        <Sparkles className="w-5 h-5 mr-2" />
                      )}
                      Create Wallet
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {selectedCrypto && walletsData?.wallets?.some(w => w.currency === selectedCrypto.id) && (
              <div className="flex justify-center">
                <Button
                  onClick={() => setStep(2)}
                  className="bg-[#D9FF9A] hover:bg-[#D9FF9A]/90 text-black rounded-xl h-12 px-8 font-semibold"
                >
                  Continue to Deposit
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
              </div>
            )}
          </motion.div>
        )}

        {step === 2 && selectedCrypto && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-2">Deposit {selectedCrypto.symbol}</h2>
              <p className="text-white/50">Send crypto to your wallet address</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 max-w-4xl mx-auto">
              <Card className="border border-white/10 bg-[#111] rounded-2xl overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${selectedCrypto.color}20` }}>
                      <img 
                        src={selectedCrypto.id === "SOL" ? "/solana-logo.png" : "/ethereum-logo.png"} 
                        alt={selectedCrypto.name} 
                        className="w-7 h-7 object-contain" 
                      />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{selectedCrypto.name}</h3>
                      <p className="text-white/40 text-sm">{selectedCrypto.network}</p>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="text-white/50 text-sm mb-2 block">Deposit Address</label>
                    <div className="bg-black/50 rounded-xl p-4 break-all">
                      <p className="font-mono text-white text-sm leading-relaxed">{currentWallet?.address}</p>
                    </div>
                    <Button
                      onClick={handleCopyAddress}
                      variant="outline"
                      className="w-full mt-3 h-11 rounded-xl border-white/10 text-white hover:bg-[#D9FF9A]/10 hover:text-[#D9FF9A] hover:border-[#D9FF9A]/30"
                    >
                      {addressCopied ? (
                        <>
                          <CheckCircle2 className="w-4 h-4 mr-2 text-[#D9FF9A]" />
                          Copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 mr-2" />
                          Copy Address
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="flex items-start gap-3 p-4 bg-[#D9FF9A]/5 border border-[#D9FF9A]/20 rounded-xl">
                    <Shield className="w-5 h-5 text-[#D9FF9A] flex-shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="text-[#D9FF9A] font-medium">Privacy Protected</p>
                      <p className="text-white/50">Only send {selectedCrypto.symbol} on {selectedCrypto.network}. Other assets may be lost.</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-white/10 bg-[#111] rounded-2xl overflow-hidden">
                <CardContent className="p-6">
                  <div className="text-center">
                    <h3 className="text-lg font-bold text-white mb-4">Scan QR Code</h3>
                    <AnimatePresence mode="wait">
                      {isLoadingQR ? (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="w-48 h-48 mx-auto bg-white/5 rounded-2xl flex items-center justify-center"
                        >
                          <Loader2 className="w-8 h-8 animate-spin text-[#D9FF9A]" />
                        </motion.div>
                      ) : qrCodeData?.qrCode ? (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="relative inline-block"
                        >
                          <div className="bg-white p-4 rounded-2xl">
                            <img
                              src={qrCodeData.qrCode}
                              alt="QR Code"
                              className="w-40 h-40"
                            />
                          </div>
                          <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-[#D9FF9A] flex items-center justify-center">
                            <QrCode className="w-5 h-5 text-black" />
                          </div>
                        </motion.div>
                      ) : (
                        <div className="w-48 h-48 mx-auto bg-white/5 rounded-2xl flex items-center justify-center">
                          <QrCode className="w-12 h-12 text-white/20" />
                        </div>
                      )}
                    </AnimatePresence>

                    <div className="mt-6 space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-white/40">Current Balance</span>
                        <span className="text-white font-medium">
                          {currentBalance?.balance.toFixed(4) ?? "0.0000"} {selectedCrypto.symbol}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-white/40">USD Value</span>
                        <span className="text-[#D9FF9A] font-bold">
                          ${currentBalance?.usdValue.toFixed(2) ?? "0.00"}
                        </span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="max-w-4xl mx-auto">
              <Card className="border border-white/10 bg-[#111] rounded-2xl">
                <CardContent className="p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Quick Estimate</h3>
                  <div className="flex flex-wrap gap-3 mb-4">
                    {quickAmounts.map((amt) => (
                      <motion.button
                        key={amt}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setAmount(String(amt))}
                        className={`px-5 py-3 rounded-xl font-bold transition-all ${
                          amount === String(amt)
                            ? "bg-[#D9FF9A] text-black"
                            : "bg-white/5 text-white border border-white/10 hover:border-[#D9FF9A]/30"
                        }`}
                      >
                        ${amt}
                      </motion.button>
                    ))}
                    <Input
                      type="number"
                      placeholder="Custom"
                      value={quickAmounts.includes(Number(amount)) ? "" : amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-24 h-12 rounded-xl bg-black/50 border-white/10 text-white text-center"
                    />
                  </div>
                  {amount && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center justify-between p-4 bg-[#D9FF9A]/5 border border-[#D9FF9A]/20 rounded-xl"
                    >
                      <div>
                        <p className="text-white/50 text-sm">You need to send approximately</p>
                        <p className="text-2xl font-bold text-[#D9FF9A]">
                          {isLoadingPrices ? "..." : getCryptoAmount(Number(amount))} {selectedCrypto.symbol}
                        </p>
                      </div>
                      <Zap className="w-8 h-8 text-[#D9FF9A]" />
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-center gap-4">
              <Button
                onClick={() => setStep(1)}
                variant="ghost"
                className="h-12 px-6 rounded-xl text-white/70 hover:text-white hover:bg-white/5"
              >
                <ChevronLeft className="w-5 h-5 mr-2" />
                Back
              </Button>
              <Button
                onClick={() => setStep(3)}
                className="bg-[#D9FF9A] hover:bg-[#D9FF9A]/90 text-black rounded-xl h-12 px-8 font-semibold"
              >
                I've Sent the Crypto
                <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            </div>
          </motion.div>
        )}

        {step === 3 && selectedCrypto && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-6"
          >
            <div className="text-center mb-8">
              <div className="w-20 h-20 rounded-full bg-[#D9FF9A]/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-10 h-10 text-[#D9FF9A]" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Deposit Initiated</h2>
              <p className="text-white/50">Your {selectedCrypto.symbol} is on its way</p>
            </div>

            <div className="max-w-lg mx-auto space-y-4">
              <Card className="border border-white/10 bg-[#111] rounded-2xl">
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-white/50">Asset</span>
                    <div className="flex items-center gap-2">
                      <img 
                        src={selectedCrypto.id === "SOL" ? "/solana-logo.png" : "/ethereum-logo.png"} 
                        alt={selectedCrypto.name} 
                        className="w-5 h-5 object-contain" 
                      />
                      <span className="text-white font-medium">{selectedCrypto.name}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/50">Network</span>
                    <span className="text-white font-medium">{selectedCrypto.network}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-white/50">Status</span>
                    <Badge className="bg-yellow-500/10 text-yellow-500 border-yellow-500/20">
                      <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                      Pending Confirmation
                    </Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="border border-[#D9FF9A]/20 bg-[#D9FF9A]/5 rounded-2xl">
                <CardContent className="p-5">
                  <div className="flex items-start gap-3">
                    <Lock className="w-5 h-5 text-[#D9FF9A] flex-shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p className="text-[#D9FF9A] font-medium">Privacy Reminder</p>
                      <p className="text-white/50">
                        Your funds remain in your control until you issue a card. We never access your private keys.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="text-center text-white/40 text-sm">
                Deposits typically confirm within 2-5 minutes depending on network congestion.
              </div>
            </div>

            <div className="flex justify-center gap-4">
              <Button
                onClick={() => setStep(2)}
                variant="ghost"
                className="h-12 px-6 rounded-xl text-white/70 hover:text-white hover:bg-white/5"
              >
                <ChevronLeft className="w-5 h-5 mr-2" />
                Back
              </Button>
              <Button
                onClick={() => { setStep(1); setSelectedCrypto(null); setAmount(""); }}
                className="bg-[#D9FF9A] hover:bg-[#D9FF9A]/90 text-black rounded-xl h-12 px-8 font-semibold"
              >
                Make Another Deposit
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Dialog open={showPrivateKeyDialog} onOpenChange={setShowPrivateKeyDialog}>
        <DialogContent className="sm:max-w-md bg-[#111] border-white/10">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center gap-2">
              <Key className="w-5 h-5 text-[#D9FF9A]" />
              Save Your Private Key
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="flex items-start gap-3 p-4 bg-red-500/10 border border-red-500/20 rounded-xl">
              <AlertTriangle className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="text-red-400 font-medium">Critical Security Notice</p>
                <p className="text-white/50">
                  This is the ONLY time you'll see this key. Save it securely. Anyone with this key controls your funds.
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-white/50 text-sm">Private Key</label>
              <div className="relative">
                <div className="bg-black/50 rounded-xl p-4 pr-12 font-mono text-sm break-all">
                  {showPrivateKey ? (
                    <span className="text-[#D9FF9A]">{generatedPrivateKey}</span>
                  ) : (
                    <span className="text-white/30">{"•".repeat(64)}</span>
                  )}
                </div>
                <button
                  onClick={() => setShowPrivateKey(!showPrivateKey)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center hover:bg-white/10"
                >
                  {showPrivateKey ? (
                    <EyeOff className="w-4 h-4 text-white/50" />
                  ) : (
                    <Eye className="w-4 h-4 text-white/50" />
                  )}
                </button>
              </div>
            </div>

            <Button
              onClick={handleCopyPrivateKey}
              className="w-full h-12 rounded-xl bg-[#D9FF9A] hover:bg-[#D9FF9A]/90 text-black font-semibold"
            >
              {privateKeyCopied ? (
                <>
                  <CheckCircle2 className="w-5 h-5 mr-2" />
                  Copied to Clipboard
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5 mr-2" />
                  Copy Private Key
                </>
              )}
            </Button>

            <Button
              onClick={() => { setShowPrivateKeyDialog(false); setStep(2); }}
              variant="ghost"
              className="w-full h-12 rounded-xl text-white/70 hover:text-white hover:bg-white/5"
            >
              I've Saved It Securely
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </PageTransitionWrapper>
  );
}
