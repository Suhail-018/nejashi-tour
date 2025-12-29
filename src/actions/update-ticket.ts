'use server';

import { prisma } from '@/lib/prisma';

export async function updateTicketUrl(registrationId: string, ticketUrl: string) {
  try {
    await prisma.registration.update({
      where: { id: registrationId },
      data: { ticketUrl },
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating ticket URL:', error);
    return { success: false, error: 'Failed to update ticket URL' };
  }
}
