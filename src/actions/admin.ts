'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

/**
 * Admin Server Actions
 * 
 * Purpose:
 * Data fetching and management for the Admin Dashboard.
 */

export async function getDashboardStats() {
  try {
    const totalRegistrations = await prisma.registration.count();
    const pendingRegistrations = await prisma.registration.count({ where: { status: 'PENDING' } });
    const confirmedRegistrations = await prisma.registration.count({ where: { status: 'CONFIRMED' } });
    
    // Group by package type
    const byPackage = await prisma.registration.groupBy({
      by: ['packageType'],
      _count: {
        packageType: true,
      },
    });

    return {
      success: true,
      data: {
        total: totalRegistrations,
        pending: pendingRegistrations,
        confirmed: confirmedRegistrations,
        byPackage,
      }
    };
  } catch (error) {
    console.error('Failed to fetch stats:', error);
    return { success: false, error: 'Failed to load stats' };
  }
}

export async function getAllRegistrations() {
  try {
    const registrations = await prisma.registration.findMany({
      orderBy: { createdAt: 'desc' },
    });
    return { success: true, data: registrations };
  } catch (error) {
    console.error('Failed to fetch registrations:', error);
    return { success: false, error: 'Failed to load registrations' };
  }
}

export async function updateRegistrationStatus(id: string, status: string) {
  try {
    await prisma.registration.update({
      where: { id },
      data: { status },
    });
    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    console.error('Failed to update status:', error);
    return { success: false, error: 'Failed to update status' };
  }
}

export async function deleteRegistration(id: string) {
  try {
    await prisma.registration.delete({
      where: { id },
    });
    revalidatePath('/admin');
    return { success: true };
  } catch (error) {
    console.error('Failed to delete registration:', error);
    return { success: false, error: 'Failed to delete registration' };
  }
}
