import { CalendarEvent, CalendarListResponse } from "@/types/calendar";

export async function getUpcomingEvents(accessToken: string): Promise<CalendarEvent[]> {
    const now = new Date().toISOString();
    // 1ヶ月後まで取得
    const oneMonthLater = new Date();
    oneMonthLater.setMonth(oneMonthLater.getMonth() + 1);
    const timeMax = oneMonthLater.toISOString();

    const params = new URLSearchParams({
        calendarId: 'primary',
        timeMin: now,
        timeMax: timeMax,
        singleEvents: 'true',
        orderBy: 'startTime',
    });

    const response = await fetch(
        `https://www.googleapis.com/calendar/v3/calendars/primary/events?${params.toString()}`,
        {
            headers: {
                Authorization: `Bearer ${accessToken}`,
            },
        }
    );

    if (!response.ok) {
        throw new Error('Failed to fetch calendar events');
    }

    const data: CalendarListResponse = await response.json();
    return data.items || [];
}

export async function createEvent(
    accessToken: string,
    eventData: {
        summary: string;
        description?: string;
        startDateTime: string;
        endDateTime: string;
    }
): Promise<CalendarEvent> {
    const response = await fetch(
        'https://www.googleapis.com/calendar/v3/calendars/primary/events',
        {
            method: 'POST',
            headers: {
                Authorization: `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                summary: eventData.summary,
                description: eventData.description,
                start: {
                    dateTime: eventData.startDateTime,
                    timeZone: 'Asia/Tokyo',
                },
                end: {
                    dateTime: eventData.endDateTime,
                    timeZone: 'Asia/Tokyo',
                },
            }),
        }
    );

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Failed to create event');
    }

    return await response.json();
}

export async function updateEvent(
    accessToken: string,
    eventId: string,
    eventData: {
        summary?: string;
        description?: string;
        startDateTime?: string;
        endDateTime?: string;
    }
): Promise<CalendarEvent> {
    const updateBody: any = {};

    if (eventData.summary !== undefined) {
        updateBody.summary = eventData.summary;
    }
    if (eventData.description !== undefined) {
        updateBody.description = eventData.description;
    }
    if (eventData.startDateTime) {
        updateBody.start = {
            dateTime: eventData.startDateTime,
            timeZone: 'Asia/Tokyo',
        };
    }
    if (eventData.endDateTime) {
        updateBody.end = {
            dateTime: eventData.endDateTime,
            timeZone: 'Asia/Tokyo',
        };
    }

    const response = await fetch(
        `https://www.googleapis.com/calendar/v3/calendars/primary/events/${eventId}`,
        {
            method: 'PATCH',
            headers: {
                Authorization: `Bearer ${accessToken}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updateBody),
        }
    );

    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'Failed to update event');
    }

    return await response.json();
}
