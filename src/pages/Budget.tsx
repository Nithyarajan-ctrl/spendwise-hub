import { useState } from "react";
import { motion } from "framer-motion";
import { budgets as initialBudgets, Budget as BudgetType } from "@/data/mockData";
import { Progress } from "@/components/ui/progress";
import { AlertTriangle, CheckCircle2, Pencil, Plus, Trash2 } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const Budget = () => {
  const [budgetList, setBudgetList] = useState<BudgetType[]>(initialBudgets);
  const [editingBudget, setEditingBudget] = useState<BudgetType | null>(null);
  const [newLimit, setNewLimit] = useState("");
  const [showCreate, setShowCreate] = useState(false);
  const [newCatName, setNewCatName] = useState("");
  const [newCatLimit, setNewCatLimit] = useState("");
  const [deletingBudget, setDeletingBudget] = useState<BudgetType | null>(null);

  const handleSave = () => {
    const parsed = Number(newLimit);
    if (!editingBudget || isNaN(parsed) || parsed <= 0) {
      toast.error("Please enter a valid amount greater than 0");
      return;
    }
    setBudgetList((prev) =>
      prev.map((b) => (b.id === editingBudget.id ? { ...b, limit: parsed } : b))
    );
    toast.success(`${editingBudget.category} budget updated to ₹${parsed.toLocaleString()}`);
    setEditingBudget(null);
  };

  const handleCreate = () => {
    const parsed = Number(newCatLimit);
    const name = newCatName.trim();
    if (!name) {
      toast.error("Please enter a category name");
      return;
    }
    if (budgetList.some((b) => b.category.toLowerCase() === name.toLowerCase())) {
      toast.error("This category already exists");
      return;
    }
    if (isNaN(parsed) || parsed <= 0) {
      toast.error("Please enter a valid limit greater than 0");
      return;
    }
    setBudgetList((prev) => [
      ...prev,
      { id: String(Date.now()), category: name, limit: parsed, spent: 0 },
    ]);
    toast.success(`${name} budget created with ₹${parsed.toLocaleString()} limit`);
    setShowCreate(false);
    setNewCatName("");
    setNewCatLimit("");
  };

  const handleDelete = () => {
    if (!deletingBudget) return;
    setBudgetList((prev) => prev.filter((b) => b.id !== deletingBudget.id));
    toast.success(`${deletingBudget.category} budget deleted`);
    setDeletingBudget(null);
  };

  const totalSpent = budgetList.reduce((s, b) => s + b.spent, 0);
  const totalLimit = budgetList.reduce((s, b) => s + b.limit, 0);

  return (
    <div className="space-y-6 max-w-4xl">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-display font-bold text-foreground">Budget Manager</h1>
          <p className="text-muted-foreground mt-1">Set limits and track your spending</p>
        </div>
        <Button onClick={() => setShowCreate(true)} size="sm" className="gap-1.5">
          <Plus className="h-4 w-4" /> New Category
        </Button>
      </motion.div>

      {/* Summary */}
      <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="glass-card p-5">
        <div className="flex justify-between items-center mb-1">
          <span className="text-sm text-muted-foreground">Overall Budget Used</span>
          <span className="text-sm font-medium text-foreground">
            ₹{totalSpent.toLocaleString()} / ₹{totalLimit.toLocaleString()}
          </span>
        </div>
        <Progress value={(totalSpent / totalLimit) * 100} className="h-3 bg-secondary" />
      </motion.div>

      {/* Category budgets */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {budgetList.map((b, i) => {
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
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setEditingBudget(b);
                      setNewLimit(String(b.limit));
                    }}
                    className="p-1 rounded-md hover:bg-secondary transition-colors text-muted-foreground hover:text-foreground"
                    aria-label={`Edit ${b.category} budget`}
                  >
                    <Pencil className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => setDeletingBudget(b)}
                    className="p-1 rounded-md hover:bg-destructive/10 transition-colors text-muted-foreground hover:text-destructive"
                    aria-label={`Delete ${b.category} budget`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                  {isOver ? (
                    <AlertTriangle className="h-4 w-4 text-warning" />
                  ) : (
                    <CheckCircle2 className="h-4 w-4 text-primary" />
                  )}
                </div>
              </div>
              <div className="flex justify-between text-xs text-muted-foreground mb-2">
                <span>₹{b.spent.toLocaleString()} spent</span>
                <span>₹{b.limit.toLocaleString()} limit</span>
              </div>
              <Progress value={Math.min(pct, 100)} className={`h-2 bg-secondary`} />
              <p className="text-xs text-muted-foreground mt-2">
                ₹{(b.limit - b.spent).toLocaleString()} remaining
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Edit Dialog */}
      <Dialog open={!!editingBudget} onOpenChange={(open) => !open && setEditingBudget(null)}>
        <DialogContent className="sm:max-w-md glass-card border-border">
          <DialogHeader>
            <DialogTitle>Edit Budget Limit</DialogTitle>
            <DialogDescription>
              Update the monthly limit for {editingBudget?.category}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="budget-limit">Monthly Limit (₹)</Label>
              <Input
                id="budget-limit"
                type="number"
                min={1}
                value={newLimit}
                onChange={(e) => setNewLimit(e.target.value)}
                placeholder="Enter amount"
                onKeyDown={(e) => e.key === "Enter" && handleSave()}
              />
            </div>
            {editingBudget && (
              <p className="text-xs text-muted-foreground">
                Currently spent: ₹{editingBudget.spent.toLocaleString()}
              </p>
            )}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditingBudget(null)}>Cancel</Button>
            <Button onClick={handleSave}>Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Create Dialog */}
      <Dialog open={showCreate} onOpenChange={(open) => { if (!open) { setShowCreate(false); setNewCatName(""); setNewCatLimit(""); } }}>
        <DialogContent className="sm:max-w-md glass-card border-border">
          <DialogHeader>
            <DialogTitle>New Budget Category</DialogTitle>
            <DialogDescription>Add a new spending category with a monthly limit</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label htmlFor="cat-name">Category Name</Label>
              <Input id="cat-name" value={newCatName} onChange={(e) => setNewCatName(e.target.value)} placeholder="e.g. Subscriptions" maxLength={30} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="cat-limit">Monthly Limit (₹)</Label>
              <Input id="cat-limit" type="number" min={1} value={newCatLimit} onChange={(e) => setNewCatLimit(e.target.value)} placeholder="Enter amount" onKeyDown={(e) => e.key === "Enter" && handleCreate()} />
            </div>

      {/* Delete Confirmation */}
      <AlertDialog open={!!deletingBudget} onOpenChange={(open) => !open && setDeletingBudget(null)}>
        <AlertDialogContent className="glass-card border-border">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Budget Category</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete the "{deletingBudget?.category}" budget? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => { setShowCreate(false); setNewCatName(""); setNewCatLimit(""); }}>Cancel</Button>
            <Button onClick={handleCreate}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Budget;
