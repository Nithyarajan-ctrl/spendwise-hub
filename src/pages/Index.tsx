import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingDown, TrendingUp, Wallet, ArrowLeftRight, SendHorizontal } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { TransactionRow } from "@/components/TransactionRow";
import { transactions, weeklySpending } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip } from "recharts";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { QuickPay } from "@/components/QuickPay";

const Index = () => {
  const [showQuickPay, setShowQuickPay] = useState(false);
  const totalSpent = transactions.filter(t => t.type === "debit").reduce((s, t) => s + t.amount, 0);
  const totalIncome = transactions.filter(t => t.type === "credit").reduce((s, t) => s + t.amount, 0);
  const recentTx = transactions.slice(0, 5);

  return (
    <div className="space-y-6 max-w-6xl">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-2xl md:text-3xl font-display font-bold text-foreground">
          Good evening 👋
        </h1>
        <div className="flex items-center justify-between">
          <p className="text-muted-foreground mt-1">Here's your financial overview</p>
          <Button onClick={() => setShowQuickPay(true)} className="gap-2">
            <SendHorizontal className="h-4 w-4" />
            Quick Pay
          </Button>
        </div>
      </motion.div>

      <QuickPay open={showQuickPay} onOpenChange={setShowQuickPay} />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Balance" value={`₹${(totalIncome - totalSpent).toLocaleString()}`} subtitle="Across all UPI apps" icon={Wallet} delay={0.1} />
        <StatCard title="Income" value={`₹${totalIncome.toLocaleString()}`} subtitle="This month" icon={TrendingUp} trend={{ value: "+12%", positive: true }} delay={0.15} />
        <StatCard title="Expenses" value={`₹${totalSpent.toLocaleString()}`} subtitle="This month" icon={TrendingDown} trend={{ value: "+8%", positive: false }} delay={0.2} />
        <StatCard title="Transactions" value={transactions.length.toString()} subtitle="This month" icon={ArrowLeftRight} delay={0.25} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
        {/* Weekly chart */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="lg:col-span-2 glass-card p-5">
          <h3 className="text-sm font-medium text-muted-foreground mb-4">Weekly Spending</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={weeklySpending}>
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "hsl(215,14%,50%)", fontSize: 12 }} />
              <YAxis hide />
              <Tooltip
                contentStyle={{ background: "hsl(220,18%,12%)", border: "1px solid hsl(220,14%,18%)", borderRadius: 8, color: "hsl(210,20%,92%)" }}
                cursor={{ fill: "hsl(220,14%,14%)" }}
              />
              <Bar dataKey="amount" fill="hsl(152,69%,53%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Recent transactions */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="lg:col-span-3 glass-card p-4">
          <div className="flex items-center justify-between mb-3 px-1">
            <h3 className="text-sm font-medium text-muted-foreground">Recent Transactions</h3>
            <Link to="/transactions" className="text-xs text-primary hover:underline">View all</Link>
          </div>
          <div className="space-y-0.5">
            {recentTx.map(tx => (
              <TransactionRow key={tx.id} tx={tx} />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Index;
