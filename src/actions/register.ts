'use server';

import { prisma } from '@/lib/prisma';
import { uploadBuffer } from '@/lib/storage';
import { z } from 'zod';
// import { sendWhatsApp, sendSMS } from '@/lib/twilio';

/**
 * Registration Server Action
 * 
 * Purpose:
 * Handles the full registration workflow: validation, DB saving, ticket generation, and notification.
 * 
 * Position in Plan:
 * - Core Business Logic: Connects the frontend form to the backend services.
 * 
 * Interaction:
 * - Triggered by: Registration Form (src/app/[locale]/registration/page.tsx)
 * - Uses: src/lib/prisma.ts (Database)
 * - Uses: src/lib/storage.ts (File Storage)
 * - Uses: src/lib/twilio.ts (Notifications)
 */

const schema = z.object({
  fullName: z.string().min(2, "Name is required"),
  email: z.string().email("Invalid email").optional().or(z.literal('')),
  phone: z.string().min(7, "Phone number is too short"),
  countryCode: z.string(),
  
  // Demographics
  gender: z.string(), // "MALE" | "FEMALE"
  dateOfBirth: z.string().optional().or(z.literal('')).transform((str) => str ? new Date(str) : null),
  nationality: z.string().min(2),
  residenceCountry: z.string().min(2),
  
  // Logistics
  passportNumber: z.string().optional(),
  packageType: z.string(),
  roomPreference: z.string().optional(),
  mealPlan: z.string().optional(),
  transportType: z.string().optional(),
  flightNumber: z.string().optional(),
  dietaryNeeds: z.string().optional(),
  arrivalDate: z.string().optional().transform((str) => str ? new Date(str) : undefined),
});

export async function registerUser(prevState: any, formData: FormData) {
  console.log('RegisterUser action started.');

  const rawFormData = Object.fromEntries(formData.entries());
  console.log('Raw form data received:', rawFormData);

  // Combine country code and phone for the final data
  const fullPhone = `${rawFormData.countryCode}${rawFormData.phone}`;

  // 1. Validate Form Data
  const validatedFields = schema.safeParse(rawFormData);

  console.log('Validation result:', JSON.stringify(validatedFields, null, 2));

  if (!validatedFields.success) {
    console.error('Server-side validation failed:', validatedFields.error.flatten().fieldErrors);
    return { 
      success: false, 
      message: "Validation failed. Please check the fields.",
      errors: validatedFields.error.flatten().fieldErrors 
    };
  }

  try {
    // Prepare the final data for Prisma, using the combined phone number
    const { countryCode, ...restData } = validatedFields.data;
    const finalPrismaData = {
      ...restData,
      email: restData.email || null, // Ensure empty string becomes null
      phone: fullPhone,
      status: 'PENDING',
      dateOfBirth: restData.dateOfBirth, // Explicitly include required fields to satisfy TS
    };

    console.log('Attempting to save to database with data:', finalPrismaData);

    // 2. Save to Database (Status: PENDING)
    const registration = await prisma.registration.create({
      data: finalPrismaData,
    });

    console.log('Successfully saved registration with ID:', registration.id);

    return { 
      success: true, 
      message: 'Registration successful!', 
      registration: registration
    };

  } catch (error) {
    console.error('DATABASE ERROR during registration:', error);
    return { 
      success: false, 
      message: 'A server error occurred while saving your registration. Please try again later.' 
    };
  }
}
