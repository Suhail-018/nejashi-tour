# Nejashi Tour - Backend Implementation Walkthrough

This guide details the backend implementation, data flow, and admin dashboard requirements for the Nejashi Tour application.

## 1. System Overview

The backend is built using **Next.js Server Actions**, **Prisma (PostgreSQL)**, **Google Cloud Storage**, and **Twilio**.

### Key Interactions
1.  **User**: Submits registration form -> Receives SMS confirmation.
2.  **System**: Generates PDF ticket -> Uploads to Cloud -> Saves to DB.
3.  **Business**: Receives WhatsApp message with the new ticket.
4.  **Admin**: Views/Manages registrations via Dashboard.

---

## 2. Step-by-Step Implementation Process

### Step 1: Database Schema (`prisma/schema.prisma`)
**Goal**: Define the data structure.
- **Registration Model**: Expanded to include demographics and logistics:
    - `gender`, `dateOfBirth`, `nationality`, `residenceCountry`.
    - `passportNumber`, `roomPreference`, `dietaryNeeds`, `arrivalDate`.
- **GalleryItem Model**: For dynamic content.
- **Action**: Run `npx prisma generate` after changes.

### Step 2: Infrastructure Helpers (`src/lib/`)
**Goal**: Reusable services.
- `prisma.ts`: Database connection.
- `storage.ts`: Google Cloud Storage for files.
- `twilio.ts`: Notification service (WhatsApp & SMS).

### Step 3: Server Actions (`src/actions/`)
**Goal**: Business logic.
- `register.ts`:
    - Validates input (including new logistic fields).
    - Creates DB record.
    - Generates & Uploads Ticket.
    - **Sends WhatsApp to Business** (with ticket).
    - **Sends SMS to User** (confirmation).
- `gallery.ts`: Fetches media for the frontend.

---

## 3. Admin Dashboard Requirements

The Admin Dashboard is a protected area for business owners to manage the tour.

### Recommended Features & Components

1.  **Registration List (Data Table)**
    - **Columns**: Name, Nationality, Package, Room Pref, Arrival, Status.
    - **Actions**:
        - **View Ticket**: Link to the PDF.
        - **Change Status**: Dropdown to change `PENDING` -> `CONFIRMED` -> `CANCELLED`.
        - **Delete**: Remove spam/test entries.

2.  **Logistics Overview**
    - **Hotel Report**: Count of Single vs Double rooms needed.
    - **Arrival Schedule**: List of users arriving on specific dates/times.
    - **Dietary List**: Summary of special food requirements.

3.  **Gallery Manager**
    - **Upload Interface**: Drag & drop for images/videos.
    - **List View**: Edit titles/descriptions (English & Arabic).
    - **Delete**: Remove old content.

### Authentication Strategy
**Question**: Should users have accounts?
**Recommendation**: 
- **For Users**: **No**. Keep it as "Guest Registration". Requiring a password creates friction and lowers conversion rates for one-time events. Users can check their status via their Ticket ID or Email if needed.
- **For Admins**: **Yes, Absolutely**. The Admin Dashboard (`/admin`) must be protected. You can use a simple middleware with a hardcoded password (for MVP) or a library like **NextAuth.js** (recommended for security).

### Interaction Flow (Frontend <-> Backend)

1.  **Fetching Data**:
    - The Admin Page calls a Server Action (e.g., `getAllRegistrations()`) to load data.
    - *Note: You need to create this action in `src/actions/admin.ts`.*

2.  **Updating Status**:
    - Admin clicks "Confirm".
    - Frontend calls `updateRegistrationStatus(id, 'CONFIRMED')`.
    - Backend updates DB and optionally sends another SMS/WhatsApp to the user ("Your spot is confirmed!").

---

## 4. User Action Flow (Detailed)

1.  **Initiation**: User fills out the form at `/registration`.
2.  **Submission**: Form calls `registerUser` (Server Action).
3.  **Processing**:
    - Server validates data.
    - Server creates a "Ticket" (PDF).
    - Server uploads Ticket to Google Cloud.
4.  **Notification**:
    - **Business** gets a WhatsApp message: "New User: [Name]. Ticket: [Link]".
    - **User** gets an SMS: "Thanks for registering. We will contact you."
5.  **Completion**: User sees a "Success" message on the website.

## 5. Configuration Checklist (.env)

Ensure these variables are set for the system to work:

```env
# Database
DATABASE_URL="postgresql://user:password@host:port/db"

# Google Cloud
GOOGLE_APPLICATION_CREDENTIALS="path/to/key.json"
GCS_BUCKET_NAME="nejashi-tour-assets"

# Twilio
TWILIO_ACCOUNT_SID="AC..."
TWILIO_AUTH_TOKEN="..."
TWILIO_WHATSAPP_NUMBER="whatsapp:+14155238886"
TWILIO_SMS_NUMBER="+14155238886" # Optional, defaults to above without 'whatsapp:'
BUSINESS_WHATSAPP_NUMBER="+1234567890" # Where to send the tickets
```
