import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plus,
  CreditCard,
  Eye,
  EyeOff,
  Copy,
  Snowflake,
  Trash2,
  MoreVertical,
  Wallet,
  Loader2,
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
  const cardGradient = card.status === "frozen" 
    ? "bg-gradient-to-br from-gray-400 to-gray-600"
    : isMastercard 
      ? "bg-gradient-to-br from-[#6B21A8] to-[#4C1D95]"
      : "bg-gradient-to-br from-[#8F37FF] to-[#6B21A8]";
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="relative"
    >
      <div className={`relative w-full aspect-[1.586/1] rounded-xl p-6 text-white overflow-hidden ${cardGradient}`}>
        <div className="absolute top-4 right-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white/70 hover:text-white hover:bg-white/10" data-testid={`button-card-menu-${card.id}`} disabled={isUpdating}>
                {isUpdating ? <Loader2 className="w-5 h-5 animate-spin" /> : <MoreVertical className="w-5 h-5" />}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={onToggleDetails} data-testid={`menu-toggle-details-${card.id}`}>
                {showDetails ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
                {showDetails ? "Hide Details" : "Show Details"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onFreeze} data-testid={`menu-freeze-${card.id}`}>
                <Snowflake className="w-4 h-4 mr-2" />
                {card.status === "frozen" ? "Unfreeze Card" : "Freeze Card"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={onDelete} className="text-red-600" data-testid={`menu-delete-${card.id}`}>
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Card
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {card.status === "frozen" && (
          <div className="absolute top-4 left-4">
            <Badge className="bg-white/20 text-white">
              <Snowflake className="w-3 h-3 mr-1" />
              Frozen
            </Badge>
          </div>
        )}

        <div className="absolute bottom-6 left-6 right-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Wallet className="w-6 h-6 text-white/50" />
              <span className="text-xs text-white/60 font-medium">
                {card.walletCurrency} Wallet
              </span>
            </div>
            {isMastercard ? (
              <SiMastercard className="w-12 h-12 text-white/80" />
            ) : (
              <SiVisa className="w-12 h-12 text-white/80" />
            )}
          </div>

          <div className="space-y-3">
            <div>
              <p className="text-xs text-white/50 mb-1">Card Number</p>
              <div className="flex items-center gap-2">
                <p className="font-mono text-lg tracking-wider" data-testid={`text-card-number-${card.id}`}>
                  {showDetails ? card.fullNumber.replace(/(.{4})/g, "$1 ").trim() : `•••• •••• •••• ${card.last4}`}
                </p>
                {showDetails && (
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className="h-6 w-6 text-white/50 hover:text-white"
                    onClick={() => onCopy(card.fullNumber, "Card number")}
                    data-testid={`button-copy-number-${card.id}`}
                  >
                    <Copy className="w-3 h-3" />
                  </Button>
                )}
              </div>
            </div>

            <div className="flex gap-6">
              <div>
                <p className="text-xs text-white/50 mb-1">Expiry</p>
                <p className="font-mono" data-testid={`text-card-expiry-${card.id}`}>{card.expiry}</p>
              </div>
              <div>
                <p className="text-xs text-white/50 mb-1">CVV</p>
                <div className="flex items-center gap-2">
                  <p className="font-mono" data-testid={`text-card-cvv-${card.id}`}>
                    {showDetails ? card.cvv : "•••"}
                  </p>
                  {showDetails && (
                    <Button 
                      variant="ghost" 
                      size="icon" 
                      className="h-6 w-6 text-white/50 hover:text-white"
                      onClick={() => onCopy(card.cvv, "CVV")}
                      data-testid={`button-copy-cvv-${card.id}`}
                    >
                      <Copy className="w-3 h-3" />
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          <p className="font-medium text-gray-900" data-testid={`text-card-name-${card.id}`}>
            {card.name}
            <span className="text-xs text-gray-500 ml-2">
              ({isMastercard ? "Mastercard" : "Visa"})
            </span>
          </p>
          <p className="text-sm text-gray-500" data-testid={`text-card-balance-${card.id}`}>
            {isLoadingBalance ? (
              <span className="inline-flex items-center gap-1">
                <Loader2 className="w-3 h-3 animate-spin" />
                Loading balance...
              </span>
            ) : (
              <>
                <span className="font-semibold text-gray-900">${(walletBalance ?? 0).toFixed(2)}</span>
                <span className="ml-1">from {card.walletCurrency} wallet</span>
              </>
            )}
          </p>
        </div>
        <Button 
          variant="ghost" 
          size="sm"
          onClick={onToggleDetails}
          className="text-[#8F37FF] hover:text-[#8F37FF] hover:bg-[#8F37FF]/10"
          data-testid={`button-toggle-card-${card.id}`}
        >
          {showDetails ? <EyeOff className="w-4 h-4 mr-2" /> : <Eye className="w-4 h-4 mr-2" />}
          {showDetails ? "Hide" : "Show"}
        </Button>
      </div>
    </motion.div>
  );
}

export default function CardsPage() {
  const [showDetails, setShowDetails] = useState<Record<string, boolean>>({});
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
  const [newCardName, setNewCardName] = useState("");
  const [newCardType, setNewCardType] = useState<"visa" | "mastercard">("visa");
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
      toast({ 
        title: variables.status === "frozen" ? "Card frozen" : "Card unfrozen" 
      });
    },
    onError: () => {
      toast({ title: "Failed to update card", variant: "destructive" });
    },
  });

  const deleteCardMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await fetch(`/api/cards/${id}`, {
        method: "DELETE",
        credentials: "include",
      });
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to delete card");
      }
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cards"] });
      toast({ title: "Card deleted" });
    },
    onError: (error: Error) => {
      toast({ title: error.message, variant: "destructive" });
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
    toast({ title: `${label} copied to clipboard` });
  };

  const handleFreeze = (card: VirtualCard) => {
    const newStatus = card.status === "frozen" ? "active" : "frozen";
    updateStatusMutation.mutate({ id: card.id, status: newStatus });
  };

  const handleDelete = (cardId: string) => {
    deleteCardMutation.mutate(cardId);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#8F37FF]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900" data-testid="text-cards-title">Virtual Cards</h2>
          <p className="text-gray-500">Manage your virtual cards</p>
        </div>
        <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#8F37FF] hover:bg-[#7C2FE0]" data-testid="button-create-card" disabled={!canCreateMore}>
              <Plus className="w-4 h-4 mr-2" />
              {canCreateMore ? "Create Card" : "Max Cards Reached"}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Virtual Card</DialogTitle>
              <DialogDescription>
                Choose a card type linked to your crypto wallet. Each card type can only be created once.
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="cardName">Card Name</Label>
                <Input
                  id="cardName"
                  placeholder="e.g., Shopping, Subscriptions"
                  value={newCardName}
                  onChange={(e) => setNewCardName(e.target.value)}
                  className="focus:border-[#8F37FF] focus:ring-[#8F37FF]"
                  data-testid="input-card-name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cardType">Card Type</Label>
                <Select value={newCardType} onValueChange={(v) => setNewCardType(v as "visa" | "mastercard")}>
                  <SelectTrigger data-testid="select-card-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="visa" disabled={hasVisa}>
                      <div className="flex items-center gap-2">
                        <SiVisa className="w-6 h-4" />
                        <span>Visa - Linked to SOL Wallet</span>
                        {hasVisa && <span className="text-xs text-gray-500">(Already created)</span>}
                      </div>
                    </SelectItem>
                    <SelectItem value="mastercard" disabled={hasMastercard}>
                      <div className="flex items-center gap-2">
                        <SiMastercard className="w-6 h-4" />
                        <span>Mastercard - Linked to ETH Wallet</span>
                        {hasMastercard && <span className="text-xs text-gray-500">(Already created)</span>}
                      </div>
                    </SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-gray-500 mt-1">
                  Your card balance will reflect your real-time {newCardType === "visa" ? "SOL" : "ETH"} wallet balance in USD.
                </p>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setCreateDialogOpen(false)} data-testid="button-cancel-create">
                Cancel
              </Button>
              <Button 
                className="bg-[#8F37FF] hover:bg-[#7C2FE0]" 
                onClick={handleCreateCard} 
                disabled={createCardMutation.isPending || (newCardType === "visa" && hasVisa) || (newCardType === "mastercard" && hasMastercard)}
                data-testid="button-confirm-create"
              >
                {createCardMutation.isPending ? (
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                ) : null}
                Create Card
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <Card className="mb-6 border-[#8F37FF]/20 bg-[#8F37FF]/5">
        <CardContent className="py-4">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-full bg-[#8F37FF]/10 flex items-center justify-center flex-shrink-0">
              <CreditCard className="w-4 h-4 text-[#8F37FF]" />
            </div>
            <div>
              <p className="font-medium text-gray-900">How Virtual Cards Work</p>
              <p className="text-sm text-gray-600 mt-1">
                <strong>Visa</strong> cards are topped up from your <strong>SOL</strong> wallet, 
                and <strong>Mastercard</strong> cards are topped up from your <strong>ETH</strong> wallet. 
                You can create one of each type (maximum 2 cards).
              </p>
              <p className="text-xs text-gray-500 mt-2 border-t border-[#8F37FF]/20 pt-2">
                <strong>Top-up Limits:</strong> Basic: $250/card, $750/month | 
                Standard: $5,000/card, $25,000/month | 
                Enterprise: Custom
              </p>
              <p className="text-xs text-gray-500 mt-1">
                <strong>Note:</strong> Cards can only be deleted after 7 days from creation.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {cards.length === 0 ? (
        <Card className="bg-white border-gray-100">
          <CardContent className="py-16">
            <div className="flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-6">
                <CreditCard className="w-10 h-10 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900" data-testid="text-no-cards-title">No cards yet</h3>
              <p className="text-gray-500 mb-6 max-w-sm">
                Create your first virtual card linked to your crypto wallet
              </p>
              <Button className="bg-[#8F37FF] hover:bg-[#7C2FE0]" onClick={() => setCreateDialogOpen(true)} data-testid="button-create-first-card">
                <Plus className="w-4 h-4 mr-2" />
                Create Your First Card
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence>
            {cards.map((card) => (
              <VirtualCardDisplay
                key={card.id}
                card={card}
                showDetails={showDetails[card.id] || false}
                onToggleDetails={() => setShowDetails({
                  ...showDetails,
                  [card.id]: !showDetails[card.id]
                })}
                onCopy={handleCopy}
                onFreeze={() => handleFreeze(card)}
                onDelete={() => handleDelete(card.id)}
                isUpdating={updateStatusMutation.isPending || deleteCardMutation.isPending}
                walletBalance={getWalletBalance(card.walletCurrency)}
                isLoadingBalance={isLoadingBalance}
              />
            ))}
          </AnimatePresence>

          {canCreateMore && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="aspect-[1.586/1] rounded-xl border-2 border-dashed border-[#8F37FF]/30 flex items-center justify-center cursor-pointer hover:border-[#8F37FF] hover:bg-[#8F37FF]/5 transition-colors"
              onClick={() => setCreateDialogOpen(true)}
              data-testid="button-add-card-tile"
            >
              <div className="text-center">
                <Plus className="w-8 h-8 text-[#8F37FF]/60 mx-auto mb-2" />
                <p className="text-[#8F37FF]/60">
                  Add {!hasVisa ? "Visa (SOL)" : "Mastercard (ETH)"} Card
                </p>
              </div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
}
