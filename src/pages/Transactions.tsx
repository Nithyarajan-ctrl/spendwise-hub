import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { TransactionRow } from "@/components/TransactionRow";
import { transactions } from "@/data/mockData";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

const Transactions = () => {
  const [search, setSearch] = useState("");
  const [filterApp, setFilterApp] = useState("all");
  const [filterType, setFilterType] = useState("all");

  const filtered = transactions.filter(tx => {
    const matchSearch = tx.merchant.toLowerCase().includes(search.toLowerCase()) || tx.category.toLowerCase().includes(search.toLowerCase());
    const matchApp = filterApp === "all" || tx.upiApp === filterApp;
    const matchType = filterType === "all" || tx.type === filterType;
    return matchSearch && matchApp && matchType;
  });

  return (
    <div className="space-y-6 max-w-4xl">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-2xl font-display font-bold text-foreground">Transactions</h1>
        <p className="text-muted-foreground mt-1">All your UPI transactions in one place</p>
      </motion.div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search merchant or category..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="pl-9 bg-card border-border/50"
          />
        </div>
        <Select value={filterApp} onValueChange={setFilterApp}>
          <SelectTrigger className="w-[130px] bg-card border-border/50">
            <Filter className="h-3.5 w-3.5 mr-1.5 text-muted-foreground" />
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Apps</SelectItem>
            <SelectItem value="GPay">GPay</SelectItem>
            <SelectItem value="PhonePe">PhonePe</SelectItem>
            <SelectItem value="Paytm">Paytm</SelectItem>
          </SelectContent>
        </Select>
        <Select value={filterType} onValueChange={setFilterType}>
          <SelectTrigger className="w-[130px] bg-card border-border/50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Types</SelectItem>
            <SelectItem value="debit">Debit</SelectItem>
            <SelectItem value="credit">Credit</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="glass-card p-2">
        {filtered.length === 0 ? (
          <p className="text-center text-muted-foreground py-10">No transactions found</p>
        ) : (
          <div className="space-y-0.5">
            {filtered.map(tx => <TransactionRow key={tx.id} tx={tx} />)}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Transactions;
