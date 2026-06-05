import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const payload = await request.json();
    const { fullName, phoneNumber, seatsAllocated, routeId, pickupNode, totalAmount } = payload;

    // Strict backend payload validation validation loop
    if (!fullName || !phoneNumber || !seatsAllocated || seatsAllocated.length === 0 || !pickupNode) {
      return NextResponse.json(
        { error: "Validation failure: Required transaction fields missing payload variables." }, 
        { status: 400 }
      );
    }

    // -----------------------------------------------------------------------------------------
    // GOOGLE SHEETS API PRODUCTION INTEGRATION INFRASTRUCTURE
    // -----------------------------------------------------------------------------------------
    // To go live: 
    // 1. npm install googleapis
    // 2. Uncomment the initialization layout block below:
    //
    // const { google } = require('googleapis');
    // const auth = new google.auth.GoogleAuth({
    //   credentials: JSON.parse(process.env.GOOGLE_SERVICE_ACCOUNT_KEY),
    //   scopes: ['https://www.googleapis.com/auth/spreadsheets'],
    // });
    // const sheets = google.sheets({ version: 'v4', auth });
    //
    // await sheets.spreadsheets.values.append({
    //   spreadsheetId: process.env.GOOGLE_SPREADSHEET_ID,
    //   range: 'Sheet1!A:F',
    //   valueInputOption: 'USER_ENTERED',
    //   resource: {
    //     values: [[new Date().toISOString(), fullName, phoneNumber, routeId, seatsAllocated.join(', '), totalAmount]]
    //   }
    // });
    // -----------------------------------------------------------------------------------------

    console.log(`[Google Sheets API Sync Log] Appending data row for passenger: ${fullName}`);

    return NextResponse.json({
      success: true,
      ticketManifestId: `A2Z-${Math.floor(1000 + Math.random() * 9000)}-TK`,
      timestampLock: new Date().toISOString()
    }, { status: 200 });

  } catch (err) {
    console.error("Booking Endpoint Fatal Trace:", err);
    return NextResponse.json({ error: "Internal server runtime processing crash error." }, { status: 500 });
  }
}