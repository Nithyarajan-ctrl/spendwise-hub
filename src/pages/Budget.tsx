import { motion } from "framer-motion";
import { budgets } from "@/data/mockData";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, CheckCircle2 } from "lucide-react";

const Budget = () => {
  return (
    <div className="space-y-6 max-w-4xl">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-2xl font-display font-bold text-foreground">Budget Manager</h1>
        <p className="text-muted-foreground mt-1">Set limits and track your spending</p>
      </motion.div>

      {/* Summary */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-5">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-muted-foreground">Overall Budget Used</span>
          <span className="text-sm font-medium text-foreground">
            ₹{budgets.reduce((s, b) => s + b.spent, 0).toLocaleString()} / ₹{budgets.reduce((s, b) => s + b.limit, 0).toLocaleString()}
          </span>
        </div>
        <Progress
          value={(budgets.reduce((s, b) => s + b.spent, 0) / budgets.reduce((s, b) => s + b.limit, 0)) * 100}
          className="h-3 bg-secondary"
        />
      </motion.div>

      {/* Category budgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {budgets.map((b, i) => {
          const pct = (b.spent / b.limit) * 100;
          const isOver = pct > 80;

          return (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + i * 0.05 }}
              className={`glass-card p-5 ${isOver ? "glow-border border-warning/30 shadow-[0_0_30px_-10px_hsl(38,92%,50%,0.2)]" : ""}`}
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-medium text-foreground">{b.category}</h3>
                {isOver ? (
                  <AlertTriangle className="h-4 w-4 text-warning" />
                ) : (
                  <CheckCircle2 className="h-4 w-4 text-primary" />
                )}
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mb-2">
                <span>₹{b.spent.toLocaleString()} spent</span>
                <span>₹{b.limit.toLocaleString()} limit</span>
              </div>
              <Progress
                value={Math.min(pct, 100)}
                className={`h-2 bg-secondary`}
              />
              <p className="text-xs text-muted-foreground mt-2">
                ₹{(b.limit - b.spent).toLocaleString()} remaining
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Budget;
