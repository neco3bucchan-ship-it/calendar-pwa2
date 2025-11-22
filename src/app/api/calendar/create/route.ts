import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { NextResponse } from "next/server";
import { createEvent } from "@/lib/google-calendar";

export async function POST(request: Request) {
    const session = await getServerSession(authOptions);

    if (!session || !session.accessToken) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    try {
        const body = await request.json();
        const { summary, description, startDateTime, endDateTime } = body;

        // Validation
        if (!summary || !startDateTime || !endDateTime) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        const event = await createEvent(session.accessToken, {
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
