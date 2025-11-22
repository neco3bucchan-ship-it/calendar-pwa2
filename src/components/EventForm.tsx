"use client";

import { useState, useEffect } from "react";
import { CalendarEvent } from "@/types/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";

interface EventFormProps {
    event?: CalendarEvent;
    onSuccess: () => void;
    onCancel: () => void;
}

export default function EventForm({ event, onSuccess, onCancel }: EventFormProps) {
    const { toast } = useToast();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [title, setTitle] = useState("");
    const [startDateTime, setStartDateTime] = useState("");
    const [endDateTime, setEndDateTime] = useState("");
    const [description, setDescription] = useState("");

    useEffect(() => {
        if (event) {
            setTitle(event.summary || "");
            setDescription(event.description || "");

            if (event.start.dateTime) {
                const startDate = new Date(event.start.dateTime);
                setStartDateTime(formatDateTimeLocal(startDate));
            }
            if (event.end.dateTime) {
                const endDate = new Date(event.end.dateTime);
                setEndDateTime(formatDateTimeLocal(endDate));
            }
        } else {
            const now = new Date();
            const oneHourLater = new Date(now.getTime() + 60 * 60 * 1000);
            setStartDateTime(formatDateTimeLocal(now));
            setEndDateTime(formatDateTimeLocal(oneHourLater));
        }
    }, [event]);

    function formatDateTimeLocal(date: Date): string {
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const hours = String(date.getHours()).padStart(2, '0');
        const minutes = String(date.getMinutes()).padStart(2, '0');
        return `${year}-${month}-${day}T${hours}:${minutes}`;
    }

    function validateForm(): boolean {
        if (!title.trim()) {
            setError("タイトルを入力してください");
            return false;
        }
        if (!startDateTime) {
            setError("開始時間を入力してください");
            return false;
        }
        if (!endDateTime) {
            setError("終了時間を入力してください");
            return false;
        }
        if (new Date(endDateTime) <= new Date(startDateTime)) {
            setError("終了時間は開始時間より後にしてください");
            return false;
        }
        return true;
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError(null);

        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {
            const url = event ? '/api/calendar/update' : '/api/calendar/create';
            const method = event ? 'PATCH' : 'POST';

            const body = event
                ? {
                    eventId: event.id,
                    summary: title,
                    description,
                    startDateTime: new Date(startDateTime).toISOString(),
                    endDateTime: new Date(endDateTime).toISOString(),
                }
                : {
                    summary: title,
                    description,
                    startDateTime: new Date(startDateTime).toISOString(),
                    endDateTime: new Date(endDateTime).toISOString(),
                };

            const response = await fetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(body),
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.error || '保存に失敗しました');
            }

            // Show success toast
            toast({
                title: event ? "予定を更新しました" : "予定を作成しました",
                description: `「${title}」`,
            });

            onSuccess();
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : '保存に失敗しました';
            setError(errorMessage);

            // Show error toast
            toast({
                variant: "destructive",
                title: "エラー",
                description: errorMessage,
            });
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4 p-4">
            <div className="space-y-2">
                <Label htmlFor="title">タイトル *</Label>
                <Input
                    id="title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="予定のタイトル"
                    disabled={loading}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="startDateTime">開始時間 *</Label>
                <Input
                    id="startDateTime"
                    type="datetime-local"
                    value={startDateTime}
                    onChange={(e) => setStartDateTime(e.target.value)}
                    disabled={loading}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="endDateTime">終了時間 *</Label>
                <Input
                    id="endDateTime"
                    type="datetime-local"
                    value={endDateTime}
                    onChange={(e) => setEndDateTime(e.target.value)}
                    disabled={loading}
                />
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">説明（任意）</Label>
                <Textarea
                    id="description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="予定の詳細"
                    disabled={loading}
                    rows={3}
                />
            </div>

            {error && (
                <div className="p-3 text-sm text-red-600 bg-red-50 rounded-md">
                    {error}
                </div>
            )}

            <div className="flex gap-2 pt-2">
                <Button
                    type="submit"
                    className="flex-1 bg-blue-600 hover:bg-blue-700 transition-colors"
                    disabled={loading}
                >
                    {loading ? "保存中..." : event ? "更新" : "作成"}
                </Button>
                <Button
                    type="button"
                    variant="outline"
                    onClick={onCancel}
                    disabled={loading}
                    className="flex-1"
                >
                    キャンセル
                </Button>
            </div>
        </form>
    );
}
