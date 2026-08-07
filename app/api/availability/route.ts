import { NextResponse } from "next/server";
import { getCalendar } from "@/lib/google-calendar";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);

  const date = searchParams.get("date");

  if (!date) {
    return NextResponse.json(
      { error: "Date is required" },
      { status: 400 }
    );
  }

  const calendar = getCalendar();

  const start = new Date(`${date}T00:00:00+05:30`);
  const end = new Date(`${date}T23:59:59+05:30`);

  const events = await calendar.events.list({
    calendarId: "primary",
    timeMin: start.toISOString(),
    timeMax: end.toISOString(),
    singleEvents: true,
    orderBy: "startTime",
  });

  const bookedSlots =
  events.data.items?.map((event) => ({
    start: event.start?.dateTime,
    end: event.end?.dateTime,
  })) || [];

return NextResponse.json(bookedSlots);
}