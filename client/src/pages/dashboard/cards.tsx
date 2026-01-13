import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Plus,
  CreditCard,
  Eye,
  EyeOff,
  Copy,
  Snowflake,
  Trash2,
  Wallet,
  Loader2,
  MoreHorizontal,
  CheckCircle2,
  Info,
} from "lucide-react";
import { SiVisa, SiMastercard } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";

interface VirtualCard {
  id: string;
  name: string;
  last4: string;
  expiry: string;
  cvv: string;
  fullNumber: string;
  status: "active" | "frozen";
  balance: number;
  currency: string;
  cardType: "visa" | "mastercard";
  walletCurrency: "SOL" | "ETH";
}

interface BalanceData {
  totalUsd: number;
  balances: { currency: string; balance: number; usdValue: number }[];
  prices: { sol: number; eth: number };
}

function VirtualCardDisplay({ 
  card, 
  showDetails, 
  onToggleDetails,
  onCopy,
  onFreeze,
  onDelete,
  isUpdating,
  walletBalance,
  isLoadingBalance
}: { 
  card: VirtualCard;
  showDetails: boolean;
  onToggleDetails: () => void;
  onCopy: (text: string, label: string) => void;
  onFreeze: () => void;
  onDelete: () => void;
  isUpdating?: boolean;
  walletBalance?: number;
  isLoadingBalance?: boolean;
}) {
  const isMastercard = card.cardType === "mastercard";
  const isFrozen = card.status === "frozen";
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="group"
    >
      <div className={`relative aspect-[1.6/1] rounded-2xl p-6 overflow-hidden ${
        isFrozen 
          ? "bg-gradient-to-br from-gray-400 to-gray-600"
          : isMastercard 
            ? "bg-gradient-to-br from-[#1a1a1a] via-[#0d0d0d] to-[#000000] border border-white/10"
            : "bg-gradient-to-br from-[#1a1a1a] via-[#0d0d0d] to-[#000000] border border-[#D7FE51]/30"
      }`}>
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJ3aGl0ZSIgc3Ryb2tlLW9wYWNpdHk9IjAuMDUiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-50" />
        
        <div className="relative z-10 h-full flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2">
              {isFrozen && (
                <Badge className="bg-black text-[#D7FE51] backdrop-blur-sm border border-[#D7FE51]/30">
                  <Snowflake className="w-3 h-3 mr-1" />
                  Frozen
                </Badge>
              )}
              <div className={`flex items-center gap-2 text-xs ${isFrozen ? "text-white" : "text-[#666666]"}`}>
                <Wallet className="w-4 h-4" />
                <span>{card.walletCurrency} Wallet</span>
              </div>
            </div>
            {isMastercard ? (
              <div className="flex items-center">
                <div className="w-6 h-6 rounded-full bg-[#EB001B] -mr-2"></div>
                <div className="w-6 h-6 rounded-full bg-[#F79E1B] opacity-90"></div>
              </div>
            ) : (
              <SiVisa className="w-14 h-8 text-white" />
            )}
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-[#666666] text-xs mb-1">Card Number</p>
              <div className="flex items-center gap-2">
                <p className="font-mono text-[#D7FE51] text-lg tracking-widest">
                  {showDetails 
                    ? card.fullNumber.replace(/(.{4})/g, "$1 ").trim() 
                    : `•••• •••• •••• ${card.last4}`
                  }
                </p>
                {showDetails && (
                  <button
                    className="w-6 h-6 rounded-full bg-[#111]/10 flex items-center justify-center hover:bg-[#111]/20 transition-colors"
                    onClick={() => onCopy(card.fullNumber, "Card number")}
                  >
                    <Copy className="w-3 h-3 text-[#D7FE51]" />
                  </button>
                )}
              </div>
            </div>

            <div className="flex gap-8">
              <div>
                <p className="text-[#666666] text-xs mb-1">Expiry</p>
                <p className="font-mono text-[#D7FE51]">{card.expiry}</p>
              </div>
              <div>
                <p className="text-[#666666] text-xs mb-1">CVV</p>
                <div className="flex items-center gap-2">
                  <p className="font-mono text-[#D7FE51]">
                    {showDetails ? card.cvv : "•••"}
                  </p>
                  {showDetails && (
                    <button
                      className="w-6 h-6 rounded-full bg-[#111]/10 flex items-center justify-center hover:bg-[#111]/20 transition-colors"
                      onClick={() => onCopy(card.cvv, "CVV")}
                    >
                      <Copy className="w-3 h-3 text-[#D7FE51]" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="font-semibold text-[#D7FE51]">{card.name}</p>
          <p className="text-sm text-[#666666]">
            {isLoadingBalance ? (
              <Loader2 className="w-3 h-3 animate-spin inline" />
            ) : (
              <span className="font-medium text-[#D7FE51]">${(walletBalance ?? 0).toFixed(2)}</span>
            )} available
          </p>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={(e) => { e.stopPropagation(); onToggleDetails(); }}
            className="h-9 w-9 rounded-xl hover:bg-[#D7FE51]/10 hover:text-[#D7FE51]"
          >
            {showDetails ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </Button>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={(e) => { e.stopPropagation(); if (!isUpdating) onFreeze(); }}
            disabled={isUpdating}
            className="h-9 w-9 rounded-xl hover:bg-[#D7FE51]/10 hover:text-[#D7FE51]"
          >
            <Snowflake className="w-4 h-4" />
          </Button>
          <Button 
            variant="ghost" 
            size="icon"
            onClick={(e) => { e.stopPropagation(); if (!isUpdating) onDelete(); }}
            disabled={isUpdating}
            className="h-9 w-9 rounded-xl hover:bg-[#D7FE51]/10 hover:text-[#D7FE51]"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  );
}

export default function CardsPage() {
  const [showDetails, setShowDetails] = useState<Record<string, boolean>>({});
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newCardName, setNewCardName] = useState("");
  const [newCardType, setNewCardType] = useState<"visa" | "mastercard">("visa");
  const [updatingCardId, setUpdatingCardId] = useState<string | null>(null);
  const freezeInProgressRef = useRef<Set<string>>(new Set());
  const { toast } = useToast();

  const { data: cardsData, isLoading } = useQuery<{ cards: VirtualCard[] }>({
    queryKey: ["/api/cards"],
    queryFn: async () => {
      const response = await fetch("/api/cards", { credentials: "include" });
      if (!response.ok) throw new Error("Failed to fetch cards");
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

  const getWalletBalance = (walletCurrency: string): number => {
    if (!balanceData?.balances) return 0;
    const wallet = balanceData.balances.find(b => b.currency === walletCurrency);
    return wallet?.usdValue ?? 0;
  };

  const createCardMutation = useMutation({
    mutationFn: async (data: { name: string; cardType: string }) => {
      const response = await apiRequest("POST", "/api/cards", data);
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to create card");
      }
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cards"] });
      setNewCardName("");
      setCreateDialogOpen(false);
      toast({ title: "Card created successfully" });
    },
    onError: (error: Error) => {
      toast({ title: error.message, variant: "destructive" });
    },
  });

  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const response = await apiRequest("PATCH", `/api/cards/${id}/status`, { status });
      return response.json();
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["/api/cards"] });
      toast({ title: variables.status === "frozen" ? "Card frozen" : "Card unfrozen" });
      freezeInProgressRef.current.delete(variables.id);
      setUpdatingCardId(null);
    },
    onError: (_, variables) => {
      toast({ title: "Failed to update card", variant: "destructive" });
      freezeInProgressRef.current.delete(variables.id);
      setUpdatingCardId(null);
    },
  });

  const deleteCardMutation = useMutation({
    mutationFn: async (id: string) => {
      setUpdatingCardId(id);
      const response = await fetch(`/api/cards/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to delete card");
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cards"] });
      toast({ title: "Card deleted" });
      setUpdatingCardId(null);
    },
    onError: (error: Error) => {
      toast({ title: error.message, variant: "destructive" });
      setUpdatingCardId(null);
    },
  });

  const handleCreateCard = () => {
    if (!newCardName.trim()) {
      toast({ title: "Please enter a card name", variant: "destructive" });
      return;
    }
    createCardMutation.mutate({ name: newCardName, cardType: newCardType });
  };

  const cards = cardsData?.cards || [];
  const hasVisa = cards.some(c => c.cardType === "visa");
  const hasMastercard = cards.some(c => c.cardType === "mastercard");
  const canCreateMore = cards.length < 2;

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: `${label} copied` });
  };

  const handleFreeze = useCallback((card: VirtualCard) => {
    if (freezeInProgressRef.current.has(card.id)) {
      return;
    }
    freezeInProgressRef.current.add(card.id);
    setUpdatingCardId(card.id);
    const newStatus = card.status === "frozen" ? "active" : "frozen";
    updateStatusMutation.mutate({ id: card.id, status: newStatus });
  }, [updateStatusMutation]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#D7FE51]" />
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Virtual Cards</h1>
          <p className="text-white/50">Create and manage your virtual payment cards</p>
        </div>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              className="bg-[#D7FE51] hover:bg-[#D7FE51]/90 text-black rounded-xl h-11 px-5" 
              disabled={!canCreateMore}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Card
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md bg-[#111] border-white/10">
            <DialogHeader>
              <DialogTitle className="text-[#D7FE51]">Create Virtual Card</DialogTitle>
              <DialogDescription className="text-[#666666]">
                Choose a card type linked to your crypto wallet.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label className="text-[#D7FE51]">Card Name</Label>
                <Input
                  placeholder="e.g., Shopping, Travel"
                  value={newCardName}
                  onChange={(e) => setNewCardName(e.target.value)}
                  className="rounded-xl bg-black border-white/20 text-[#D7FE51]"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-[#D7FE51]">Card Type</Label>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { type: "visa" as const, label: "Visa", wallet: "SOL", disabled: hasVisa, Icon: SiVisa },
                    { type: "mastercard" as const, label: "Mastercard", wallet: "ETH", disabled: hasMastercard, Icon: SiMastercard },
                  ].map(({ type, label, wallet, disabled, Icon }) => (
                    <button
                      key={type}
                      type="button"
                      disabled={disabled}
                      onClick={() => setNewCardType(type)}
                      className={`relative p-4 rounded-xl border-2 transition-all ${
                        newCardType === type && !disabled
                          ? "border-[#D7FE51] bg-black"
                          : disabled
                          ? "border-white/10 bg-black opacity-50 cursor-not-allowed"
                          : "border-white/20 bg-black hover:border-[#D7FE51]/50"
                      }`}
                    >
                      <Icon className={`w-10 h-6 mb-2 ${type === "visa" ? "text-white" : ""}`} />
                      <p className="font-medium text-sm text-left text-[#D7FE51]">{label}</p>
                      <p className="text-xs text-[#666666] text-left">{wallet} Wallet</p>
                      {newCardType === type && !disabled && (
                        <CheckCircle2 className="absolute top-2 right-2 w-5 h-5 text-[#D7FE51]" />
                      )}
                      {disabled && (
                        <Badge className="absolute top-2 right-2 text-xs bg-black text-[#D7FE51]">Created</Badge>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="ghost" onClick={() => setCreateDialogOpen(false)} className="rounded-xl text-[#666666] hover:text-[#D7FE51] hover:bg-white/5">
                Cancel
              </Button>
              <Button 
                className="bg-[#D7FE51] hover:bg-[#D7FE51]/90 text-black rounded-xl" 
                onClick={handleCreateCard}
                disabled={createCardMutation.isPending}
              >
                {createCardMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                Create Card
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="border border-[#D7FE51]/20 bg-[#D7FE51]/5 rounded-2xl">
        <CardContent className="p-5">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D7FE51]/10 flex items-center justify-center flex-shrink-0">
              <Info className="w-5 h-5 text-[#D7FE51]" />
            </div>
            <div>
              <p className="font-semibold text-[#D7FE51]">How It Works</p>
              <p className="text-sm text-[#666666] mt-1">
                <strong>Visa</strong> cards use your SOL wallet balance. <strong>Mastercard</strong> cards use your ETH wallet balance. 
                You can create one of each (max 2 cards).
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {cards.length === 0 ? (
        <Card className="border border-white/10 bg-[#111] rounded-2xl">
          <CardContent className="py-16">
            <div className="flex flex-col items-center justify-center text-center max-w-sm mx-auto">
              <div className="w-20 h-20 rounded-2xl bg-white/10 flex items-center justify-center mb-6">
                <CreditCard className="w-10 h-10 text-[#666666]" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-white">No cards yet</h3>
              <p className="text-white/50 mb-6">
                Create your first virtual card to start making payments anywhere cards are accepted.
              </p>
              <Button 
                className="bg-[#D7FE51] hover:bg-[#D7FE51]/90 text-black rounded-xl h-11 px-6" 
                onClick={() => setCreateDialogOpen(true)}
              >
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Card
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence>
            {cards.map((card) => (
              <VirtualCardDisplay
                key={card.id}
                card={card}
                showDetails={showDetails[card.id] || false}
                onToggleDetails={() => setShowDetails({ ...showDetails, [card.id]: !showDetails[card.id] })}
                onCopy={handleCopy}
                onFreeze={() => handleFreeze(card)}
                onDelete={() => deleteCardMutation.mutate(card.id)}
                isUpdating={updatingCardId === card.id}
                walletBalance={getWalletBalance(card.walletCurrency)}
                isLoadingBalance={isLoadingBalance}
              />
            ))}
          </AnimatePresence>

          {canCreateMore && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={() => setCreateDialogOpen(true)}
              className="aspect-[1.6/1] rounded-2xl border-2 border-dashed border-[#D7FE51]/30 flex flex-col items-center justify-center cursor-pointer hover:border-[#D7FE51] hover:bg-[#D7FE51]/5 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#D7FE51]/10 flex items-center justify-center mb-3 group-hover:bg-[#D7FE51]/20 transition-colors">
                <Plus className="w-7 h-7 text-[#D7FE51]" />
              </div>
              <p className="font-medium text-[#D7FE51]">Add New Card</p>
              <p className="text-sm text-[#666666]">
                {!hasVisa ? "Visa (SOL)" : "Mastercard (ETH)"}
              </p>
            </motion.button>
          )}
        </div>
      )}
    </div>
  );
}
