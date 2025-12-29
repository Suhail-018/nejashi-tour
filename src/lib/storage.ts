import { Storage } from '@google-cloud/storage';

/**
 * Google Cloud Storage (GCS) Helper
 * 
 * Purpose:
 * Handles all file upload and retrieval operations with Google Cloud Storage.
 * Specifically used for storing images (Gallery) and generated PDF tickets.
 * 
 * Position in Plan:
 * - Infrastructure Service: Abstracts the complexity of the GCS SDK.
 * 
 * Interaction:
 * - Used by: src/actions/register.ts (to upload tickets)
 * - Used by: src/actions/gallery.ts (to generate signed URLs for image uploads)
 * - Config: Requires GOOGLE_APPLICATION_CREDENTIALS or implicit environment auth.
 */

const BUCKET_NAME = process.env.GCS_BUCKET_NAME || 'nejashi-media';

// --- Vercel-Compatible GCS Initialization ---
let storage: Storage;

// Check if the Base64-encoded key is present in environment variables
if (process.env.GCS_SERVICE_ACCOUNT_KEY_BASE64) {
  // Decode the Base64 string back to a JSON string
  const credentialsJson = Buffer.from(
    process.env.GCS_SERVICE_ACCOUNT_KEY_BASE64,
    'base64'
  ).toString('utf-8');
  
  // Parse the JSON string into a credentials object
  const credentials = JSON.parse(credentialsJson);

  // Initialize Storage with the explicit credentials
  storage = new Storage({ credentials });
} else {
  // Fallback for local development or environments with default credentials
  // This uses GOOGLE_APPLICATION_CREDENTIALS env var pointing to a file
  storage = new Storage();
}
// --- End of Initialization ---

/**
 * Generates a Signed URL for direct browser-to-GCS upload.
 * This prevents the server from being a bottleneck for large file uploads.
 * 
 * @param fileName - The name of the file to be uploaded
 * @param fileType - The MIME type (e.g., 'image/jpeg')
 * @returns { uploadUrl, publicUrl }
 */
export async function getSignedUploadUrl(fileName: string, fileType: string) {
  const options = {
    version: 'v4' as const,
    action: 'write' as const,
    expires: Date.now() + 15 * 60 * 1000, // 15 minutes
    contentType: fileType,
  };

  const [url] = await storage
    .bucket(BUCKET_NAME)
    .file(fileName)
    .getSignedUrl(options);

  const publicUrl = `https://storage.googleapis.com/${BUCKET_NAME}/${fileName}`;

  return { uploadUrl: url, publicUrl };
}

/**
 * Uploads a buffer directly to GCS (Server-side upload).
 * Used for generated files like PDF tickets which are created on the server.
 * 
 * @param buffer - The file content
 * @param destination - Path in the bucket (e.g., 'tickets/ticket-123.pdf')
 * @param contentType - MIME type
 * @returns publicUrl
 */
export async function uploadBuffer(buffer: Buffer, destination: string, contentType: string) {
  const file = storage.bucket(BUCKET_NAME).file(destination);

  await file.save(buffer, {
    metadata: { contentType },
    public: true, // Make it publicly accessible (or use signed URLs for privacy)
  });

  return `https://storage.googleapis.com/${BUCKET_NAME}/${destination}`;
}
