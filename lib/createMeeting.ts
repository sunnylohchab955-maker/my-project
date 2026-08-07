import { getCalendar } from "./google-calendar";

export async function createMeeting(
  summary: string,
  description: string,
  start: Date,
 end: Date
) {
  const calendar = getCalendar();

  const event = await calendar.events.insert({
    calendarId: "primary",

    conferenceDataVersion: 1,

    requestBody: {
      summary,
      description,

      start: {
        dateTime: start.toISOString(),
        timeZone: "Asia/Kolkata",
      },

      end: {
        dateTime: end.toISOString(),
        timeZone: "Asia/Kolkata",
      },

      conferenceData: {
        createRequest: {
          requestId: crypto.randomUUID(),
        },
      },
    },
  });

  return event.data;
}