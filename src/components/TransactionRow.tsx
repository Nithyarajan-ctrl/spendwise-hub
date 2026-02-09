import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import type { Transaction } from "@/data/mockData";

const upiColors: Record<string, string> = {
  GPay: "bg-info/15 text-info",
  PhonePe: "bg-chart-4/15 text-chart-4",
  Paytm: "bg-warning/15 text-warning",
};

export function TransactionRow({ tx }: { tx: Transaction }) {
  const isDebit = tx.type === "debit";

  return (
    <div className="flex items-center justify-between py-3 px-4 hover:bg-secondary/50 rounded-lg transition-colors group">
      <div className="flex items-center gap-3">
        <div className={`h-9 w-9 rounded-lg flex items-center justify-center ${isDebit ? "bg-destructive/10" : "bg-primary/10"}`}>
          {isDebit ? (
            <ArrowUpRight className="h-4 w-4 text-destructive" />
          ) : (
            <ArrowDownLeft className="h-4 w-4 text-primary" />
          )}
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">{tx.merchant}</p>
          <div className="flex items-center gap-2 mt-0.5">
            <span className={`text-[10px] font-medium px-1.5 py-0.5 rounded ${upiColors[tx.upiApp] || "bg-muted text-muted-foreground"}`}>
              {tx.upiApp}
            </span>
            <span className="text-xs text-muted-foreground">{tx.category}</span>
          </div>
        </div>
      </div>
      <div className="text-right">
        <p className={`text-sm font-semibold ${isDebit ? "text-destructive" : "text-primary"}`}>
          {isDebit ? "-" : "+"}₹{tx.amount.toLocaleString()}
        </p>
        <p className="text-xs text-muted-foreground mt-0.5">
          {new Date(tx.date).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}
        </p>
      </div>
    </div>
  );
}
