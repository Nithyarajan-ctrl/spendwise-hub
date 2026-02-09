export type Transaction = {
  id: string;
  amount: number;
  type: "debit" | "credit";
  merchant: string;
  category: string;
  upiApp: string;
  date: string;
  upiRef: string;
};

export type Budget = {
  id: string;
  category: string;
  limit: number;
  spent: number;
};

export const transactions: Transaction[] = [
  { id: "1", amount: 450, type: "debit", merchant: "Swiggy", category: "Food", upiApp: "GPay", date: "2026-02-09T14:30:00", upiRef: "UPI4829301" },
  { id: "2", amount: 15000, type: "credit", merchant: "Salary - TCS", category: "Income", upiApp: "PhonePe", date: "2026-02-08T09:00:00", upiRef: "UPI4829302" },
  { id: "3", amount: 2500, type: "debit", merchant: "Amazon", category: "Shopping", upiApp: "Paytm", date: "2026-02-08T16:45:00", upiRef: "UPI4829303" },
  { id: "4", amount: 800, type: "debit", merchant: "Uber", category: "Transport", upiApp: "GPay", date: "2026-02-07T19:20:00", upiRef: "UPI4829304" },
  { id: "5", amount: 1200, type: "debit", merchant: "Reliance Fresh", category: "Groceries", upiApp: "PhonePe", date: "2026-02-07T11:10:00", upiRef: "UPI4829305" },
  { id: "6", amount: 350, type: "debit", merchant: "Zomato", category: "Food", upiApp: "GPay", date: "2026-02-06T20:30:00", upiRef: "UPI4829306" },
  { id: "7", amount: 5000, type: "debit", merchant: "Electricity Bill", category: "Bills", upiApp: "Paytm", date: "2026-02-06T10:00:00", upiRef: "UPI4829307" },
  { id: "8", amount: 199, type: "debit", merchant: "Netflix", category: "Entertainment", upiApp: "GPay", date: "2026-02-05T00:01:00", upiRef: "UPI4829308" },
  { id: "9", amount: 3000, type: "credit", merchant: "Freelance Payment", category: "Income", upiApp: "PhonePe", date: "2026-02-05T15:00:00", upiRef: "UPI4829309" },
  { id: "10", amount: 650, type: "debit", merchant: "Ola", category: "Transport", upiApp: "PhonePe", date: "2026-02-04T08:30:00", upiRef: "UPI4829310" },
  { id: "11", amount: 1800, type: "debit", merchant: "Myntra", category: "Shopping", upiApp: "GPay", date: "2026-02-04T13:45:00", upiRef: "UPI4829311" },
  { id: "12", amount: 250, type: "debit", merchant: "Chai Point", category: "Food", upiApp: "Paytm", date: "2026-02-03T17:00:00", upiRef: "UPI4829312" },
];

export const budgets: Budget[] = [
  { id: "1", category: "Food", limit: 5000, spent: 1050 },
  { id: "2", category: "Shopping", limit: 8000, spent: 4300 },
  { id: "3", category: "Transport", limit: 3000, spent: 1450 },
  { id: "4", category: "Bills", limit: 10000, spent: 5000 },
  { id: "5", category: "Entertainment", limit: 2000, spent: 199 },
  { id: "6", category: "Groceries", limit: 4000, spent: 1200 },
];

export const categorySpending = [
  { name: "Food", value: 1050, fill: "hsl(152, 69%, 53%)" },
  { name: "Shopping", value: 4300, fill: "hsl(217, 91%, 60%)" },
  { name: "Transport", value: 1450, fill: "hsl(38, 92%, 50%)" },
  { name: "Bills", value: 5000, fill: "hsl(280, 65%, 60%)" },
  { name: "Entertainment", value: 199, fill: "hsl(0, 72%, 51%)" },
  { name: "Groceries", value: 1200, fill: "hsl(190, 70%, 50%)" },
];

export const weeklySpending = [
  { day: "Mon", amount: 1200 },
  { day: "Tue", amount: 800 },
  { day: "Wed", amount: 3500 },
  { day: "Thu", amount: 650 },
  { day: "Fri", amount: 2500 },
  { day: "Sat", amount: 1800 },
  { day: "Sun", amount: 450 },
];

export const monthlyTrend = [
  { month: "Sep", income: 45000, expense: 28000 },
  { month: "Oct", income: 48000, expense: 32000 },
  { month: "Nov", income: 45000, expense: 25000 },
  { month: "Dec", income: 52000, expense: 38000 },
  { month: "Jan", income: 48000, expense: 30000 },
  { month: "Feb", income: 18000, expense: 13199 },
];

export const aiInsights = [
  {
    id: "1",
    type: "warning" as const,
    title: "Food spending is high",
    description: "You've spent ₹1,050 on food this week. That's 40% more than your weekly average of ₹750.",
    suggestion: "Try meal prepping on weekends to reduce food delivery orders.",
  },
  {
    id: "2",
    type: "info" as const,
    title: "Shopping trend detected",
    description: "Your shopping expenses have increased by 25% compared to last month.",
    suggestion: "Consider creating a wishlist and waiting 48 hours before purchasing.",
  },
  {
    id: "3",
    type: "success" as const,
    title: "Transport costs down",
    description: "Great job! Your transport spending decreased by 15% this month.",
    suggestion: "Keep using public transport when possible to maintain this trend.",
  },
  {
    id: "4",
    type: "warning" as const,
    title: "Budget alert: Shopping",
    description: "You've used 54% of your shopping budget with 21 days remaining.",
    suggestion: "At current pace, you'll exceed your ₹8,000 limit by ₹2,400.",
  },
];
