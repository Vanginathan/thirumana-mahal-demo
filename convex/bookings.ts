import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

// ============================================
// BOOKINGS - Mutations
// ============================================

export const createBooking = mutation({
    args: {
        date: v.string(),
        clientName: v.string(),
        clientPhone: v.string(),
        clientEmail: v.optional(v.string()),
        eventType: v.string(),
        guestCount: v.number(),
        package: v.string(),
        totalAmount: v.number(),
        advancePaid: v.number(),
        specialRequests: v.optional(v.string()),
    },
    handler: async (ctx, args) => {
        // Check if date is already booked
        const existing = await ctx.db
            .query("bookings")
            .withIndex("by_date", (q) => q.eq("date", args.date))
            .filter((q) =>
                q.or(
                    q.eq(q.field("status"), "confirmed"),
                    q.eq(q.field("status"), "pending")
                )
            )
            .first();

        if (existing) {
            throw new Error("This date is already booked");
        }

        const now = Date.now();
        const bookingId = await ctx.db.insert("bookings", {
            ...args,
            balanceAmount: args.totalAmount - args.advancePaid,
            status: "pending",
            createdAt: now,
            updatedAt: now,
        });

        return bookingId;
    },
});

export const updateBookingStatus = mutation({
    args: {
        bookingId: v.id("bookings"),
        status: v.string(),
    },
    handler: async (ctx, args) => {
        await ctx.db.patch(args.bookingId, {
            status: args.status,
            updatedAt: Date.now(),
        });
        return { success: true };
    },
});

export const updateBookingPayment = mutation({
    args: {
        bookingId: v.id("bookings"),
        advancePaid: v.number(),
    },
    handler: async (ctx, args) => {
        const booking = await ctx.db.get(args.bookingId);
        if (!booking) throw new Error("Booking not found");

        const balanceAmount = booking.totalAmount - args.advancePaid;

        await ctx.db.patch(args.bookingId, {
            advancePaid: args.advancePaid,
            balanceAmount,
            updatedAt: Date.now(),
        });

        return { success: true, balanceAmount };
    },
});

export const deleteBooking = mutation({
    args: { bookingId: v.id("bookings") },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.bookingId);
        return { success: true };
    },
});

// ============================================
// BOOKINGS - Queries
// ============================================

export const getBookingsByDateRange = query({
    args: {
        startDate: v.string(), // YYYY-MM-DD
        endDate: v.string(),
    },
    handler: async (ctx, args) => {
        const bookings = await ctx.db
            .query("bookings")
            .filter((q) =>
                q.and(
                    q.gte(q.field("date"), args.startDate),
                    q.lte(q.field("date"), args.endDate)
                )
            )
            .collect();

        return bookings;
    },
});

export const getBookedDates = query({
    args: {
        startDate: v.string(),
        endDate: v.string(),
    },
    handler: async (ctx, args) => {
        // Get confirmed/pending bookings
        const bookings = await ctx.db
            .query("bookings")
            .filter((q) =>
                q.and(
                    q.gte(q.field("date"), args.startDate),
                    q.lte(q.field("date"), args.endDate),
                    q.or(
                        q.eq(q.field("status"), "confirmed"),
                        q.eq(q.field("status"), "pending")
                    )
                )
            )
            .collect();

        // Get blocked dates
        const blocked = await ctx.db
            .query("blockedDates")
            .filter((q) =>
                q.and(
                    q.gte(q.field("date"), args.startDate),
                    q.lte(q.field("date"), args.endDate)
                )
            )
            .collect();

        return {
            bookedDates: bookings.map((b) => b.date),
            blockedDates: blocked.map((b) => ({ date: b.date, reason: b.reason })),
        };
    },
});

export const getAllBookings = query({
    handler: async (ctx) => {
        return await ctx.db
            .query("bookings")
            .order("desc")
            .take(100);
    },
});

export const getBookingById = query({
    args: { bookingId: v.id("bookings") },
    handler: async (ctx, args) => {
        return await ctx.db.get(args.bookingId);
    },
});

// ============================================
// INQUIRIES - Mutations
// ============================================

export const createInquiry = mutation({
    args: {
        name: v.string(),
        phone: v.string(),
        email: v.optional(v.string()),
        weddingDate: v.optional(v.string()),
        guests: v.optional(v.string()),
        message: v.optional(v.string()),
    },
    handler: async (ctx, args) => {
        const inquiryId = await ctx.db.insert("inquiries", {
            ...args,
            status: "new",
            createdAt: Date.now(),
        });

        return inquiryId;
    },
});

export const updateInquiryStatus = mutation({
    args: {
        inquiryId: v.id("inquiries"),
        status: v.string(),
    },
    handler: async (ctx, args) => {
        await ctx.db.patch(args.inquiryId, {
            status: args.status,
        });
        return { success: true };
    },
});

// ============================================
// INQUIRIES - Queries
// ============================================

export const getAllInquiries = query({
    handler: async (ctx) => {
        return await ctx.db
            .query("inquiries")
            .order("desc")
            .take(100);
    },
});

export const getInquiriesByStatus = query({
    args: { status: v.string() },
    handler: async (ctx, args) => {
        return await ctx.db
            .query("inquiries")
            .withIndex("by_status", (q) => q.eq("status", args.status))
            .order("desc")
            .collect();
    },
});

// ============================================
// BLOCKED DATES - Mutations
// ============================================

export const addBlockedDate = mutation({
    args: {
        date: v.string(),
        reason: v.string(),
        description: v.optional(v.string()),
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("blockedDates", {
            ...args,
            createdAt: Date.now(),
        });
    },
});

export const removeBlockedDate = mutation({
    args: { blockedDateId: v.id("blockedDates") },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.blockedDateId);
        return { success: true };
    },
});

// ============================================
// GALLERY - Mutations & Queries
// ============================================

export const addGalleryImage = mutation({
    args: {
        imageUrl: v.string(),
        category: v.string(),
        caption: v.optional(v.string()),
        order: v.number(),
    },
    handler: async (ctx, args) => {
        return await ctx.db.insert("gallery", {
            ...args,
            isVisible: true,
            createdAt: Date.now(),
        });
    },
});

export const getGalleryImages = query({
    args: { category: v.optional(v.string()) },
    handler: async (ctx, args) => {
        let query = ctx.db.query("gallery").filter((q) => q.eq(q.field("isVisible"), true));

        if (args.category) {
            query = query.filter((q) => q.eq(q.field("category"), args.category));
        }

        return await query.order("asc").collect();
    },
});

export const deleteGalleryImage = mutation({
    args: { imageId: v.id("gallery") },
    handler: async (ctx, args) => {
        await ctx.db.delete(args.imageId);
        return { success: true };
    },
});