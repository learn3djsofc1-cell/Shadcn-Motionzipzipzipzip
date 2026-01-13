import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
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
  ArrowLeftRight,
  CreditCard,
  Store,
  Filter,
  Calendar,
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

export default function TransactionsPage() {
  const [transactions] = useState<Transaction[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.merchant.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || tx.status === statusFilter;
    const matchesType = typeFilter === "all" || tx.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const getTypeIcon = (type: string) => {
    const iconClass = "w-5 h-5";
    switch (type) {
      case "payment":
        return <ArrowUpRight className={`${iconClass} text-[#D7FE51]`} />;
      case "topup":
        return <ArrowDownLeft className={`${iconClass} text-emerald-500`} />;
      case "refund":
        return <ArrowDownLeft className={`${iconClass} text-blue-500`} />;
      default:
        return <ArrowLeftRight className={iconClass} />;
    }
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      completed: "bg-[#D7FE51]/20 text-[#D7FE51]",
      pending: "bg-[#D7FE51]/20 text-[#D7FE51]",
      failed: "bg-[#D7FE51]/20 text-[#D7FE51]",
    };
    return (
      <Badge className={styles[status as keyof typeof styles] || "bg-white/10 text-gray-700"}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#D7FE51]">Transactions</h1>
          <p className="text-[#666666]">View and manage your transaction history</p>
        </div>
        <Button 
          variant="outline" 
          disabled={transactions.length === 0} 
          className="rounded-xl border-[#D7FE51] text-[#D7FE51] hover:bg-[#D7FE51]/10"
        >
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>

      <Card className="border-0 shadow-sm bg-[#111] rounded-2xl">
        <CardContent className="p-6">
          <div className="flex flex-col lg:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#666666]" />
              <Input
                placeholder="Search transactions..."
                className="pl-12 h-12 rounded-xl bg-black border border-white/20 text-[#D7FE51] placeholder:text-[#666666] focus:ring-2 focus:ring-[#D7FE51]/20"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex gap-3">
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[140px] h-12 rounded-xl bg-black border border-white/20 text-[#D7FE51]">
                  <Filter className="w-4 h-4 mr-2 text-[#666666]" />
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="payment">Payments</SelectItem>
                  <SelectItem value="topup">Top Ups</SelectItem>
                  <SelectItem value="refund">Refunds</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[140px] h-12 rounded-xl bg-black border border-white/20 text-[#D7FE51]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="failed">Failed</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {transactions.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="w-24 h-24 rounded-3xl bg-white/10 flex items-center justify-center mb-6">
                <ArrowLeftRight className="w-12 h-12 text-[#666666]" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-[#D7FE51]">No transactions yet</h3>
              <p className="text-[#666666] max-w-sm">
                Once you start using your virtual cards, your transaction history will appear here.
              </p>
            </motion.div>
          ) : (
            <div className="space-y-3">
              {filteredTransactions.map((tx, index) => (
                <motion.div
                  key={tx.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => setSelectedTransaction(tx)}
                  className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      tx.type === "payment" ? "bg-indigo-100" :
                      tx.type === "topup" ? "bg-[#D7FE51]/20" : "bg-[#D7FE51]/20"
                    }`}>
                      {getTypeIcon(tx.type)}
                    </div>
                    <div>
                      <p className="font-semibold text-[#D7FE51]">{tx.merchant}</p>
                      <div className="flex items-center gap-2 text-sm text-[#666666]">
                        <CreditCard className="w-3 h-3" />
                        <span>•••• {tx.cardLast4}</span>
                        <span>•</span>
                        <span>{tx.date}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right flex items-center gap-4">
                    {getStatusBadge(tx.status)}
                    <p className={`font-semibold text-lg ${
                      tx.type === "payment" ? "text-[#D7FE51]" : "text-[#D7FE51]"
                    }`}>
                      {tx.type === "payment" ? "-" : "+"}${Math.abs(tx.amount).toFixed(2)}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Dialog open={!!selectedTransaction} onOpenChange={() => setSelectedTransaction(null)}>
        <DialogContent className="sm:max-w-md rounded-2xl">
          <DialogHeader>
            <DialogTitle>Transaction Details</DialogTitle>
          </DialogHeader>
          {selectedTransaction && (
            <div className="space-y-6 py-4">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                  selectedTransaction.type === "payment" ? "bg-indigo-100" :
                  selectedTransaction.type === "topup" ? "bg-[#D7FE51]/20" : "bg-[#D7FE51]/20"
                }`}>
                  {getTypeIcon(selectedTransaction.type)}
                </div>
                <div>
                  <p className="font-semibold text-lg text-[#D7FE51]">{selectedTransaction.merchant}</p>
                  <p className="text-sm text-[#666666]">{selectedTransaction.category}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-sm text-[#666666] mb-1">Amount</p>
                  <p className={`font-semibold text-xl ${
                    selectedTransaction.type === "payment" ? "text-[#D7FE51]" : "text-[#D7FE51]"
                  }`}>
                    {selectedTransaction.type === "payment" ? "-" : "+"}
                    ${Math.abs(selectedTransaction.amount).toFixed(2)}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-sm text-[#666666] mb-1">Status</p>
                  <div className="mt-1">{getStatusBadge(selectedTransaction.status)}</div>
                </div>
                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-sm text-[#666666] mb-1">Date</p>
                  <p className="font-medium text-[#D7FE51]">{selectedTransaction.date}</p>
                </div>
                <div className="p-4 rounded-xl bg-white/5">
                  <p className="text-sm text-[#666666] mb-1">Card</p>
                  <p className="font-medium text-[#D7FE51]">•••• {selectedTransaction.cardLast4}</p>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/5">
                <p className="text-sm text-[#666666] mb-1">Transaction ID</p>
                <p className="font-mono text-sm text-[#D7FE51]">{selectedTransaction.id}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
