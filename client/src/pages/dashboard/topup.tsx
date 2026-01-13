import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Copy,
  AlertCircle,
  CheckCircle2,
  Wallet,
  RefreshCw,
  Plus,
  Loader2,
  Key,
  QrCode,
  ArrowRight,
  Info,
} from "lucide-react";
import { SiSolana, SiEthereum } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import {
  Dialog,
  DialogContent,
  DialogDescription,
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
  icon: React.ReactNode;
  color: string;
  bgColor: string;
}

const cryptoOptions: CryptoOption[] = [
  {
    id: "SOL",
    name: "Solana",
    symbol: "SOL",
    network: "Solana",
    icon: <img src="/solana-logo.png" alt="Solana" className="w-7 h-7 object-contain" />,
    color: "#D7FE51",
    bgColor: "bg-transparent",
  },
  {
    id: "ETH",
    name: "Ethereum",
    symbol: "ETH",
    network: "Ethereum",
    icon: <img src="/ethereum-logo.png" alt="Ethereum" className="w-7 h-7 object-contain" />,
    color: "#D7FE51",
    bgColor: "bg-transparent",
  },
];

const quickAmounts = [50, 100, 150, 200, 250];

interface BalanceData {
  totalUsd: number;
  balances: { currency: string; balance: number; usdValue: number }[];
  prices: { sol: number; eth: number };
}

export default function TopUpPage() {
  const [selectedCrypto, setSelectedCrypto] = useState<CryptoOption>(cryptoOptions[0]);
  const [amount, setAmount] = useState("");
  const [showPrivateKeyDialog, setShowPrivateKeyDialog] = useState(false);
  const [generatedPrivateKey, setGeneratedPrivateKey] = useState("");
  const [privateKeyCopied, setPrivateKeyCopied] = useState(false);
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
    if (!balanceData?.prices) return "...";
    const price = selectedCrypto.id === "SOL" ? balanceData.prices.sol : balanceData.prices.eth;
    if (!price || price === 0) return "...";
    const cryptoAmount = usdAmount / price;
    return selectedCrypto.id === "SOL" ? cryptoAmount.toFixed(4) : cryptoAmount.toFixed(6);
  };

  const { data: qrCodeData, isLoading: isLoadingQR } = useQuery<QRCodeData>({
    queryKey: ["/api/wallets", selectedCrypto.id, "qrcode"],
    queryFn: async () => {
      const response = await fetch(`/api/wallets/${selectedCrypto.id}/qrcode`, { credentials: "include" });
      if (!response.ok) return null;
      return response.json();
    },
    enabled: !!walletsData?.wallets?.some(w => w.currency === selectedCrypto.id),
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
      toast({ title: `${selectedCrypto.symbol} wallet created!` });
    },
    onError: (error: any) => {
      toast({ 
        title: "Failed to create wallet", 
        description: error?.message || "Something went wrong",
        variant: "destructive" 
      });
    },
  });

  const currentWallet = walletsData?.wallets?.find(w => w.currency === selectedCrypto.id);
  const currentBalance = balanceData?.balances?.find(b => b.currency === selectedCrypto.id);

  const handleCopyAddress = () => {
    if (currentWallet) {
      navigator.clipboard.writeText(currentWallet.address);
      toast({ title: "Address copied!" });
    }
  };

  const handleCopyPrivateKey = () => {
    navigator.clipboard.writeText(generatedPrivateKey);
    setPrivateKeyCopied(true);
    toast({ title: "Private key copied!" });
    setTimeout(() => setPrivateKeyCopied(false), 2000);
  };

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-white">Top Up</h1>
        <p className="text-white/50">Add funds to your account using cryptocurrency</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <Card className="border border-white/10 bg-[#111] rounded-2xl overflow-hidden">
            <CardContent className="p-0">
              <div className="p-6 border-b border-white/10">
                <h3 className="font-semibold text-[#D7FE51] mb-4">Select Currency</h3>
                <div className="grid grid-cols-2 gap-4">
                  {cryptoOptions.map((crypto) => {
                    const hasWallet = walletsData?.wallets?.some(w => w.currency === crypto.id);
                    const isSelected = selectedCrypto.id === crypto.id;
                    return (
                      <motion.button
                        key={crypto.id}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setSelectedCrypto(crypto)}
                        className={`relative p-5 rounded-2xl border-2 text-left transition-all ${
                          isSelected
                            ? "border-[#D7FE51] bg-[#D7FE51]/5"
                            : "border-white/10 hover:border-white/20 bg-[#111]"
                        }`}
                      >
                        <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-3 ${crypto.bgColor}`} style={{ color: crypto.color }}>
                          {crypto.icon}
                        </div>
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-semibold text-[#D7FE51]">{crypto.symbol}</p>
                          {hasWallet && (
                            <Badge className="bg-[#D7FE51]/20 text-[#D7FE51] text-xs">Active</Badge>
                          )}
                        </div>
                        <p className="text-sm text-[#666666]">{crypto.network} Network</p>
                        {isSelected && (
                          <CheckCircle2 className="absolute top-4 right-4 w-6 h-6 text-[#D7FE51]" />
                        )}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <div className="p-6">
                <h3 className="font-semibold text-[#D7FE51] mb-4">Deposit Address</h3>
                {isLoadingWallets ? (
                  <div className="flex justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-[#D7FE51]" />
                  </div>
                ) : currentWallet ? (
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-40 h-40 bg-[#111] border-2 border-white/10 rounded-2xl flex items-center justify-center mx-auto md:mx-0 overflow-hidden flex-shrink-0">
                      {isLoadingQR ? (
                        <Loader2 className="w-8 h-8 animate-spin text-[#D7FE51]" />
                      ) : qrCodeData?.qrCode ? (
                        <img src={qrCodeData.qrCode} alt="QR Code" className="w-full h-full" />
                      ) : (
                        <QrCode className="w-16 h-16 text-white/30" />
                      )}
                    </div>
                    <div className="flex-1 space-y-4">
                      <div>
                        <p className="text-sm text-[#666666] mb-2">Wallet Address</p>
                        <div className="flex gap-2">
                          <Input
                            value={currentWallet.address}
                            readOnly
                            className="font-mono text-sm bg-black border border-white/20 text-[#D7FE51] rounded-xl"
                          />
                          <Button 
                            variant="outline" 
                            onClick={handleCopyAddress} 
                            className="rounded-xl border-[#D7FE51] text-[#D7FE51] hover:bg-[#D7FE51]/10 px-4"
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                      {currentBalance && (
                        <div className="p-4 rounded-xl bg-white/5">
                          <p className="text-sm text-[#666666] mb-1">Current Balance</p>
                          <p className="text-xl font-bold text-[#D7FE51]">
                            {currentBalance.balance.toFixed(6)} {selectedCrypto.symbol}
                          </p>
                          <p className="text-sm text-[#666666]">≈ ${currentBalance.usdValue.toFixed(2)} USD</p>
                        </div>
                      )}
                      <div className="p-4 rounded-xl bg-[#D7FE51]/10 border border-[#D7FE51]/30">
                        <div className="flex gap-3">
                          <AlertCircle className="w-5 h-5 text-[#D7FE51] flex-shrink-0 mt-0.5" />
                          <div className="text-sm">
                            <p className="font-medium text-[#D7FE51]">Important</p>
                            <p className="text-[#D7FE51]/80">
                              Only send {selectedCrypto.symbol} on {selectedCrypto.network}. Other tokens may be lost.
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center py-12"
                  >
                    <div className={`w-20 h-20 rounded-2xl ${selectedCrypto.bgColor} flex items-center justify-center mx-auto mb-4`} style={{ color: selectedCrypto.color }}>
                      {selectedCrypto.icon}
                    </div>
                    <h3 className="font-semibold text-[#D7FE51] mb-2">No {selectedCrypto.symbol} Wallet</h3>
                    <p className="text-sm text-[#666666] mb-6 max-w-xs mx-auto">
                      Create a wallet to start receiving {selectedCrypto.symbol} deposits
                    </p>
                    <Button 
                      onClick={() => createWalletMutation.mutate(selectedCrypto.id)}
                      disabled={createWalletMutation.isPending}
                      className="bg-[#D7FE51] hover:bg-[#D7FE51]/90 text-black rounded-xl h-12 px-6"
                    >
                      {createWalletMutation.isPending ? (
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      ) : (
                        <Plus className="w-5 h-5 mr-2" />
                      )}
                      Create {selectedCrypto.symbol} Wallet
                    </Button>
                  </motion.div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <Card className="border border-white/10 bg-[#111] rounded-2xl">
            <CardContent className="p-6">
              <h3 className="font-semibold text-[#D7FE51] mb-4">Quick Amount</h3>
              <div className="grid grid-cols-3 gap-2 mb-4">
                {quickAmounts.map((amt) => (
                  <Button
                    key={amt}
                    variant={amount === String(amt) ? "default" : "outline"}
                    className={`h-14 rounded-xl flex-col ${
                      amount === String(amt) 
                        ? "bg-[#D7FE51] hover:bg-[#D7FE51]/90 text-black" 
                        : "border-white/20 hover:border-[#D7FE51] hover:text-[#D7FE51] text-white"
                    }`}
                    onClick={() => setAmount(String(amt))}
                    disabled={isLoadingPrices}
                  >
                    <span className="font-bold">${amt}</span>
                  </Button>
                ))}
              </div>
              
              <div className="relative mb-4">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#666666] font-medium">$</span>
                <Input
                  type="number"
                  placeholder="Custom amount"
                  className="pl-8 h-14 rounded-xl bg-black border border-white/20 text-[#D7FE51] placeholder:text-[#666666] text-lg font-medium"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>

              {amount && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="p-4 rounded-xl bg-[#D7FE51]/5 border border-[#D7FE51]/20"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#666666]">You send</span>
                    <span className="font-bold text-[#D7FE51]">
                      {getCryptoAmount(Number(amount))} {selectedCrypto.symbol}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-[#666666]">You receive</span>
                    <span className="font-bold text-[#D7FE51]">${amount} USD</span>
                  </div>
                  {balanceData?.prices && (
                    <div className="text-xs text-[#666666] mt-3 pt-3 border-t border-[#D7FE51]/10">
                      1 {selectedCrypto.symbol} = ${(selectedCrypto.id === "SOL" 
                        ? balanceData.prices.sol 
                        : balanceData.prices.eth
                      ).toFixed(2)} USD
                    </div>
                  )}
                </motion.div>
              )}
            </CardContent>
          </Card>

          <Card className="border border-white/10 bg-[#111] rounded-2xl">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-[#D7FE51]">My Wallets</h3>
                <Button 
                  variant="ghost" 
                  size="icon"
                  onClick={() => queryClient.invalidateQueries({ queryKey: ["/api/wallets"] })}
                  className="h-8 w-8 rounded-lg text-[#D7FE51] hover:bg-[#D7FE51]/10"
                >
                  <RefreshCw className="w-4 h-4" />
                </Button>
              </div>
              
              {isLoadingWallets ? (
                <div className="flex justify-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin text-[#D7FE51]" />
                </div>
              ) : !walletsData?.wallets?.length ? (
                <div className="text-center py-8">
                  <Wallet className="w-10 h-10 text-white/30 mx-auto mb-2" />
                  <p className="text-sm text-[#666666]">No wallets yet</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {walletsData.wallets.map((wallet) => {
                    const crypto = cryptoOptions.find(c => c.id === wallet.currency);
                    const balance = balanceData?.balances?.find(b => b.currency === wallet.currency);
                    return (
                      <div 
                        key={wallet.id}
                        onClick={() => {
                          const opt = cryptoOptions.find(c => c.id === wallet.currency);
                          if (opt) setSelectedCrypto(opt);
                        }}
                        className={`flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all ${
                          selectedCrypto.id === wallet.currency 
                            ? "bg-[#D7FE51]/5 border-2 border-[#D7FE51]" 
                            : "bg-white/5 hover:bg-white/10 border-2 border-transparent"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${crypto?.bgColor}`} style={{ color: crypto?.color }}>
                            {crypto?.icon}
                          </div>
                          <div>
                            <p className="font-semibold text-sm text-[#D7FE51]">{wallet.currency}</p>
                            <p className="text-xs text-[#666666] font-mono">
                              {wallet.address.slice(0, 6)}...{wallet.address.slice(-4)}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-sm text-[#D7FE51]">
                            ${(balance?.usdValue || 0).toFixed(2)}
                          </p>
                          <p className="text-xs text-[#666666]">
                            {(balance?.balance || 0).toFixed(4)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="border border-[#D7FE51]/20 bg-[#D7FE51]/5 rounded-2xl">
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-[#D7FE51] flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-[#D7FE51] mb-1">Deposit Limits</p>
                  <p className="text-[#666666]">
                    Basic: $250/card | Standard: $5,000/card | Enterprise: Custom
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      <Dialog open={showPrivateKeyDialog} onOpenChange={(open) => {
        if (!open) {
          setGeneratedPrivateKey("");
          setPrivateKeyCopied(false);
        }
        setShowPrivateKeyDialog(open);
      }}>
        <DialogContent className="sm:max-w-lg rounded-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Key className="w-5 h-5 text-[#D7FE51]" />
              Save Your Private Key
            </DialogTitle>
            <DialogDescription>
              This key grants access to your funds. Save it securely - we cannot recover it.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-[#D7FE51]/10 border border-[#D7FE51]/30">
              <div className="flex gap-3">
                <AlertCircle className="w-5 h-5 text-[#D7FE51] flex-shrink-0" />
                <p className="text-sm text-[#D7FE51]">
                  <strong>Never share</strong> your private key. Anyone with it can access your funds.
                </p>
              </div>
            </div>
            
            <div className="p-4 rounded-xl bg-white/5">
              <p className="text-sm text-[#666666] mb-2">Private Key</p>
              <code className="text-xs font-mono break-all text-[#D7FE51]">{generatedPrivateKey}</code>
            </div>

            <div className="flex gap-3">
              <Button 
                variant="outline" 
                className="flex-1 rounded-xl border-[#D7FE51] text-[#D7FE51] hover:bg-[#D7FE51]/10"
                onClick={handleCopyPrivateKey}
              >
                {privateKeyCopied ? (
                  <><CheckCircle2 className="w-4 h-4 mr-2" /> Copied!</>
                ) : (
                  <><Copy className="w-4 h-4 mr-2" /> Copy Key</>
                )}
              </Button>
              <Button 
                className="flex-1 bg-[#D7FE51] hover:bg-[#b8d946] rounded-xl"
                onClick={() => setShowPrivateKeyDialog(false)}
              >
                I've Saved It
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
