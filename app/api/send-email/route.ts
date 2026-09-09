import { Resend } from "resend";
import { NextResponse } from "next/server";
import { createMeeting } from "@/lib/createMeeting";
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {

  try {

    const {
      name,
      email,
      phone,
      company,
      service,
      budget,
      message,
      selectedDate,
      selectedTime,
    } = await req.json();


   


let meeting: any;

try {
  meeting = await createMeeting(
    "LeviconX Discovery Call",
    "Website Discussion",
    new Date(selectedDate + " " + selectedTime),
    new Date(
      new Date(selectedDate + " " + selectedTime).getTime() +
        30 * 60 * 1000
    )
  );

  console.log("✅ Meeting Result:");
  console.log(meeting);

} catch (err) {
  console.error("❌ Google Calendar Error:");
  console.error(err);
}


   // Send email to customer
const data = await resend.emails.send({
  from: "LeviconX <noreply@leviconx.com>",

  to: email,

  subject: "Your LeviconX Discovery Call",

  html: `
    <h2>Hi ${name},</h2>

    <p>
      Thank you for booking your discovery call with LeviconX.
    </p>

    <hr>

    <p><strong>Date:</strong> ${selectedDate}</p>
    <p><strong>Time:</strong> ${selectedTime}</p>
    <p><strong>Service:</strong> ${service}</p>
    <p><strong>Budget:</strong> ${budget}</p>

    <hr>

    Your Google Meet Link:<br><br>

    <a href="${meeting.hangoutLink}">
      ${meeting.hangoutLink}
    </a>

    <p>
      Thanks,<br>
      LeviconX
    </p>
  `,
});

// Send email to admin
await resend.emails.send({
  from: "LeviconX <noreply@leviconx.com>",

  to: process.env.ADMIN_EMAIL!,

  subject: "🚀 New Booking Received",

  html: `
    <h2>New Discovery Call Booking</h2>

    <hr>

    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> ${email}</p>
    <p><strong>Phone:</strong> ${phone}</p>
    <p><strong>Company:</strong> ${company || "N/A"}</p>
    <p><strong>Service:</strong> ${service}</p>
    <p><strong>Budget:</strong> ${budget}</p>
    <p><strong>Date:</strong> ${selectedDate}</p>
    <p><strong>Time:</strong> ${selectedTime}</p>

    <hr>

    <p><strong>Message:</strong></p>

    <p>${message || "No message provided."}</p>


    <hr>

<p><strong>Google Meet:</strong></p>

<p>
${
  meeting?.hangoutLink
    ? `<a href="${meeting.hangoutLink}">${meeting.hangoutLink}</a>`
    : "Meeting link could not be generated."
}
</p>
  `,
});

return NextResponse.json(data);

    return NextResponse.json(data);

  } catch (error) {

    return NextResponse.json(error);

  }

}