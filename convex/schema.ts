import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
    // Wedding hall bookings
    bookings: defineTable({
        date: v.string(), // YYYY-MM-DD format
        clientName: v.string(),
        clientPhone: v.string(),
        clientEmail: v.optional(v.string()),
        eventType: v.string(), // "wedding", "reception", "engagement", "other"
        guestCount: v.number(),
        package: v.string(), // "silver", "gold", "platinum", "custom"
        totalAmount: v.number(),
        advancePaid: v.number(),
        balanceAmount: v.number(),
        status: v.string(), // "pending", "confirmed", "completed", "cancelled"
        specialRequests: v.optional(v.string()),
        createdAt: v.number(),
        updatedAt: v.number(),
    })
        .index("by_date", ["date"])
        .index("by_status", ["status"])
        .index("by_phone", ["clientPhone"]),

    // Contact form inquiries
    inquiries: defineTable({
        name: v.string(),
        phone: v.string(),
        email: v.optional(v.string()),
        weddingDate: v.optional(v.string()),
        guests: v.optional(v.string()),
        message: v.optional(v.string()),
        status: v.string(), // "new", "contacted", "converted", "closed"
        createdAt: v.number(),
    })
        .index("by_status", ["status"])
        .index("by_date", ["createdAt"]),

    // Blocked dates (holidays, maintenance, etc.)
    blockedDates: defineTable({
        date: v.string(), // YYYY-MM-DD
        reason: v.string(), // "holiday", "maintenance", "private_event"
        description: v.optional(v.string()),
        createdAt: v.number(),
    }).index("by_date", ["date"]),

    // Gallery images metadata
    gallery: defineTable({
        imageUrl: v.string(), // Cloudinary/uploaded URL
        category: v.string(), // "stage", "dining", "exterior", "decoration", "parking"
        caption: v.optional(v.string()),
        order: v.number(),
        isVisible: v.boolean(),
        createdAt: v.number(),
    })
        .index("by_category", ["category"])
        .index("by_order", ["order"]),

    // Admin users
    admins: defineTable({
        username: v.string(),
        passwordHash: v.string(),
        role: v.string(), // "owner", "manager", "staff"
        fullName: v.string(),
        phone: v.string(),
        lastLogin: v.optional(v.number()),
        createdAt: v.number(),
    }).index("by_username", ["username"]),

    // Admin sessions (simple JWT alternative)
    sessions: defineTable({
        adminId: v.id("admins"),
        token: v.string(),
        expiresAt: v.number(),
        createdAt: v.number(),
    })
        .index("by_token", ["token"])
        .index("by_admin", ["adminId"]),
});