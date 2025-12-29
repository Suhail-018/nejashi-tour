'use server';

import { prisma } from '@/lib/prisma';

/**
 * Gallery Server Actions
 * 
 * Purpose:
 * Fetches gallery items (images/videos) from the database for the frontend to display.
 * 
 * Position in Plan:
 * - Data Access Layer: Abstraction over direct DB queries for the Gallery UI.
 * 
 * Interaction:
 * - Triggered by: Gallery Page (src/app/[locale]/gallery/page.tsx)
 * - Uses: src/lib/prisma.ts (Database)
 */

export type GalleryFilter = 'ALL' | 'IMAGE' | 'VIDEO';

export async function getGalleryItems(filter: GalleryFilter = 'ALL') {
  try {
    const where = filter === 'ALL' ? {} : { type: filter };

    const items = await prisma.galleryItem.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    return { success: true, data: items };
  } catch (error) {
    console.error('Failed to fetch gallery items:', error);
    return { success: false, error: 'Failed to load gallery' };
  }
}

/**
 * (Admin Only) Add Gallery Item
 * This would be used by an admin dashboard to upload new content.
 */
export async function addGalleryItem(data: {
  type: 'IMAGE' | 'VIDEO';
  url: string;
  thumbnailUrl?: string;
  title: any; // JSON
  description: any; // JSON
  category: string;
}) {
  try {
    const newItem = await prisma.galleryItem.create({
      data,
    });
    return { success: true, data: newItem };
  } catch (error) {
    console.error('Failed to add gallery item:', error);
    return { success: false, error: 'Failed to add item' };
  }
}
