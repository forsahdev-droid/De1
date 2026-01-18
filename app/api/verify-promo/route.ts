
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
        // Expected format: DE1-{ID}
        if (!code.startsWith('DE1-')) {
            return NextResponse.json({ valid: false, message: 'Invalid code prefix' }, { status: 400 });
        }

        // Extract ID: Everything after "DE1-"
        const extractedId = code.substring(4);
        // This could be a number string "1767..." or a string with hyphens "1767...-1234"

        let exists = false;

        // Check in Development (JSON)
        if (process.env.NODE_ENV === 'development') {
            const bookings = getBookingsFromJSON();
            // Check if any booking has that ID (as string or number)
            exists = bookings.some((b: any) =>
                String(b.id) === extractedId ||
                b.id == extractedId
            );
        } else {
            // Check in Production (Prisma)
            // Prisma ID is Int. strict check.
            // If extractedId is not a valid integer, it won't match a Prisma Int ID anyway.
            // But we should try to parse it if looks like Int
            const idAsInt = parseInt(extractedId);

            if (!isNaN(idAsInt)) {
                const prisma = (await import('@/lib/prisma')).default;
                const booking = await prisma.booking.findUnique({
                    where: { id: idAsInt }
                });
                exists = !!booking;
            }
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
