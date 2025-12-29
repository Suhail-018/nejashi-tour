import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log(`Start seeding ...`);

  // Create a few sample gallery items
  const galleryItems = [
    {
      id: 'clxmc5s2r000008l5g1z2a3b4', // Use fixed CUIDs for idempotency
      type: 'IMAGE',
      url: '/images/photo_2025-12-24_12-40-51.jpg',
      category: 'Historical',
      title: { en: 'Ancient Manuscripts', ar: 'مخطوطات قديمة' },
      description: { en: 'A photo of ancient manuscripts.', ar: 'صورة لمخطوطات قديمة.' },
    },
    {
      id: 'clxmc5s2r000108l5h2c3d4e5',
      type: 'IMAGE',
      url: '/images/nejashiherosection.jpg',
      category: 'Scenery',
      title: { en: 'Nejashi Landscape', ar: 'منظر النجاشي' },
      description: { en: 'A scenic view of the Al-Nejashi area.', ar: 'منظر طبيعي لمنطقة النجاشي.' },
    },
    {
      id: 'clxmc5s2r000208l5i6f7g8h9',
      type: 'VIDEO',
      url: '/videogallery.mp4',
      thumbnailUrl: '/images/eventheader.jpg',
      category: 'Event',
      title: { en: 'Cultural Event Highlights', ar: 'أبرز الفعاليات الثقافية' },
      description: { en: 'Video highlights from a recent cultural event.', ar: 'مقاطع فيديو من فعالية ثقافية حديثة.' },
    },
  ];

  for (const item of galleryItems) {
    const galleryItem = await prisma.galleryItem.upsert({
      where: { id: item.id },
      update: {},
      create: item,
    });
    console.log(`Created/updated gallery item with id: ${galleryItem.id}`);
  }

  console.log(`Seeding finished.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
