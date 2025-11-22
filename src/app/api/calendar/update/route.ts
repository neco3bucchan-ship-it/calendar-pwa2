import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { NextResponse } from "next/server";
import { updateEvent } from "@/lib/google-calendar";

export async function PATCH(request: Request) {
    const session = await getServerSession(authOptions);

    if (!session || !session.accessToken) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await request.json();
        const { eventId, summary, description, startDateTime, endDateTime } = body;

        // Validation
        if (!eventId) {
            return NextResponse.json(
                { error: "Event ID is required" },
                { status: 400 }
            );
        }

        const event = await updateEvent(session.accessToken, eventId, {
            summary,
            description,
            startDateTime,
            endDateTime,
        });

        return NextResponse.json(event);
    } catch (error) {
        console.error(error);
        return NextResponse.json(
            { error: error instanceof Error ? error.message : "Internal Server Error" },
            { status: 500 }
        );
    }
}
