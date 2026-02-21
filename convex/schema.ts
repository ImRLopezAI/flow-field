import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
	customers: defineTable({
		name: v.string(),
	})
		// FlowFilters — runtime parameters, not stored
		.flowFilter("dateFilter", {
			type: v.object({ from: v.float64(), to: v.float64() }),
		})
		.flowFilter("dimensionFilter", {
			type: v.optional(v.string()),
		})

		// FlowFields — cross-table aggregations
		.flowField("orderCount", {
			returns: v.float64(),
			type: "count",
			source: "orders",
			key: "customerId"
		})
		.flowField("totalSpent", {
			returns: v.float64(),
			type: "sum",
			source: "orders",
			key: "customerId",
			field: "amount",
			filter: { status: "completed" },
		})
		.flowField("balanceLCY", {
			returns: v.float64(),
			type: "sum",
			source: "custLedgerEntries",
			key: "customerNo",
			field: "remainingAmtLCY",
			filter: {
				postingDate: { $field: "dateFilter" },
				globalDimension1: { $field: "dimensionFilter" },
				open: true,
			},
		})

		// ComputedFields — row-level expressions
		.computed("tier", {
			returns: v.string(),
			expr: {
				$cond: { $gt: ["$totalSpent", 1000] },
				$then: "VIP",
				$else: "STANDARD",
			},
		})
		.computed("displayName", {
			returns: v.string(),
			expr: { $concat: ["$name", " (", "$tier", ")"] },
		}),

	orders: defineTable({
		customerId: v.id("customers"),
		amount: v.float64(),
		status: v.union(
			v.literal("pending"),
			v.literal("completed"),
			v.literal("cancelled"),
		),
	}).index("by_customer", ["customerId"]),

	custLedgerEntries: defineTable({
		customerNo: v.string(),
		postingDate: v.float64(),
		globalDimension1: v.string(),
		remainingAmtLCY: v.float64(),
		open: v.boolean(),
	}).index("by_customer", ["customerNo", "postingDate"]),
})
