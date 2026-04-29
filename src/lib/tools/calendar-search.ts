import { tool } from "@langchain/core/tools";
import { google } from "googleapis";
import { getAccessTokenFromTokenVault } from "@auth0/ai-langchain";
import { withCalendarSearch } from "../auth0-ai";
import { z } from "zod";

const calendarToolFn = tool(
  async (input) => {
    const accessToken = await getAccessTokenFromTokenVault();
    if (!accessToken) {
      return "No access token available for Google Calendar.";
    }

    const auth = new google.auth.OAuth2();
    auth.setCredentials({ access_token: accessToken });

    const calendar = google.calendar({ version: "v3", auth });

    const now = new Date();
    const timeMin = new Date();
    const timeMax = new Date();

    if (input.date === "today") {
      timeMin.setHours(0, 0, 0, 0);
      timeMax.setHours(23, 59, 59, 999);
    } else if (input.date === "tomorrow") {
      timeMin.setDate(now.getDate() + 1);
      timeMin.setHours(0, 0, 0, 0);
      timeMax.setDate(now.getDate() + 1);
      timeMax.setHours(23, 59, 59, 999);
    } else {
      timeMin.setHours(0, 0, 0, 0);
      timeMax.setDate(now.getDate() + 7);
      timeMax.setHours(23, 59, 59, 999);
    }

    const response = await calendar.events.list({
      calendarId: "primary",
      timeMin: timeMin.toISOString(),
      timeMax: timeMax.toISOString(),
      singleEvents: true,
      orderBy: "startTime",
    });

    const events = response.data.items;
    if (!events || events.length === 0) {
      return "No events found.";
    }

    return JSON.stringify(events.map((event) => ({
    summary: event.summary,
    start: event.start?.dateTime || event.start?.date,
    end: event.end?.dateTime || event.end?.date,
    location: event.location,
    description: event.description,
    })));
  },
  {
    name: "get_calendar_events",
    description: "Get events from the user's Google Calendar for today, tomorrow, or the next 7 days.",
    schema: z.object({
      date: z.enum(["today", "tomorrow", "week"]).describe("The time range to fetch events for"),
    }),
  }
);

export const calendarSearchTool = withCalendarSearch(calendarToolFn);