import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, phone, company, service, budget, message } = await req.json();

    if (!name || !email || !phone) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    const { error } = await resend.emails.send({
      from: "LeviconX <noreply@leviconx.com>",
      to: "leviconx@gmail.com",
      replyTo: email,
      subject: `New enquiry from ${name} - ${service}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone}`,
        `Company: ${company || "N/A"}`,
        `Service: ${service}`,
        `Budget: ${budget}`,
        "",
        "Message:",
        message || "No message provided.",
      ].join("\n"),
    });

    if (error) {
      console.error("Resend:", error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("contact:", err);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}