import { NextResponse } from "next/server";
import twilio from "twilio";

const { 
  TWILIO_ACCOUNT_SID, 
  TWILIO_AUTH_TOKEN, 
  TWILIO_PHONE_NUMBER, 
  TARGET_PHONE_NUMBER, 
  APP_URL 
} = process.env;

if (!TWILIO_ACCOUNT_SID || !TWILIO_AUTH_TOKEN || !TWILIO_PHONE_NUMBER || !TARGET_PHONE_NUMBER || !APP_URL) {
  throw new Error("Missing Twilio environment variables");
}

const client = twilio(TWILIO_ACCOUNT_SID as string, TWILIO_AUTH_TOKEN as string);

export async function POST() {
  try {
    const call = await client.calls.create({
      to: TARGET_PHONE_NUMBER as string,
      from: TWILIO_PHONE_NUMBER as string,
      url: `${APP_URL}/api/twiml` // Twilio fetches what to say/play here
    });

    return NextResponse.json({ success: true, callSid: call.sid });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
