import { motion } from "framer-motion";
import { Brain, AlertTriangle, Info, CheckCircle2, Wifi, WifiOff } from "lucide-react";
import { aiInsights } from "@/data/mockData";
import { useState } from "react";

const iconMap = {
  warning: AlertTriangle,
  info: Info,
  success: CheckCircle2,
};

const colorMap = {
  warning: "text-warning bg-warning/10 border-warning/20",
  info: "text-info bg-info/10 border-info/20",
  success: "text-primary bg-primary/10 border-primary/20",
};

const AIInsights = () => {
  const [connected] = useState(false); // Local AI connection status

  return (
    <div className="space-y-6 max-w-4xl">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <h1 className="text-2xl font-display font-bold text-foreground">AI Insights</h1>
        <p className="text-muted-foreground mt-1">Smart analysis powered by local AI for your privacy</p>
      </motion.div>

      {/* Connection status */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className={`glass-card p-4 flex items-center gap-3 border ${connected ? "border-primary/30" : "border-warning/30"}`}
      >
        <div className={`h-10 w-10 rounded-lg flex items-center justify-center ${connected ? "bg-primary/10" : "bg-warning/10"}`}>
          {connected ? <Wifi className="h-5 w-5 text-primary" /> : <WifiOff className="h-5 w-5 text-warning" />}
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-foreground">
            {connected ? "Local AI Connected" : "Local AI Offline"}
          </p>
          <p className="text-xs text-muted-foreground">
            {connected
              ? "Ollama is running on localhost:11434"
              : "Start Ollama on your machine to enable live analysis. Showing cached insights."}
          </p>
        </div>
        <div className={`h-2.5 w-2.5 rounded-full ${connected ? "bg-primary animate-pulse" : "bg-warning"}`} />
      </motion.div>

      {/* Insights */}
      <div className="space-y-3">
        {aiInsights.map((insight, i) => {
          const Icon = iconMap[insight.type];
          const colors = colorMap[insight.type];

          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 + i * 0.07 }}
              className={`glass-card p-5 border ${colors.split(" ").slice(2).join(" ")}`}
            >
              <div className="flex items-start gap-3">
                <div className={`h-9 w-9 rounded-lg flex items-center justify-center shrink-0 ${colors.split(" ").slice(1, 2).join(" ")}`}>
                  <Icon className={`h-4 w-4 ${colors.split(" ")[0]}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-sm font-semibold text-foreground">{insight.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1">{insight.description}</p>
                  <div className="mt-3 p-3 rounded-lg bg-secondary/50">
                    <div className="flex items-center gap-1.5 mb-1">
                      <Brain className="h-3.5 w-3.5 text-primary" />
                      <span className="text-xs font-medium text-primary">AI Suggestion</span>
                    </div>
                    <p className="text-xs text-muted-foreground">{insight.suggestion}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default AIInsights;
