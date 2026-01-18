
import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Reusing the same path as bookings route
const dataFilePath = path.join(process.cwd(), 'app', 'data', 'bookings.json');

const getBookingsFromJSON = () => {
    if (!fs.existsSync(dataFilePath)) return [];
    try {
        const fileContent = fs.readFileSync(dataFilePath, 'utf8');
        return JSON.parse(fileContent);
    } catch (e) {
        return [];
    }
};

export async function POST(request: Request) {
    try {
        const { code } = await request.json();

        if (!code || typeof code !== 'string') {
            return NextResponse.json({ valid: false, message: 'Invalid code format' }, { status: 400 });
        }

        // Expected format: DE1-{ID} or DE1-{ID}-{RANDOM}
        // We really only care about the ID part which should be after DE1-
        // Simple regex or split
        if (!code.startsWith('DE1-')) {
            return NextResponse.json({ valid: false, message: 'Invalid code prefix' }, { status: 400 });
        }

        const parts = code.split('-');
        // parts[0] = DE1
        // parts[1] = ID
        const idString = parts[1];
        const id = parseInt(idString);

        if (isNaN(id)) {
            return NextResponse.json({ valid: false, message: 'Invalid ID in code' }, { status: 400 });
        }

        let exists = false;

        // Check in Development (JSON)
        if (process.env.NODE_ENV === 'development') {
            const bookings = getBookingsFromJSON();
            // JSON IDs are usually numbers (Date.now()) or simple Ints
            // Check if any booking has that ID
            exists = bookings.some((b: any) => b.id === id || b.id == idString);
        } else {
            // Check in Production (Prisma)
            const prisma = (await import('@/lib/prisma')).default;
            const booking = await prisma.booking.findUnique({
                where: { id: id }
            });
            exists = !!booking;
        }

        if (exists) {
            return NextResponse.json({ valid: true }, { status: 200 });
        } else {
            return NextResponse.json({ valid: false, message: 'Code not found' }, { status: 404 });
        }

    } catch (error) {
        console.error('Verify Promo Error:', error);
        return NextResponse.json({ valid: false, message: 'Server error' }, { status: 500 });
    }
}
