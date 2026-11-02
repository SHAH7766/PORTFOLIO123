import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, company, service, budget, message } = body;

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Name, email, and project description are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const payload = {
      name,
      email,
      company: company || "Not specified",
      service: service || "Custom Website Development",
      budget: budget || "Not specified",
      message,
      receivedAt: new Date().toLocaleString("en-US", { timeZone: "UTC" }),
    };

    console.log("=== NEW WEB DEVELOPMENT INQUIRY ===", payload);

    const sheetWebhookUrl =
      process.env.GOOGLE_SHEET_WEB_APP_URL ||
      "https://script.google.com/macros/s/AKfycby1q8Ldmg5VKnJOLhpxnSmTalzki2-OTRMmDYi5oUK15QzkQf3JD2LEZGTXYvebw24/exec";

    if (sheetWebhookUrl) {
      try {
        const sheetRes = await fetch(sheetWebhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          redirect: "follow",
        });

        const sheetText = await sheetRes.text();
        console.log("Google Sheet Web App Response:", sheetRes.status, sheetText);
      } catch (sheetErr) {
        console.error("Failed to sync inquiry to Google Sheet:", sheetErr);
      }
    }

    return NextResponse.json(
      {
        success: true,
        message: "Thank you for reaching out! Shah will review your development project details and respond within 24 hours.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact API error:", error);
    return NextResponse.json(
      { error: "Internal server error. Please try again or reach out directly via email." },
      { status: 500 }
    );
  }
}
