import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence, useMotionValue, useTransform } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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
  CheckCircle2,
  Shield,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Lock,
  Zap,
} from "lucide-react";
import { SiVisa, SiMastercard } from "react-icons/si";
import { useToast } from "@/hooks/use-toast";
import { GlowLine, DataFlowLines, PulseRingBorder, AnimatedChipNFC, StepProgressConnector, PageTransitionWrapper } from "@/components/ui/svg-animations";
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

function Card3D({ 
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
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-100, 100], [10, -10]);
  const rotateY = useTransform(x, [-100, 100], [-10, 10]);

  const isMastercard = card.cardType === "mastercard";
  const isFrozen = card.status === "frozen";

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="perspective-1000"
    >
      <motion.div
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="transform-gpu transition-transform duration-200"
      >
        <div className={`relative aspect-[1.6/1] rounded-3xl p-6 overflow-hidden cursor-pointer ${
          isFrozen 
            ? "bg-gradient-to-br from-zinc-700 via-zinc-800 to-zinc-900"
            : "bg-gradient-to-br from-[#111] via-[#0a0a0a] to-black"
        } border ${isFrozen ? "border-zinc-600" : "border-[#D9FF9A]/30"} shadow-2xl`}>
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#D9FF9A]/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-[#D9FF9A]/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          </div>
          
          <div className="relative z-10 h-full flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <AnimatePresence mode="wait">
                  {isFrozen && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      exit={{ scale: 0, rotate: 180 }}
                    >
                      <Badge className="bg-black/50 text-[#D9FF9A] backdrop-blur-sm border border-[#D9FF9A]/30">
                        <Snowflake className="w-3 h-3 mr-1 animate-pulse" />
                        Frozen
                      </Badge>
                    </motion.div>
                  )}
                </AnimatePresence>
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <Wallet className="w-4 h-4" />
                  <span>{card.walletCurrency}</span>
                </div>
              </div>
              {isMastercard ? (
                <div className="flex items-center">
                  <div className="w-8 h-8 rounded-full bg-[#EB001B]" />
                  <div className="w-8 h-8 rounded-full bg-[#F79E1B] -ml-3 mix-blend-multiply" />
                </div>
              ) : (
                <SiVisa className="w-16 h-10 text-white" />
              )}
            </div>

            <AnimatedChipNFC className="my-1" />

            <div className="space-y-4">
              <div>
                <p className="text-white/40 text-xs mb-1 uppercase tracking-wider">Card Number</p>
                <div className="flex items-center gap-3">
                  <p className="font-mono text-white text-lg tracking-[0.25em]">
                    {showDetails 
                      ? card.fullNumber.replace(/(.{4})/g, "$1 ").trim() 
                      : `•••• •••• •••• ${card.last4}`
                    }
                  </p>
                  {showDetails && (
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-7 h-7 rounded-full bg-[#D9FF9A]/10 flex items-center justify-center hover:bg-[#D9FF9A]/20 transition-colors"
                      onClick={(e) => { e.stopPropagation(); onCopy(card.fullNumber, "Card number"); }}
                    >
                      <Copy className="w-3.5 h-3.5 text-[#D9FF9A]" />
                    </motion.button>
                  )}
                </div>
              </div>

              <div className="flex gap-10">
                <div>
                  <p className="text-white/40 text-xs mb-1 uppercase tracking-wider">Expiry</p>
                  <p className="font-mono text-white">{card.expiry}</p>
                </div>
                <div>
                  <p className="text-white/40 text-xs mb-1 uppercase tracking-wider">CVV</p>
                  <div className="flex items-center gap-2">
                    <p className="font-mono text-white">
                      {showDetails ? card.cvv : "•••"}
                    </p>
                    {showDetails && (
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="w-6 h-6 rounded-full bg-[#D9FF9A]/10 flex items-center justify-center"
                        onClick={(e) => { e.stopPropagation(); onCopy(card.cvv, "CVV"); }}
                      >
                        <Copy className="w-3 h-3 text-[#D9FF9A]" />
                      </motion.button>
                    )}
                  </div>
                </div>
                <div className="ml-auto text-right">
                  <p className="text-white/40 text-xs mb-1 uppercase tracking-wider">Available</p>
                  <p className="font-semibold text-[#D9FF9A]">
                    {isLoadingBalance ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      `$${(walletBalance ?? 0).toFixed(2)}`
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      <div className="mt-5 flex items-center justify-between px-1">
        <div>
          <p className="font-semibold text-white text-lg">{card.name}</p>
          <p className="text-sm text-white/50">{isMastercard ? "Mastercard" : "Visa"} • {card.walletCurrency} Wallet</p>
        </div>
        <div className="flex gap-2">
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onToggleDetails}
            className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#D9FF9A]/10 hover:border-[#D9FF9A]/30 transition-all"
          >
            {showDetails ? <EyeOff className="w-4 h-4 text-white/70" /> : <Eye className="w-4 h-4 text-white/70" />}
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onFreeze}
            disabled={isUpdating}
            className={`h-10 w-10 rounded-xl flex items-center justify-center transition-all ${
              isFrozen 
                ? "bg-[#D9FF9A] text-black" 
                : "bg-white/5 border border-white/10 hover:bg-[#D9FF9A]/10 hover:border-[#D9FF9A]/30"
            }`}
          >
            {isUpdating ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Snowflake className={`w-4 h-4 ${isFrozen ? "text-black" : "text-white/70"}`} />
            )}
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onDelete}
            disabled={isUpdating}
            className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-red-500/10 hover:border-red-500/30 transition-all"
          >
            <Trash2 className="w-4 h-4 text-white/70 hover:text-red-400" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

function CreateCardWizard({ 
  isOpen, 
  onClose, 
  hasVisa, 
  hasMastercard,
  onSubmit,
  isPending
}: {
  isOpen: boolean;
  onClose: () => void;
  hasVisa: boolean;
  hasMastercard: boolean;
  onSubmit: (data: { name: string; cardType: string }) => void;
  isPending: boolean;
}) {
  const [step, setStep] = useState(1);
  const [cardType, setCardType] = useState<"visa" | "mastercard">(hasVisa ? "mastercard" : "visa");
  const [cardName, setCardName] = useState("");
  const { toast } = useToast();

  const handleNext = () => {
    if (step === 1 && !cardType) {
      toast({ title: "Please select a card type", variant: "destructive" });
      return;
    }
    if (step === 2 && !cardName.trim()) {
      toast({ title: "Please enter a card name", variant: "destructive" });
      return;
    }
    if (step < 3) {
      setStep(step + 1);
    } else {
      onSubmit({ name: cardName, cardType });
    }
  };

  const handleClose = () => {
    setStep(1);
    setCardName("");
    onClose();
  };

  if (!isOpen) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={handleClose}
    >
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={(e) => e.stopPropagation()}
        className="relative bg-[#111] border border-white/10 rounded-3xl p-6 w-full max-w-md shadow-2xl"
      >
        <div className="flex items-center justify-between mb-6 gap-4 pr-10">
          <StepProgressConnector steps={3} currentStep={step} />
          <span className="text-white/40 text-sm whitespace-nowrap flex-shrink-0">Step {step}/3</span>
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
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Choose Card Type</h2>
                <p className="text-white/50">Select which crypto wallet to link</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { type: "visa" as const, label: "Visa", wallet: "SOL", Icon: SiVisa, disabled: hasVisa, color: "#1A1F71" },
                  { type: "mastercard" as const, label: "Mastercard", wallet: "ETH", Icon: SiMastercard, disabled: hasMastercard, color: "#EB001B" },
                ].map(({ type, label, wallet, disabled, Icon }) => (
                  <motion.button
                    key={type}
                    whileHover={disabled ? {} : { scale: 1.02 }}
                    whileTap={disabled ? {} : { scale: 0.98 }}
                    disabled={disabled}
                    onClick={() => setCardType(type)}
                    className={`relative p-5 rounded-2xl border-2 transition-all text-left ${
                      cardType === type && !disabled
                        ? "border-[#D9FF9A] bg-[#D9FF9A]/5"
                        : disabled
                        ? "border-white/5 bg-white/5 opacity-40 cursor-not-allowed"
                        : "border-white/10 bg-white/5 hover:border-white/20"
                    }`}
                  >
                    {type === "mastercard" ? (
                      <div className="flex items-center mb-3">
                        <div className="w-8 h-8 rounded-full bg-[#EB001B]" />
                        <div className="w-8 h-8 rounded-full bg-[#F79E1B] -ml-3" />
                      </div>
                    ) : (
                      <Icon className="w-12 h-8 mb-3 text-white" />
                    )}
                    <p className="font-semibold text-white">{label}</p>
                    <p className="text-sm text-white/50">{wallet} Wallet</p>
                    {cardType === type && !disabled && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-3 right-3"
                      >
                        <CheckCircle2 className="w-5 h-5 text-[#D9FF9A]" />
                      </motion.div>
                    )}
                    {disabled && (
                      <Badge className="absolute top-3 right-3 bg-white/10 text-white/50 text-xs">Already Created</Badge>
                    )}
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Name Your Card</h2>
                <p className="text-white/50">Give it a memorable name</p>
              </div>

              <div className="space-y-3">
                <Input
                  placeholder="e.g., Shopping, Travel, Subscriptions"
                  value={cardName}
                  onChange={(e) => setCardName(e.target.value)}
                  className="h-14 rounded-xl bg-black/50 border-white/10 text-white placeholder:text-white/30 text-lg"
                  autoFocus
                />
                <div className="flex flex-wrap gap-2">
                  {["Shopping", "Travel", "Subscriptions", "Personal"].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setCardName(suggestion)}
                      className="px-3 py-1.5 rounded-lg bg-white/5 text-white/60 text-sm hover:bg-[#D9FF9A]/10 hover:text-[#D9FF9A] transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">Confirm Details</h2>
                <p className="text-white/50">Review before creating</p>
              </div>

              <div className="bg-black/50 rounded-2xl p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-white/50">Card Type</span>
                  <div className="flex items-center gap-2">
                    {cardType === "mastercard" ? (
                      <div className="flex items-center">
                        <div className="w-5 h-5 rounded-full bg-[#EB001B]" />
                        <div className="w-5 h-5 rounded-full bg-[#F79E1B] -ml-2" />
                      </div>
                    ) : (
                      <SiVisa className="w-10 h-6 text-white" />
                    )}
                    <span className="text-white font-medium capitalize">{cardType}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/50">Card Name</span>
                  <span className="text-white font-medium">{cardName}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-white/50">Linked Wallet</span>
                  <span className="text-[#D9FF9A] font-medium">{cardType === "visa" ? "SOL" : "ETH"}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-4 bg-[#D9FF9A]/5 border border-[#D9FF9A]/20 rounded-xl">
                <Shield className="w-5 h-5 text-[#D9FF9A] flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="text-[#D9FF9A] font-medium">Privacy Protected</p>
                  <p className="text-white/50">Your card details are encrypted and only visible to you.</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex gap-3 mt-8">
          {step > 1 && (
            <Button
              variant="ghost"
              onClick={() => setStep(step - 1)}
              className="flex-1 h-12 rounded-xl text-white/70 hover:text-white hover:bg-white/5"
            >
              <ChevronLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
          )}
          <Button
            onClick={handleNext}
            disabled={isPending}
            className={`${step === 1 ? "w-full" : "flex-1"} h-12 rounded-xl bg-[#D9FF9A] hover:bg-[#D9FF9A]/90 text-black font-semibold`}
          >
            {isPending ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : step === 3 ? (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Create Card
              </>
            ) : (
              <>
                Continue
                <ChevronRight className="w-4 h-4 ml-2" />
              </>
            )}
          </Button>
        </div>

        <button
          onClick={handleClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors"
        >
          ×
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function CardsPage() {
  const [showDetails, setShowDetails] = useState<Record<string, boolean>>({});
  const [createDialogOpen, setCreateDialogOpen] = useState(false);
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

  const handleFreeze = useCallback((card: VirtualCard) => {
    if (freezeInProgressRef.current.has(card.id)) return;
    freezeInProgressRef.current.add(card.id);
    setUpdatingCardId(card.id);
    const newStatus = card.status === "frozen" ? "active" : "frozen";
    updateStatusMutation.mutate({ id: card.id, status: newStatus });
  }, [updateStatusMutation]);

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: `${label} copied` });
  };

  const cards = cardsData?.cards ?? [];
  const hasVisa = cards.some(c => c.cardType === "visa");
  const hasMastercard = cards.some(c => c.cardType === "mastercard");
  const canCreateMore = cards.length < 2;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#D9FF9A]" />
      </div>
    );
  }

  return (
    <PageTransitionWrapper className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#D9FF9A]/10 border border-[#D9FF9A]/20 mb-3"
          >
            <Lock className="w-3.5 h-3.5 text-[#D9FF9A]" />
            <span className="text-xs text-[#D9FF9A] font-medium">Zero-Knowledge Protected</span>
          </motion.div>
          <h1 className="text-3xl font-bold text-white">Virtual Cards</h1>
          <p className="text-white/50 mt-1">Privacy-first payment cards linked to your crypto</p>
        </div>
        {canCreateMore && (
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button 
              onClick={() => setCreateDialogOpen(true)}
              className="bg-[#D9FF9A] hover:bg-[#D9FF9A]/90 text-black rounded-xl h-12 px-6 font-semibold"
            >
              <Plus className="w-5 h-5 mr-2" />
              Create Card
            </Button>
          </motion.div>
        )}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4"
      >
        {[
          { label: "Total Cards", value: cards.length, icon: CreditCard, max: "/2" },
          { label: "Active", value: cards.filter(c => c.status === "active").length, icon: Zap, color: "#D9FF9A" },
          { label: "Frozen", value: cards.filter(c => c.status === "frozen").length, icon: Snowflake, color: "#60A5FA" },
          { label: "Visa/MC", value: `${hasVisa ? 1 : 0}/${hasMastercard ? 1 : 0}`, icon: Wallet },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-[#111] border border-white/10 rounded-2xl p-4"
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${stat.color ? `bg-[${stat.color}]/10` : "bg-white/5"}`}>
                <stat.icon className={`w-5 h-5 ${stat.color ? `text-[${stat.color}]` : "text-white/50"}`} style={stat.color ? { color: stat.color } : {}} />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{stat.value}{stat.max || ""}</p>
                <p className="text-xs text-white/40">{stat.label}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {cards.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#111] border border-white/10 rounded-3xl p-12 relative overflow-hidden"
        >
          <DataFlowLines className="opacity-30" />
          <div className="flex flex-col items-center justify-center text-center max-w-md mx-auto relative z-10">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#D9FF9A]/20 to-[#D9FF9A]/5 flex items-center justify-center mb-6 relative">
              <CreditCard className="w-12 h-12 text-[#D9FF9A]" />
              <PulseRingBorder />
            </div>
            <AnimatedChipNFC className="mb-4" />
            <h3 className="text-2xl font-bold text-white mb-3">Your Card Vault is Empty</h3>
            <p className="text-white/50 mb-8 leading-relaxed">
              Create your first privacy-protected virtual card. Spend anywhere cards are accepted while keeping your crypto secure.
            </p>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <Button 
                onClick={() => setCreateDialogOpen(true)}
                className="bg-[#D9FF9A] hover:bg-[#D9FF9A]/90 text-black rounded-xl h-12 px-8 font-semibold"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Create Your First Card
              </Button>
            </motion.div>
          </div>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence>
            {cards.map((card) => (
              <Card3D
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
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setCreateDialogOpen(true)}
              className="aspect-[1.6/1] rounded-3xl border-2 border-dashed border-[#D9FF9A]/20 flex flex-col items-center justify-center cursor-pointer hover:border-[#D9FF9A]/40 hover:bg-[#D9FF9A]/5 transition-all group"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#D9FF9A]/10 flex items-center justify-center mb-4 group-hover:bg-[#D9FF9A]/20 transition-colors">
                <Plus className="w-8 h-8 text-[#D9FF9A]" />
              </div>
              <p className="font-semibold text-white group-hover:text-[#D9FF9A] transition-colors">Add Another Card</p>
              <p className="text-sm text-white/40 mt-1">
                {!hasVisa ? "Visa (SOL)" : "Mastercard (ETH)"} available
              </p>
            </motion.button>
          )}
        </div>
      )}

      <AnimatePresence>
        <CreateCardWizard
          isOpen={createDialogOpen}
          onClose={() => setCreateDialogOpen(false)}
          hasVisa={hasVisa}
          hasMastercard={hasMastercard}
          onSubmit={(data) => createCardMutation.mutate(data)}
          isPending={createCardMutation.isPending}
        />
      </AnimatePresence>
    </PageTransitionWrapper>
  );
}
