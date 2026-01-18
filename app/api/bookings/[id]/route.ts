import { NextResponse } from 'next/server';

export async function PUT(request: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const { id } = await params;
        const body = await request.json();

        // Use Prisma with MongoDB
        const prisma = (await import('@/lib/prisma')).default;
        const updatedBooking = await prisma.booking.update({
            where: { id },
            data: body
        });

        return NextResponse.json(updatedBooking);
    } catch (error) {
        console.error('Update Error:', error);
        return NextResponse.json({ error: 'Failed to update booking' }, { status: 500 });
    }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
    return PUT(request, { params });
}
