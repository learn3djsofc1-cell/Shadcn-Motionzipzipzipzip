import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Search,
  Download,
  ArrowUpRight,
  ArrowDownLeft,
  CreditCard,
  Shield,
  Eye,
  Clock,
  CheckCircle2,
  XCircle,
  Loader2,
  LayoutGrid,
  LayoutList,
  Sparkles,
  Lock,
} from "lucide-react";

interface Transaction {
  id: string;
  type: "payment" | "topup" | "refund";
  merchant: string;
  amount: number;
  currency: string;
  cardLast4: string;
  date: string;
  status: "completed" | "pending" | "failed";
  category: string;
}

type FilterType = "all" | "payment" | "topup" | "refund";
type FilterStatus = "all" | "completed" | "pending" | "failed";
type ViewMode = "list" | "timeline";

export default function TransactionsPage() {
  const [transactions] = useState<Transaction[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all");
  const [typeFilter, setTypeFilter] = useState<FilterType>("all");
  const [viewMode, setViewMode] = useState<ViewMode>("list");
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.merchant.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || tx.status === statusFilter;
    const matchesType = typeFilter === "all" || tx.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "payment":
        return <ArrowUpRight className="w-5 h-5" />;
      case "topup":
        return <ArrowDownLeft className="w-5 h-5" />;
      case "refund":
        return <ArrowDownLeft className="w-5 h-5" />;
      default:
        return <CreditCard className="w-5 h-5" />;
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle2 className="w-4 h-4" />;
      case "pending":
        return <Loader2 className="w-4 h-4 animate-spin" />;
      case "failed":
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-[#CFF6FF]/10 text-[#CFF6FF] border-[#CFF6FF]/20";
      case "pending":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20";
      case "failed":
        return "bg-red-500/10 text-red-500 border-red-500/20";
      default:
        return "bg-white/10 text-[#E9FBFF]/50 border-white/10";
    }
  };

  const typeFilters: { value: FilterType; label: string }[] = [
    { value: "all", label: "All" },
    { value: "payment", label: "Payments" },
    { value: "topup", label: "Top Ups" },
    { value: "refund", label: "Refunds" },
  ];

  const statusFilters: { value: FilterStatus; label: string }[] = [
    { value: "all", label: "All Status" },
    { value: "completed", label: "Completed" },
    { value: "pending", label: "Pending" },
    { value: "failed", label: "Failed" },
  ];

  const stats = {
    total: transactions.length,
    completed: transactions.filter(t => t.status === "completed").length,
    pending: transactions.filter(t => t.status === "pending").length,
    volume: transactions.reduce((acc, t) => acc + Math.abs(t.amount), 0),
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#CFF6FF]/10 border border-[#CFF6FF]/20 mb-3"
          >
            <Shield className="w-3.5 h-3.5 text-[#CFF6FF]" />
            <span className="text-xs text-[#CFF6FF] font-medium">Privacy-Protected Audit Log</span>
          </motion.div>
          <h1 className="text-3xl font-bold text-[#E9FBFF]">Transactions</h1>
          <p className="text-[#E9FBFF]/50 mt-1">Your complete transaction history</p>
        </div>
        <div className="flex gap-3">
          <div className="flex bg-white/5 rounded-xl p-1">
            <button
              onClick={() => setViewMode("list")}
              className={`px-3 py-2 rounded-lg transition-all ${
                viewMode === "list" ? "bg-[#CFF6FF] text-black" : "text-[#E9FBFF]/50 hover:text-[#E9FBFF]"
              }`}
            >
              <LayoutList className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode("timeline")}
              className={`px-3 py-2 rounded-lg transition-all ${
                viewMode === "timeline" ? "bg-[#CFF6FF] text-black" : "text-[#E9FBFF]/50 hover:text-[#E9FBFF]"
              }`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
          </div>
          <Button 
            variant="outline" 
            disabled={transactions.length === 0} 
            className="rounded-xl border-white/10 text-[#E9FBFF] hover:bg-[#CFF6FF]/10 hover:text-[#CFF6FF] hover:border-[#CFF6FF]/30"
          >
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4"
      >
        {[
          { label: "Total", value: stats.total, icon: CreditCard },
          { label: "Completed", value: stats.completed, icon: CheckCircle2, color: "#CFF6FF" },
          { label: "Pending", value: stats.pending, icon: Clock, color: "#EAB308" },
          { label: "Volume", value: `$${stats.volume.toFixed(0)}`, icon: Sparkles, color: "#CFF6FF" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-[#0F2A44] border border-white/10 rounded-2xl p-4"
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center bg-white/5`}>
                <stat.icon className="w-5 h-5" style={{ color: stat.color || "rgba(255,255,255,0.5)" }} />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#E9FBFF]">{stat.value}</p>
                <p className="text-xs text-[#E9FBFF]/40">{stat.label}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <Card className="border border-white/10 bg-[#0F2A44] rounded-2xl overflow-hidden">
        <CardContent className="p-0">
          <div className="p-6 border-b border-white/10">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#E9FBFF]/30" />
                <Input
                  placeholder="Search transactions..."
                  className="pl-12 h-12 rounded-xl bg-[#0B1630]/50 border-white/10 text-[#E9FBFF] placeholder:text-[#E9FBFF]/30 focus:border-[#CFF6FF]/50"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                {typeFilters.map((filter) => (
                  <motion.button
                    key={filter.value}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setTypeFilter(filter.value)}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                      typeFilter === filter.value
                        ? "bg-[#CFF6FF] text-black"
                        : "bg-white/5 text-[#E9FBFF]/60 border border-white/10 hover:border-[#CFF6FF]/30"
                    }`}
                  >
                    {filter.label}
                  </motion.button>
                ))}
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              {statusFilters.map((filter) => (
                <button
                  key={filter.value}
                  onClick={() => setStatusFilter(filter.value)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                    statusFilter === filter.value
                      ? "bg-white/10 text-[#E9FBFF]"
                      : "text-[#E9FBFF]/40 hover:text-[#E9FBFF]/70"
                  }`}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6">
            {transactions.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-[#CFF6FF]/20 to-[#CFF6FF]/5 flex items-center justify-center mb-6">
                  <CreditCard className="w-12 h-12 text-[#CFF6FF]" />
                </div>
                <h3 className="text-2xl font-bold text-[#E9FBFF] mb-3">Your Ledger Awaits</h3>
                <p className="text-[#E9FBFF]/50 max-w-md mb-8 leading-relaxed">
                  Every transaction you make is recorded here with full privacy protection. Your spending history, 
                  fully encrypted and only visible to you.
                </p>
                <div className="flex items-center gap-3 px-4 py-3 bg-[#CFF6FF]/5 border border-[#CFF6FF]/20 rounded-xl">
                  <Lock className="w-5 h-5 text-[#CFF6FF]" />
                  <span className="text-sm text-[#CFF6FF]">Zero-knowledge transaction audit trail</span>
                </div>
              </motion.div>
            ) : viewMode === "list" ? (
              <div className="space-y-3">
                <AnimatePresence>
                  {filteredTransactions.map((tx, index) => (
                    <motion.div
                      key={tx.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ delay: index * 0.05 }}
                      onClick={() => setSelectedTransaction(tx)}
                      className="flex items-center justify-between p-4 rounded-2xl bg-white/5 hover:bg-white/[0.08] cursor-pointer transition-all border border-transparent hover:border-white/10"
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          tx.type === "payment" ? "bg-[#CFF6FF]/10 text-[#CFF6FF]" :
                          tx.type === "topup" ? "bg-emerald-500/10 text-emerald-500" : 
                          "bg-blue-500/10 text-blue-500"
                        }`}>
                          {getTypeIcon(tx.type)}
                        </div>
                        <div>
                          <p className="font-semibold text-[#E9FBFF]">{tx.merchant}</p>
                          <div className="flex items-center gap-2 text-sm text-[#E9FBFF]/40">
                            <CreditCard className="w-3 h-3" />
                            <span>•••• {tx.cardLast4}</span>
                            <span>•</span>
                            <span>{tx.date}</span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right flex items-center gap-4">
                        <Badge className={`${getStatusColor(tx.status)} border`}>
                          {getStatusIcon(tx.status)}
                          <span className="ml-1.5">{tx.status}</span>
                        </Badge>
                        <p className={`font-bold text-lg ${
                          tx.type === "payment" ? "text-[#E9FBFF]" : "text-[#CFF6FF]"
                        }`}>
                          {tx.type === "payment" ? "-" : "+"}${Math.abs(tx.amount).toFixed(2)}
                        </p>
                        <Eye className="w-4 h-4 text-[#E9FBFF]/30" />
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            ) : (
              <div className="relative pl-8">
                <div className="absolute left-3 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#CFF6FF] via-[#CFF6FF]/50 to-transparent" />
                <AnimatePresence>
                  {filteredTransactions.map((tx, index) => (
                    <motion.div
                      key={tx.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 20 }}
                      transition={{ delay: index * 0.1 }}
                      className="relative mb-6 last:mb-0"
                    >
                      <div className="absolute -left-5 top-4 w-4 h-4 rounded-full bg-[#CFF6FF] border-4 border-[#111]" />
                      <div 
                        onClick={() => setSelectedTransaction(tx)}
                        className="bg-white/5 rounded-2xl p-5 cursor-pointer hover:bg-white/[0.08] transition-all border border-transparent hover:border-white/10"
                      >
                        <div className="flex items-start justify-between mb-3">
                          <div>
                            <p className="text-[#E9FBFF]/40 text-sm">{tx.date}</p>
                            <p className="font-semibold text-[#E9FBFF] text-lg">{tx.merchant}</p>
                          </div>
                          <Badge className={`${getStatusColor(tx.status)} border`}>
                            {getStatusIcon(tx.status)}
                            <span className="ml-1.5">{tx.status}</span>
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-[#E9FBFF]/40 text-sm">
                            <CreditCard className="w-3 h-3" />
                            <span>•••• {tx.cardLast4}</span>
                          </div>
                          <p className={`font-bold text-xl ${
                            tx.type === "payment" ? "text-[#E9FBFF]" : "text-[#CFF6FF]"
                          }`}>
                            {tx.type === "payment" ? "-" : "+"}${Math.abs(tx.amount).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!selectedTransaction} onOpenChange={() => setSelectedTransaction(null)}>
        <DialogContent className="sm:max-w-md bg-[#0F2A44] border-white/10 rounded-2xl">
          <DialogHeader>
            <DialogTitle className="text-[#E9FBFF]">Transaction Details</DialogTitle>
          </DialogHeader>
          {selectedTransaction && (
            <div className="space-y-6 py-4">
              <div className="flex items-center gap-4">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${
                  selectedTransaction.type === "payment" ? "bg-[#CFF6FF]/10 text-[#CFF6FF]" :
                  selectedTransaction.type === "topup" ? "bg-emerald-500/10 text-emerald-500" : 
                  "bg-blue-500/10 text-blue-500"
                }`}>
                  {getTypeIcon(selectedTransaction.type)}
                </div>
                <div>
                  <p className="font-bold text-xl text-[#E9FBFF]">{selectedTransaction.merchant}</p>
                  <p className="text-sm text-[#E9FBFF]/50">{selectedTransaction.category}</p>
                </div>
              </div>

              <div className="text-center py-4 border-y border-white/10">
                <p className={`text-4xl font-bold ${
                  selectedTransaction.type === "payment" ? "text-[#E9FBFF]" : "text-[#CFF6FF]"
                }`}>
                  {selectedTransaction.type === "payment" ? "-" : "+"}
                  ${Math.abs(selectedTransaction.amount).toFixed(2)}
                </p>
                <p className="text-[#E9FBFF]/40 text-sm mt-1">{selectedTransaction.currency}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-[#E9FBFF]/40 text-sm mb-1">Status</p>
                  <Badge className={`${getStatusColor(selectedTransaction.status)} border`}>
                    {getStatusIcon(selectedTransaction.status)}
                    <span className="ml-1.5 capitalize">{selectedTransaction.status}</span>
                  </Badge>
                </div>
                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-[#E9FBFF]/40 text-sm mb-1">Date</p>
                  <p className="font-medium text-[#E9FBFF]">{selectedTransaction.date}</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-[#E9FBFF]/40 text-sm mb-1">Card</p>
                  <p className="font-medium text-[#E9FBFF]">•••• {selectedTransaction.cardLast4}</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-[#E9FBFF]/40 text-sm mb-1">Type</p>
                  <p className="font-medium text-[#E9FBFF] capitalize">{selectedTransaction.type}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5">
                <p className="text-[#E9FBFF]/40 text-sm mb-1">Transaction ID</p>
                <p className="font-mono text-sm text-[#CFF6FF]">{selectedTransaction.id}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
