"use client";

import { signIn, signOut, useSession } from "next-auth/react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarDays } from "lucide-react";
import Dashboard from "@/components/Dashboard";

export default function Home() {
  const { data: session } = useSession();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gradient-to-b from-blue-50 to-white">
      <div className="w-full max-w-sm space-y-8">
        <div className="flex flex-col items-center text-center space-y-2">
          <div className="p-3 bg-blue-600 rounded-xl shadow-lg">
            <CalendarDays className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Google Calendar PWA
          </h1>
          <p className="text-sm text-gray-500">
            スマホでかんたんスケジュール管理
          </p>
        </div>

        <Card className="border-0 shadow-xl">
          <CardHeader className="space-y-1">
            <CardTitle className="text-xl text-center">
              {session ? "ようこそ" : "ログイン"}
            </CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            {session ? (
              <div className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                  {session.user?.image && (
                    <img
                      src={session.user.image}
                      alt="Profile"
                      className="w-10 h-10 rounded-full"
                    />
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {session.user?.name}
                    </p>
                    <p className="text-xs text-gray-500 truncate">
                      {session.user?.email}
                    </p>
                  </div>
                </div>

                <Dashboard />

                <Button
                  className="w-full"
                  variant="outline"
                  onClick={() => signOut()}
                >
                  ログアウト
                </Button>
              </div>
            ) : (
              <Button
                className="w-full bg-blue-600 hover:bg-blue-700"
                onClick={() => signIn("google")}
              >
                Googleでログイン
              </Button>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
