import twilio from 'twilio';

/**
 * Twilio Client Singleton
 * 
 * Purpose:
 * Handles sending WhatsApp notifications to users upon successful registration.
 * 
 * Position in Plan:
 * - Notification Service: External integration for user communication.
 * 
 * Usage:
 * - Called by: src/actions/register.ts
 */

// Environment variables should be set in .env
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const fromNumber = process.env.TWILIO_WHATSAPP_NUMBER; // e.g., 'whatsapp:+14155238886'

// Initialize Twilio client only if credentials exist
const client = (accountSid && authToken) ? twilio(accountSid, authToken) : null;

export async function sendWhatsApp(to: string, body: string, mediaUrl?: string) {
  if (!client) {
    console.warn('Twilio client not initialized. Skipping WhatsApp message.');
    return;
  }

  try {
    const messageOptions: any = {
      body,
      from: fromNumber,
      to: `whatsapp:${to}`,
    };

    if (mediaUrl) {
      messageOptions.mediaUrl = [mediaUrl];
    }

    const message = await client.messages.create(messageOptions);
    console.log(`WhatsApp message sent: ${message.sid}`);
    return message;
  } catch (error) {
    console.error('Failed to send WhatsApp message:', error);
  }
}

export async function sendSMS(to: string, body: string) {
  if (!client) {
    console.warn('Twilio client not initialized. Skipping SMS.');
    return;
  }

  try {
    // Note: You need a Twilio phone number capable of SMS for this to work
    // If using the same number as WhatsApp sandbox, it might not work for SMS depending on configuration
    const smsFromNumber = process.env.TWILIO_SMS_NUMBER || fromNumber?.replace('whatsapp:', '');

    const message = await client.messages.create({
      body,
      from: smsFromNumber,
      to: to, // No 'whatsapp:' prefix for SMS
    });
    console.log(`SMS sent: ${message.sid}`);
    return message;
  } catch (error) {
    console.error('Failed to send SMS:', error);
  }
}
