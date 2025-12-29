# GCS Ticket Setup

This guide details the changes made to enable Google Cloud Storage (GCS) for PDF tickets.

## 1. Backend Setup (Next.js API Route)

### New API Route
A new API route `POST /api/upload` has been created in `src/app/api/upload/route.ts`.
It accepts a PDF file and uploads it to the configured GCS bucket using the `@google-cloud/storage` library.

### Configuration
1.  Ensure `gcs-key.json` is present in the root of the `nejashi-tour` directory.
2.  Set the `GCS_BUCKET_NAME` environment variable in `.env` (or it defaults to `nejashi-tour-assets`).

```env
GCS_BUCKET_NAME=your-gcs-bucket-name
```

### Dependencies
`@google-cloud/storage` has been installed.

## 2. Frontend Setup (Next.js)

### PDF Ticket Upload
The `RegistrationClient.tsx` component has been updated to:
1. Generate the PDF ticket client-side.
2. Automatically upload it to the internal API route (`/api/upload`).
3. Provide a link to the uploaded ticket.
4. Save a local copy for the user.

### Image Hosting
Public images continue to be hosted locally in the `public/` folder. No changes are required for image hosting.


## 3. Running the Project

1. **Start the Frontend:**
   ```bash
   cd nejashi-tour
   npm run dev
   ```
   (No separate Python backend is needed for ticket uploads anymore).

## 4. Verification
1. Go to the registration page and complete a booking.
2. On the confirmation page, click "Download Ticket".
3. Verify that the button shows "Saving Ticket..." and then displays a "View Online Ticket" link.
4. Check your GCS bucket to see the uploaded PDF.
