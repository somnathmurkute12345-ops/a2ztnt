import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { passengerName, phoneNumber, seats, journeyDate } = body;

    // 1. Format the target phone number to match country prefix requirements (+91)
    const formattedPhone = phoneNumber.startsWith('+91') 
      ? phoneNumber 
      : `+91${phoneNumber.replace(/\D/g, '')}`;

    // 2. Draft the exact raw text notification template payload
    const textMessagePayload = `Dear ${passengerName}

Your Bus Booking for Thane to Shirdi is confirmed with A2Z Tours And Travels for ${journeyDate || '5th June 2026'}.

Here are the details of your Journey :
Ticket Number : A2Z-TK-${Math.floor(100000 + Math.random() * 900000)}
Passengers : 1. ${passengerName}
PNR : A2Z6IIDQO9R
Seat Number : ${seats.map(s => `A${s}`).join(', ')}
Boarding Point : Thane East ST Stand (Near Kopri)

Boarding Point contact : +91 9833809836
                         +91 8591270375

Visit our site for any Queries : https://a2ztours.com
____________________________________________________

This can be used as proof of booking.
Team A2Z Tours And Travels`;

    /* =========================================================================
       API DISPATCH SLICER:
       Replace this placeholder mock with your chosen provider (e.g., Twilio, Wati)
       ========================================================================= */
    console.log(`📡 dispatching real-time transactional alert engine hook to: ${formattedPhone}`);
    console.log(textMessagePayload);

    // Dynamic external API post configuration example:
    /*
    await fetch('https://api.whatsapp-provider.com/v1/sendText', {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${process.env.WHATSAPP_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ to: formattedPhone, message: textMessagePayload })
    });
    */

    return NextResponse.json({ success: true, message: "Automated dispatch log recorded." });
  } catch (error) {
    console.error("Failed to execute dispatch routing loop:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}