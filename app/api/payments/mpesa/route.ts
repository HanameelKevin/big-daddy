import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { amount, phoneNumber, orderId } = await request.json();

    // In a real implementation, you would:
    // 1. Get M-Pesa Access Token
    // 2. Initiate STK Push (Lipa na M-Pesa Online API)
    // 3. Return the response to the client

    console.log(`Initiating M-Pesa STK Push for Order ${orderId}:`, {
      amount,
      phoneNumber,
    });

    // Mocking a successful STK Push initiation
    // In production, you'd use the Safaricom Daraja API
    return NextResponse.json({
      success: true,
      message: "STK Push initiated. Please check your phone.",
      checkoutRequestId: "ws_CO_123456789", // Mock ID
    });
  } catch (error) {
    console.error('M-Pesa Error:', error);
    return NextResponse.json(
      { success: false, message: "Failed to initiate payment" },
      { status: 500 }
    );
  }
}
