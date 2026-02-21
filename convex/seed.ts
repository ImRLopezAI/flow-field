import { mutation } from "./_generated/server";

export const seed = mutation({
  args: {},
  handler: async (ctx) => {
    // Check if data already exists
    const existing = await ctx.db.query("customers").first();
    if (existing) {
      return "Data already seeded";
    }

    // Create customers
    const alice = await ctx.db.insert("customers", { name: "Alice Johnson" });
    const bob = await ctx.db.insert("customers", { name: "Bob Smith" });
    const _eve = await ctx.db.insert("customers", { name: "Eve Williams" });

    // Alice: 3 completed + 1 pending → orderCount=4, totalSpent=$1500, tier=VIP
    await ctx.db.insert("orders", {
      customerId: alice,
      amount: 500,
      status: "completed",
    });
    await ctx.db.insert("orders", {
      customerId: alice,
      amount: 600,
      status: "completed",
    });
    await ctx.db.insert("orders", {
      customerId: alice,
      amount: 400,
      status: "completed",
    });
    await ctx.db.insert("orders", {
      customerId: alice,
      amount: 100,
      status: "pending",
    });

    // Bob: 1 completed + 1 cancelled → orderCount=2, totalSpent=$200, tier=STANDARD
    await ctx.db.insert("orders", {
      customerId: bob,
      amount: 200,
      status: "completed",
    });
    await ctx.db.insert("orders", {
      customerId: bob,
      amount: 300,
      status: "cancelled",
    });

    // Eve: no orders → orderCount=0, totalSpent=0, tier=STANDARD

    // Some custLedgerEntries for balanceLCY demo
    await ctx.db.insert("custLedgerEntries", {
      customerNo: "ALICE-001",
      postingDate: Date.now() - 86400000,
      globalDimension1: "SALES",
      remainingAmtLCY: 1250.5,
      open: true,
    });
    await ctx.db.insert("custLedgerEntries", {
      customerNo: "ALICE-001",
      postingDate: Date.now() - 172800000,
      globalDimension1: "SALES",
      remainingAmtLCY: 750.25,
      open: true,
    });
    await ctx.db.insert("custLedgerEntries", {
      customerNo: "BOB-001",
      postingDate: Date.now() - 86400000,
      globalDimension1: "RETURNS",
      remainingAmtLCY: -320.0,
      open: true,
    });

    return "Seeded 3 customers, 6 orders, and 3 ledger entries";
  },
});
