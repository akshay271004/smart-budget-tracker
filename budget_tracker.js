/**
 * Smart Budget Tracker - Personal finance tracker with insights
 */

class BudgetTracker {
  constructor(currency = "USD") {
    this.currency = currency;
    this.transactions = [];
    this.categories = ["Food", "Transport", "Entertainment", "Utilities", "Health", "Other"];
  }

  addTransaction(description, amount, category = "Other", type = "expense") {
    if (!this.categories.includes(category)) category = "Other";
    this.transactions.push({
      id: this.transactions.length + 1,
      description,
      amount: Math.abs(amount),
      category,
      type,
      date: new Date().toISOString().split("T")[0],
    });
    console.log(`[+] ${type === "income" ? "Income" : "Expense"}: ${description} — ${this.currency} ${amount}`);
  }

  getBalance() {
    const income = this.transactions.filter(t => t.type === "income").reduce((s, t) => s + t.amount, 0);
    const expenses = this.transactions.filter(t => t.type === "expense").reduce((s, t) => s + t.amount, 0);
    return { income, expenses, balance: income - expenses };
  }

  getInsights() {
    const { income, expenses, balance } = this.getBalance();
    const byCategory = {};
    this.transactions.filter(t => t.type === "expense").forEach(t => {
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
    });
    const topCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0];
    return { income, expenses, balance, topSpendingCategory: topCategory?.[0] || "N/A", byCategory };
  }

  printSummary() {
    const insights = this.getInsights();
    console.log(`\n💰 Budget Summary (${this.currency})`);
    console.log(`${"=".repeat(35)}`);
    console.log(`  Income   : ${insights.income.toFixed(2)}`);
    console.log(`  Expenses : ${insights.expenses.toFixed(2)}`);
    console.log(`  Balance  : ${insights.balance.toFixed(2)} ${insights.balance >= 0 ? "✅" : "⚠️"}`);
    console.log(`\n📊 Spending by Category:`);
    Object.entries(insights.byCategory).forEach(([cat, amt]) => {
      console.log(`  ${cat.padEnd(15)} ${this.currency} ${amt.toFixed(2)}`);
    });
    console.log(`\n🔥 Top Spending: ${insights.topSpendingCategory}\n`);
  }
}

const tracker = new BudgetTracker("USD");
tracker.addTransaction("Monthly Salary", 5000, "Other", "income");
tracker.addTransaction("Grocery Shopping", 120, "Food");
tracker.addTransaction("Netflix Subscription", 15, "Entertainment");
tracker.addTransaction("Electric Bill", 80, "Utilities");
tracker.addTransaction("Gym Membership", 45, "Health");
tracker.addTransaction("Uber Ride", 25, "Transport");
tracker.printSummary();
