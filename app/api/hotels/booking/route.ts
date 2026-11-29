import { NextResponse } from "next/server";
import { db } from "@/db";
import { hotelBookings, hotels } from "@/db/schema";
import { desc, eq } from "drizzle-orm";

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const {
            orderId,
            hotelId,
            hotelName,
            hotelLocation,
            roomBrief,
            guestName,
            hasBreakfast,
            paymentMethod,
            totalPrice,
        } = body;

        if (!orderId || !hotelId || !hotelName) {
            return NextResponse.json({ error: "Data pesanan tidak lengkap" }, { status: 400 });
        }

        const newBooking = await db.insert(hotelBookings).values({
            orderId,
            hotelId: Number(hotelId),
            hotelName,
            hotelLocation: hotelLocation || "",
            roomBrief: roomBrief || "",
            guestName: guestName || "Budi Santoso (Tuan)",
            hasBreakfast: hasBreakfast ? 1 : 0,
            paymentMethod: paymentMethod || "BCA",
            totalPrice: Number(totalPrice),
            status: "berhasil",
        }).returning();

        return NextResponse.json(newBooking, { status: 201 });
    } catch {
        return NextResponse.json({ error: "Gagal menyimpan pesanan" }, { status: 500 });
    }
}

export async function GET() {
    try {
        const allBookings = await db
            .select({
                id: hotelBookings.id,
                orderId: hotelBookings.orderId,
                hotelId: hotelBookings.hotelId,
                hotelName: hotelBookings.hotelName,
                hotelLocation: hotelBookings.hotelLocation,
                roomBrief: hotelBookings.roomBrief,
                guestName: hotelBookings.guestName,
                hasBreakfast: hotelBookings.hasBreakfast,
                paymentMethod: hotelBookings.paymentMethod,
                totalPrice: hotelBookings.totalPrice,
                status: hotelBookings.status,
                createdAt: hotelBookings.createdAt,
                hotelImage: hotels.image,
            })
            .from(hotelBookings)
            .leftJoin(hotels, eq(hotelBookings.hotelId, hotels.id))
            .orderBy(desc(hotelBookings.createdAt));

        return NextResponse.json(allBookings);
    } catch {
        return NextResponse.json({ error: "Gagal mengambil daftar pesanan" }, { status: 500 });
    }
}
