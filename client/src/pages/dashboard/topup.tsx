import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Copy,
  AlertCircle,
  CheckCircle2,
  Clock,
  Wallet,
  RefreshCw,
  Plus,
  Loader2,
  Key,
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
}

const cryptoOptions: CryptoOption[] = [
  {
    id: "SOL",
    name: "Solana",
    symbol: "SOL",
    network: "Solana",
    icon: <SiSolana className="w-6 h-6" />,
    color: "#9945FF",
  },
  {
    id: "ETH",
    name: "Ethereum",
    symbol: "ETH",
    network: "Ethereum",
    icon: <SiEthereum className="w-6 h-6" />,
    color: "#627EEA",
  },
];

const quickAmounts = [25, 50, 100, 150, 200, 250];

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
    return selectedCrypto.id === "SOL" 
      ? cryptoAmount.toFixed(4) 
      : cryptoAmount.toFixed(6);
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
      toast({ title: `${selectedCrypto.symbol} wallet created successfully!` });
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

  const handleCopyAddress = () => {
    if (currentWallet) {
      navigator.clipboard.writeText(currentWallet.address);
      toast({ title: "Address copied to clipboard" });
    }
  };

  const handleCopyPrivateKey = () => {
    navigator.clipboard.writeText(generatedPrivateKey);
    setPrivateKeyCopied(true);
    toast({ title: "Private key copied to clipboard" });
    setTimeout(() => setPrivateKeyCopied(false), 2000);
  };

  const handleCreateWallet = () => {
    createWalletMutation.mutate(selectedCrypto.id);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-4 h-4 text-green-500" />;
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case "failed":
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900" data-testid="text-topup-title">Top Up</h2>
        <p className="text-gray-500">Add funds to your account using cryptocurrency</p>
      </div>

      <Card className="border-[#8F37FF]/20 bg-[#8F37FF]/5">
        <CardContent className="py-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#8F37FF]/10 flex items-center justify-center flex-shrink-0">
              <Wallet className="w-4 h-4 text-[#8F37FF]" />
            </div>
            <div>
              <p className="font-medium text-gray-900">Top-Up Limits</p>
              <p className="text-sm text-gray-600 mt-1">
                <strong>SOL</strong> deposits go to your Visa card, <strong>ETH</strong> deposits go to your Mastercard.
              </p>
              <p className="text-xs text-gray-500 mt-2 border-t border-[#8F37FF]/20 pt-2">
                <strong>Limits:</strong> Basic: $250/card, $750/month | 
                Standard: $5,000/card, $25,000/month | 
                Enterprise: Custom
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-white border-gray-100">
            <CardHeader>
              <CardTitle className="text-gray-900">Select Cryptocurrency</CardTitle>
              <CardDescription>Choose the currency you want to deposit</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {cryptoOptions.map((crypto) => {
                  const hasWallet = walletsData?.wallets?.some(w => w.currency === crypto.id);
                  return (
                    <motion.div
                      key={crypto.id}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setSelectedCrypto(crypto)}
                      className={`p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                        selectedCrypto.id === crypto.id
                          ? "border-[#8F37FF] bg-[#8F37FF]/5"
                          : "border-gray-100 hover:border-gray-200"
                      }`}
                      data-testid={`button-select-crypto-${crypto.id}`}
                    >
                      <div className="flex items-center gap-3">
                        <div 
                          className="w-10 h-10 rounded-full flex items-center justify-center"
                          style={{ backgroundColor: `${crypto.color}20`, color: crypto.color }}
                        >
                          {crypto.icon}
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-900">{crypto.symbol}</span>
                            <Badge variant="secondary" className="text-xs">{crypto.network}</Badge>
                            {hasWallet && (
                              <Badge variant="outline" className="text-xs text-[#8F37FF] border-[#8F37FF]">
                                Active
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-gray-500">{crypto.name}</p>
                        </div>
                        {selectedCrypto.id === crypto.id && (
                          <CheckCircle2 className="w-5 h-5 text-[#8F37FF]" />
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white border-gray-100">
            <CardHeader>
              <CardTitle className="text-gray-900">Deposit Address</CardTitle>
              <CardDescription>
                {currentWallet 
                  ? `Send ${selectedCrypto.symbol} to this address`
                  : `Create a ${selectedCrypto.symbol} wallet to receive deposits`
                }
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {isLoadingWallets ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-8 h-8 animate-spin text-[#8F37FF]" />
                </div>
              ) : currentWallet ? (
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-40 h-40 bg-white border border-gray-100 rounded-lg flex items-center justify-center mx-auto md:mx-0 overflow-hidden">
                    {isLoadingQR ? (
                      <Loader2 className="w-8 h-8 animate-spin text-[#8F37FF]" />
                    ) : qrCodeData?.qrCode ? (
                      <img 
                        src={qrCodeData.qrCode} 
                        alt={`${selectedCrypto.symbol} QR Code`}
                        className="w-full h-full"
                      />
                    ) : (
                      <Wallet className="w-16 h-16 text-gray-300" />
                    )}
                  </div>
                  <div className="flex-1 space-y-4">
                    <div>
                      <p className="text-sm text-gray-500 mb-2">Wallet Address</p>
                      <div className="flex gap-2">
                        <Input
                          value={currentWallet.address}
                          readOnly
                          className="font-mono text-sm"
                          data-testid="input-deposit-address"
                        />
                        <Button variant="outline" onClick={handleCopyAddress} className="border-[#8F37FF] text-[#8F37FF] hover:bg-[#8F37FF]/10" data-testid="button-copy-address">
                          <Copy className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
                      <div className="flex gap-2">
                        <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0" />
                        <div className="text-sm">
                          <p className="font-medium text-amber-800">Important</p>
                          <p className="text-amber-700">
                            Only send {selectedCrypto.symbol} on the {selectedCrypto.network} network. 
                            Sending other tokens may result in permanent loss.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
                    <Wallet className="w-8 h-8 text-gray-400" />
                  </div>
                  <h3 className="font-medium mb-2 text-gray-900">No {selectedCrypto.symbol} Wallet</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Create a wallet to start receiving {selectedCrypto.symbol} deposits
                  </p>
                  <Button 
                    onClick={handleCreateWallet}
                    disabled={createWalletMutation.isPending}
                    className="bg-[#8F37FF] hover:bg-[#7C2FE0]"
                    data-testid="button-create-wallet"
                  >
                    {createWalletMutation.isPending ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Creating...
                      </>
                    ) : (
                      <>
                        <Plus className="w-4 h-4 mr-2" />
                        Create {selectedCrypto.symbol} Wallet
                      </>
                    )}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="bg-white border-gray-100">
            <CardHeader>
              <CardTitle className="text-gray-900">Quick Top Up</CardTitle>
              <CardDescription>
                Select a preset amount (Basic tier: max $250/card)
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-2">
                {quickAmounts.map((amt) => (
                  <Button
                    key={amt}
                    variant={amount === String(amt) ? "default" : "outline"}
                    className={`${amount === String(amt) ? "bg-[#8F37FF] hover:bg-[#7C2FE0]" : "hover:border-[#8F37FF] hover:text-[#8F37FF]"} h-auto py-3 flex-col`}
                    onClick={() => setAmount(String(amt))}
                    data-testid={`button-quick-amount-${amt}`}
                    disabled={isLoadingPrices}
                  >
                    <span className="font-semibold">${amt}</span>
                    <span className="text-xs opacity-70">
                      {isLoadingPrices ? "..." : `≈ ${getCryptoAmount(amt)} ${selectedCrypto.symbol}`}
                    </span>
                  </Button>
                ))}
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-2">Or enter custom amount</p>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">$</span>
                  <Input
                    type="number"
                    placeholder="0.00"
                    className="pl-8 focus:border-[#8F37FF] focus:ring-[#8F37FF]"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    data-testid="input-custom-amount"
                  />
                </div>
              </div>
              {amount && (
                <div className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">You will receive</span>
                    <span className="font-medium text-gray-900">${amount} USD</span>
                  </div>
                  <div className="flex justify-between text-sm mt-2">
                    <span className="text-gray-500">Send approximately</span>
                    <span className="font-medium text-gray-900">
                      {getCryptoAmount(Number(amount))} {selectedCrypto.symbol}
                    </span>
                  </div>
                  {balanceData?.prices && (
                    <div className="flex justify-between text-xs mt-2 pt-2 border-t border-gray-200">
                      <span className="text-gray-400">Current rate</span>
                      <span className="text-gray-400">
                        1 {selectedCrypto.symbol} = ${selectedCrypto.id === "SOL" 
                          ? balanceData.prices.sol.toFixed(2) 
                          : balanceData.prices.eth.toFixed(2)
                        }
                      </span>
                    </div>
                  )}
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="bg-white border-gray-100">
            <CardHeader className="flex flex-row items-center justify-between gap-4">
              <CardTitle className="text-base text-gray-900">My Wallets</CardTitle>
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => queryClient.invalidateQueries({ queryKey: ["/api/wallets"] })}
                className="text-[#8F37FF] hover:bg-[#8F37FF]/10"
                data-testid="button-refresh-wallets"
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
            </CardHeader>
            <CardContent>
              {isLoadingWallets ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin text-[#8F37FF]" />
                </div>
              ) : walletsData?.wallets?.length === 0 ? (
                <div className="text-center py-8">
                  <Wallet className="w-10 h-10 text-gray-300 mx-auto mb-2" />
                  <p className="text-sm text-gray-500" data-testid="text-no-wallets">
                    No wallets yet
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {walletsData?.wallets?.map((wallet) => {
                    const crypto = cryptoOptions.find(c => c.id === wallet.currency);
                    return (
                      <div 
                        key={wallet.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100"
                        onClick={() => {
                          const opt = cryptoOptions.find(c => c.id === wallet.currency);
                          if (opt) setSelectedCrypto(opt);
                        }}
                        data-testid={`wallet-${wallet.currency}`}
                      >
                        <div className="flex items-center gap-3">
                          <div 
                            className="w-8 h-8 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: `${crypto?.color}20`, color: crypto?.color }}
                          >
                            {crypto?.icon}
                          </div>
                          <div>
                            <p className="font-medium text-sm text-gray-900">{wallet.currency}</p>
                            <p className="text-xs text-gray-500 font-mono">
                              {wallet.address.slice(0, 8)}...{wallet.address.slice(-6)}
                            </p>
                          </div>
                        </div>
                        <Badge variant="outline" className="text-[#8F37FF] border-[#8F37FF]">Active</Badge>
                      </div>
                    );
                  })}
                </div>
              )}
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
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Key className="w-5 h-5 text-[#8F37FF]" />
              Save Your Private Key
            </DialogTitle>
            <DialogDescription>
              This is your wallet's private key. Save it securely - you'll need it to access your funds. We cannot recover it for you.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex gap-2">
                <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0" />
                <div className="text-sm">
                  <p className="font-medium text-red-800">Warning</p>
                  <p className="text-red-700">
                    Never share your private key with anyone. Anyone with this key can access your funds.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700">Private Key</p>
              <div className="p-3 bg-gray-50 rounded-lg">
                <code className="text-xs font-mono break-all">{generatedPrivateKey}</code>
              </div>
            </div>

            <div className="flex gap-2">
              <Button 
                variant="outline" 
                className="flex-1 border-[#8F37FF] text-[#8F37FF] hover:bg-[#8F37FF]/10"
                onClick={handleCopyPrivateKey}
              >
                {privateKeyCopied ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2 text-[#8F37FF]" />
                    Copied!
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 mr-2" />
                    Copy Private Key
                  </>
                )}
              </Button>
              <Button 
                className="flex-1 bg-[#8F37FF] hover:bg-[#7C2FE0]"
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
