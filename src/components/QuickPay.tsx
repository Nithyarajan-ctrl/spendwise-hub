import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { SendHorizontal, Smartphone } from "lucide-react";
import { toast } from "sonner";

const upiApps = [
  {
    id: "gpay",
    name: "Google Pay",
    scheme: "gpay://upi/pay",
    fallback: "https://pay.google.com",
    color: "bg-blue-500/15 text-blue-400 border-blue-500/30",
    icon: "G",
  },
  {
    id: "phonepe",
    name: "PhonePe",
    scheme: "phonepe://pay",
    fallback: "https://phon.pe",
    color: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    icon: "P",
  },
  {
    id: "paytm",
    name: "Paytm",
    scheme: "paytmmp://pay",
    fallback: "https://paytm.com",
    color: "bg-cyan-500/15 text-cyan-400 border-cyan-500/30",
    icon: "₽",
  },
  {
    id: "upi",
    name: "Any UPI App",
    scheme: "upi://pay",
    fallback: "upi://pay",
    color: "bg-primary/15 text-primary border-primary/30",
    icon: "U",
  },
];

interface QuickPayProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function QuickPay({ open, onOpenChange }: QuickPayProps) {
  const [upiId, setUpiId] = useState("");
  const [amount, setAmount] = useState("");
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [selectedApp, setSelectedApp] = useState<string | null>(null);

  const handlePay = () => {
    if (!upiId.trim()) {
      toast.error("Please enter a UPI ID");
      return;
    }
    if (!selectedApp) {
      toast.error("Please select a UPI app");
      return;
    }

    const app = upiApps.find((a) => a.id === selectedApp);
    if (!app) return;

    const params = new URLSearchParams();
    params.set("pa", upiId.trim());
    if (name.trim()) params.set("pn", name.trim());
    if (amount.trim() && Number(amount) > 0) {
      params.set("am", amount.trim());
      params.set("cu", "INR");
    }
    if (note.trim()) params.set("tn", note.trim());

    // Build the UPI deep link
    const deepLink = `upi://pay?${params.toString()}`;

    // Try to open the specific app scheme first, fall back to generic UPI
    const appLink = selectedApp === "upi" ? deepLink : `${app.scheme}?${params.toString()}`;

    // Attempt to open the UPI app
    const link = document.createElement("a");
    link.href = appLink;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();

    // Fallback: if the app didn't open, try the generic UPI intent after a short delay
    setTimeout(() => {
      document.body.removeChild(link);
    }, 100);

    toast.success(`Opening ${app.name}...`, {
      description: `Payment of ${amount ? `₹${amount}` : "any amount"} to ${upiId}`,
    });

    onOpenChange(false);
    resetForm();
  };

  const resetForm = () => {
    setUpiId("");
    setAmount("");
    setName("");
    setNote("");
    setSelectedApp(null);
  };

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) resetForm(); onOpenChange(v); }}>
      <DialogContent className="glass-card border-border sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <SendHorizontal className="h-5 w-5 text-primary" />
            Quick Pay via UPI
          </DialogTitle>
          <DialogDescription>
            Enter payment details and choose your UPI app to pay instantly.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="qp-upiid">UPI ID *</Label>
            <Input
              id="qp-upiid"
              placeholder="example@upi"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              className="bg-card border-border/50"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="qp-amount">Amount (₹)</Label>
              <Input
                id="qp-amount"
                type="number"
                min={1}
                placeholder="Optional"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="bg-card border-border/50"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="qp-name">Payee Name</Label>
              <Input
                id="qp-name"
                placeholder="Optional"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-card border-border/50"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="qp-note">Note</Label>
            <Input
              id="qp-note"
              placeholder="Payment for..."
              value={note}
              onChange={(e) => setNote(e.target.value)}
              className="bg-card border-border/50"
            />
          </div>

          <div className="space-y-2">
            <Label>Choose UPI App *</Label>
            <div className="grid grid-cols-2 gap-2">
              {upiApps.map((app) => (
                <button
                  key={app.id}
                  onClick={() => setSelectedApp(app.id)}
                  className={`flex items-center gap-2.5 p-3 rounded-lg border transition-all text-left ${
                    selectedApp === app.id
                      ? `${app.color} border-current ring-1 ring-current/30`
                      : "border-border/50 text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                  }`}
                >
                  <div className={`h-8 w-8 rounded-md flex items-center justify-center text-sm font-bold ${
                    selectedApp === app.id ? app.color : "bg-muted text-muted-foreground"
                  }`}>
                    {app.icon}
                  </div>
                  <span className="text-sm font-medium">{app.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => { onOpenChange(false); resetForm(); }}>
            Cancel
          </Button>
          <Button onClick={handlePay} className="gap-2">
            <Smartphone className="h-4 w-4" />
            Open App & Pay
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
