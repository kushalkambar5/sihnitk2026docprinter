# 🖨️ DocPrinter

<p align="center">
  <img src="public/logo.png" alt="DocPrinter Logo" width="120" height="120" />
</p>

<h3 align="center">Smart Web & Automated Document Printing Management System</h3>

<p align="center">
  DocPrinter is a modern, high-performance web platform designed to streamline document printing, template customization, order management, and automated print dispatch for students, professionals, and print shops.
</p>

---

## 🌟 Key Features

- 📄 **Multi-Format Document Upload & Preview**
  - Native support for **PDF**, **DOCX**, **JPG**, **JPEG**, and **PNG** files.
  - Interactive live document preview with real-time page count calculation and page-by-page inspection.

- ⚙️ **Customizable Print Options**
  - Print Mode: Color vs. Black & White.
  - Page Sides: Single-Sided or Double-Sided (Duplex).
  - Page Range Selection: Print specific page ranges or all pages.
  - Paper Orientation: Portrait or Landscape.
  - Binding Options: Soft Binding, Spiral Binding, Hardcover, or None.
  - Multiple Copies: Dynamic pricing recalculation based on copies and options.

- 🛒 **Cart & Express Checkout**
  - Persistent shopping cart supporting multi-document print jobs in a single order.
  - Real-time cost estimation per page and per finishing option.

- 📜 **Dynamic Document Templates**
  - Pre-designed professional templates for College Assignments, Lab Manuals, Certificates, Resumes, and Reports.
  - Live Word/DOCX editor & fillable form engine with Instant PDF/DOCX generation.

- 🔑 **Secure Order Dispatch & OTP Verification**
  - Unique order tracking IDs with QR Code generation for counter pickup.
  - Secure OTP verification sent to customer email for automated order dispatch.

- 🏬 **Location-Aware Pickup & Shipping**
  - Integrated campus/store pickup points.
  - Shiprocket integration support for door-step shipment delivery.

- 👑 **Admin Dashboard & Printer Automation**
  - Real-time order status lifecycle management (`Pending`, `Processing`, `Printing`, `Ready`, `Completed`, `Cancelled`).
  - Automated printer simulator & health monitoring API (`printer_simulator`).
  - Customizable store details, SEO metadata, pricing tiers, and pickup locations.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Frontend Logic**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Database**: [MongoDB](https://www.mongodb.com/) with [Mongoose ORM](https://mongoosejs.com/)
- **File Processing & Storage**: PDF.js, docx-preview, Mammoth, Cloudinary
- **Authentication**: NextAuth.js & JWT-based Admin Security
- **Payments**: [Razorpay Integration](https://razorpay.com/)
- **Email Dispatch**: Nodemailer with HTML OTP Templates

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
- **Node.js** v18.0 or higher
- **npm** or **yarn** / **pnpm**
- **MongoDB** instance (Local or MongoDB Atlas)

---

### Environment Setup

Create a `.env.local` or `.env` file in the root directory with the following variables:

```env
# Node Environment
NODE_ENV=development

# Base URL
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NEXT_PUBLIC_BASE_URL=http://localhost:3000

# Database
MONGODB_URI=mongodb://127.0.0.1:27017/docprinter

# NextAuth Configuration
NEXTAUTH_SECRET=your_nextauth_secret_key
NEXTAUTH_URL=http://localhost:3000

# Razorpay Credentials (Optional for production payments)
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret
NEXT_PUBLIC_RAZORPAY_KEY_ID=your_razorpay_key_id

# Email SMTP Settings (For OTP Dispatch)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_app_password

# Cloudinary Setup (For document & asset storage)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

### Installation

1. **Clone the Repository**
   ```bash
   git clone https://github.com/your-username/DocPrinter.git
   cd DocPrinter
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Initialize Database & Seed Setup Data**
   ```bash
   npm run setup-admin
   npm run setup-pickup-locations
   npm run setup-pricing
   npm run setup-sample-templates
   ```

4. **Run Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📜 Available NPM Scripts

| Command | Description |
|---|---|
| `npm run dev` | Runs the Next.js development server with Turbopack |
| `npm run build` | Builds the production-ready application bundle |
| `npm run start` | Starts the production server |
| `npm run lint` | Runs ESLint checks across project files |
| `npm run setup-admin` | Seeds initial Admin credentials and Store Info |
| `npm run setup-pickup-locations` | Populates available print shop pickup spots |
| `npm run setup-pricing` | Seeds default printing pricing tiers |
| `npm run setup-sample-templates` | Populates sample document templates |

---

## 📁 Project Structure

```
DocPrinter/
├── public/                  # Public assets (logo.png, favicons, static images)
├── scripts/                 # Database seed & setup utility scripts
├── printer_simulator/       # Automated local printer hardware simulator service
├── src/
│   ├── app/                 # Next.js App Router (Pages & API Routes)
│   │   ├── admin/           # Admin Dashboard & Printer Monitor
│   │   ├── api/             # API Endpoints (Orders, Admin, Payment, OTP)
│   │   ├── cart/            # Cart Management
│   │   ├── my-orders/       # User Order History & Tracking
│   │   ├── order/           # Document Upload & Order Creation Flow
│   │   ├── templates/       # Template Selection & Fillable Generator
│   │   ├── verify-order/    # OTP Dispatch Verification Portal
│   │   └── layout.tsx       # Root Layout with Favicon & SEO Metadata
│   ├── components/          # Reusable UI Components (Navbar, Footer, Previewers)
│   ├── hooks/               # Custom React Hooks (useAuth, useAdminInfo)
│   ├── lib/                 # Service Utilities (MongoDB, SEO, Shiprocket, Emails)
│   └── models/              # Mongoose Database Schemas (Order, AdminInfo, Pricing)
├── package.json
└── README.md
```

---

## 📄 License

This project is licensed under the MIT License.
