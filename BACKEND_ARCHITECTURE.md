# Nejashi Tour - Backend Architecture & File Purpose

This document outlines the backend structure implemented for the Nejashi Tour application. The architecture is designed to be modular, scalable, and easy to maintain, leveraging Next.js Server Actions for seamless frontend-backend integration.

## 1. Core Infrastructure (`src/lib/`)

These files provide the foundational services required by the application.

### `src/lib/prisma.ts`
- **Purpose**: Database Connection Singleton.
- **Why**: Next.js hot-reloading can exhaust database connections in development. This file ensures only one instance of the Prisma Client is active.
- **Usage**: Imported by Server Actions to perform DB queries.

### `src/lib/storage.ts`
- **Purpose**: Google Cloud Storage (GCS) Helper.
- **Why**: We need to store user-uploaded files (like PDF tickets) and gallery images. GCS provides scalable, secure object storage.
- **Key Functions**:
  - `uploadBuffer`: Uploads server-generated files (e.g., PDFs).
  - `getSignedUploadUrl`: Allows the frontend to upload large files directly to GCS (bypassing our server to save bandwidth).

### `src/lib/twilio.ts`
- **Purpose**: WhatsApp Notification Service.
- **Why**: To send instant confirmation tickets to users after registration.
- **Key Functions**:
  - `sendWhatsApp`: Sends a formatted message to the user's phone number.

---

## 2. Business Logic (`src/actions/`)

These are **Server Actions**. They run on the server but can be called directly from frontend components. They act as the API layer.

### `src/actions/register.ts`
- **Purpose**: Handles the User Registration Workflow.
- **Flow**:
  1.  **Validation**: Checks form data using `zod`.
  2.  **Database**: Creates a `PENDING` registration record.
  3.  **Ticket Generation**: Creates a PDF ticket (mocked for now).
  4.  **Storage**: Uploads the ticket to GCS.
  5.  **Notification**: Sends the ticket link via WhatsApp.
  6.  **Completion**: Updates DB status to `CONFIRMED`.

### `src/actions/gallery.ts`
- **Purpose**: Manages Gallery Content.
- **Flow**:
  - `getGalleryItems`: Fetches images/videos from the database, supporting filtering by type.
  - `addGalleryItem`: (Admin) Allows adding new content to the gallery.

---

## 3. Database Schema (`prisma/schema.prisma`)

- **Purpose**: Defines the data models.
- **Models**:
  - `Registration`: Stores user details (Name, Email, Phone, Ticket URL).
  - `GalleryItem`: Stores media metadata (URL, Type, Title, Description). Uses `JSON` fields for multilingual support (English/Arabic).

## 4. Next Steps for Integration

1.  **Environment Variables**: Create a `.env` file with the following keys:
    ```env
    DATABASE_URL="postgresql://..."
    GOOGLE_APPLICATION_CREDENTIALS="path/to/key.json"
    GCS_BUCKET_NAME="your-bucket-name"
    TWILIO_ACCOUNT_SID="..."
    TWILIO_AUTH_TOKEN="..."
    TWILIO_WHATSAPP_NUMBER="..."
    ```
2.  **Frontend Connection**:
    - Update `src/app/[locale]/registration/page.tsx` to call `registerUser`.
    - Update `src/app/[locale]/gallery/page.tsx` to call `getGalleryItems`.
