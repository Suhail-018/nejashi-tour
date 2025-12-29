import { NextRequest, NextResponse } from 'next/server';
import { Storage } from '@google-cloud/storage';
import path from 'path';

// Initialize storage
// We check for the key file in the root directory
const keyFilePath = path.join(process.cwd(), 'gcs-key.json');

const storage = new Storage({
  keyFilename: keyFilePath,
});

const bucketName = process.env.GCS_BUCKET_NAME || 'nejashi-tour-assets'; // Default or from env

// Debugging: Log the bucket name being used
console.log('Using GCS Bucket:', bucketName);

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    // Add a timestamp or UUID to prevent collisions if needed, 
    // but the frontend is already sending a unique-ish name.
    const filename = `tickets/${Date.now()}-${file.name}`;
    
    const bucket = storage.bucket(bucketName);
    const blob = bucket.file(filename);
    
    await blob.save(buffer, {
      contentType: file.type,
      resumable: false,
    });

    // Return the public URL (assuming bucket is public or we just need the path)
    const publicUrl = `https://storage.googleapis.com/${bucketName}/${filename}`;

    return NextResponse.json({ url: publicUrl, filename });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Upload failed: ' + (error as Error).message }, { status: 500 });
  }
}
