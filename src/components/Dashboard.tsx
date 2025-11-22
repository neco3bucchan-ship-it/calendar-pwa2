"use client";

import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { CalendarEvent } from "@/types/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import EventForm from "@/components/EventForm";
import { format } from "date-fns";
import { ja } from "date-fns/locale";
import { MapPin, Clock, Plus } from "lucide-react";

export default function Dashboard() {
    const { data: session } = useSession();
    const [events, setEvents] = useState<CalendarEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Modal state
    const [isSheetOpen, setIsSheetOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | undefined>(undefined);

    useEffect(() => {
        fetchEvents();
    }, [session]);

    async function fetchEvents() {
        if (session && (session as any).accessToken) {
            try {
                const res = await fetch('/api/calendar');
                if (!res.ok) throw new Error('Failed to fetch');
                const data = await res.json();
                setEvents(data);
            } catch (err) {
                setError('スケジュールの取得に失敗しました');
                console.error(err);
            } finally {
                setLoading(false);
            }
        }
    }

    function handleCreateClick() {
        setSelectedEvent(undefined);
        setIsSheetOpen(true);
    }

    function handleEventClick(event: CalendarEvent) {
        setSelectedEvent(event);
        setIsSheetOpen(true);
    }

    function handleFormSuccess() {
        setIsSheetOpen(false);
        setSelectedEvent(undefined);
        setLoading(true);
        fetchEvents();
    }

    function handleFormCancel() {
        setIsSheetOpen(false);
        setSelectedEvent(undefined);
    }

    if (loading) {
        return <div className="p-4 text-center">読み込み中...</div>;
    }

    if (error) {
        return <div className="p-4 text-center text-red-500">{error}</div>;
    }

    return (
        <>
            <div className="w-full max-w-md mx-auto p-4 space-y-4 pb-20">
                <h2 className="text-xl font-bold mb-4">直近の予定</h2>
                {events.length === 0 ? (
                    <p className="text-center text-gray-500">予定はありません</p>
                ) : (
                    events.map((event) => (
                        <Card
                            key={event.id}
                            className="shadow-sm hover:shadow-md transition-shadow cursor-pointer"
                            onClick={() => handleEventClick(event)}
                        >
                            <CardHeader className="p-4 pb-2">
                                <CardTitle className="text-base font-medium line-clamp-1">
                                    {event.summary || "（タイトルなし）"}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-4 pt-0 text-sm text-gray-600 space-y-1">
                                <div className="flex items-center gap-2">
                                    <Clock className="w-4 h-4 text-blue-500" />
                                    <span>
                                        {event.start.dateTime
                                            ? format(new Date(event.start.dateTime), "M月d日(E) HH:mm", { locale: ja })
                                            : event.start.date
                                                ? format(new Date(event.start.date), "M月d日(E) 終日", { locale: ja })
                                                : "日時未定"}
                                    </span>
                                </div>
                                {event.location && (
                                    <div className="flex items-center gap-2">
                                        <MapPin className="w-4 h-4 text-red-500" />
                                        <span className="line-clamp-1">{event.location}</span>
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>

            {/* Floating Action Button */}
            <Button
                onClick={handleCreateClick}
                className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg bg-blue-600 hover:bg-blue-700"
                size="icon"
            >
                <Plus className="h-6 w-6" />
            </Button>

            {/* Event Form Sheet */}
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                <SheetContent side="bottom" className="h-[90vh] overflow-y-auto">
                    <SheetHeader>
                        <SheetTitle>
                            {selectedEvent ? "予定を編集" : "新しい予定"}
                        </SheetTitle>
                    </SheetHeader>
                    <EventForm
                        event={selectedEvent}
                        onSuccess={handleFormSuccess}
                        onCancel={handleFormCancel}
                    />
                </SheetContent>
            </Sheet>
        </>
    );
}
