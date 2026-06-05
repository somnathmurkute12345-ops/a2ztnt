import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const payload = await request.json();
    const { fullName, phoneNumber, fromLocation, toDestination, journeyDate, vehicleCapacity, tripType, totalPassengers } = payload;

    if (!fullName || !phoneNumber || !fromLocation || !toDestination || !journeyDate || !totalPassengers) {
      return NextResponse.json(
        { error: "Validation failure: Missing boundary parameters for quote calculation parameters." }, 
        { status: 400 }
      );
    }

    // Pipeline tracking integration block hook
    console.log(`[A2Z Charter Pipeline] Incoming Lead logged. Target Destination: ${toDestination} via ${vehicleCapacity}-seater class.`);

    // Optional production hook: Append this raw lead query string directly to a dedicated Google Sheet tab
    return NextResponse.json({
      success: true,
      leadId: `LEAD-${Math.floor(10000 + Math.random() * 90000)}`,
      status: "Pipeline Queued"
    }, { status: 200 });

  } catch (err) {
    return NextResponse.json({ error: "Server infrastructure execution lookup failure." }, { status: 500 });
  }
}