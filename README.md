# SLG Thangangal Website

Production-ready Next.js website for the SLG Thangangal investment scheme management system.

## Features

### Public Website
- Landing page with company information
- About page
- Services page (displays active investment schemes)
- Contact page with form submission (leads table)
- Login page for staff and administrators

### Office Staff Interface
- Dashboard with today's overview
- Customer management (CRUD operations)
- Scheme enrollment for customers
- Route management
- Customer-to-staff assignments
- Transaction monitoring and manual payment entry
- Withdrawal approval and processing

### Administrator Interface
- Financial dashboard with complete overview
- Financial data access (inflow/outflow tracking)
- Staff account management
- Scheme management
- Market rates management
- Basic reports (daily/weekly/monthly collections, staff performance, etc.)

## Tech Stack

- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript 5.0+
- **State Management:** React Query v5+
- **UI Components:** shadcn/ui (Radix UI)
- **Styling:** Tailwind CSS 3.4+
- **Icons:** Lucide React
- **Authentication:** Supabase Auth
- **Database:** Supabase PostgreSQL with RLS policies
- **Deployment:** Vercel (recommended)

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.local.example` to `.env.local` and fill in your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
   ```

3. **Run database migrations:**
   Execute the migration file `supabase/migrations/add_routes_and_leads_tables.sql` in your Supabase SQL editor to create the `routes` and `leads` tables.

4. **Run development server:**
   ```bash
   npm run dev
   ```

5. **Build for production:**
   ```bash
   npm run build
   npm start
   ```

## Database Requirements

The website requires the following database tables (already defined in the main schema):
- `profiles` - User authentication and roles
- `customers` - Customer KYC details
- `staff_metadata` - Staff account information
- `schemes` - Investment scheme definitions
- `user_schemes` - Customer enrollments
- `payments` - Immutable payment records
- `withdrawals` - Withdrawal requests
- `market_rates` - Daily gold/silver rates
- `staff_assignments` - Customer-to-staff assignments
- `routes` - Geographic territories (created via migration)
- `leads` - Public website form submissions (created via migration)

## Security

- All authorization enforced via PostgreSQL RLS policies
- Payment immutability enforced by database triggers
- Role-based access control (admin, office staff, customer)
- Authentication via Supabase Auth

## Project Structure

```
website/
├── app/                    # Next.js App Router pages
│   ├── (public pages)
│   ├── office/            # Office staff interface
│   └── admin/             # Administrator interface
├── components/            # React components
│   ├── layouts/          # Layout components
│   └── ui/               # shadcn/ui components
├── lib/                   # Utilities and helpers
│   ├── supabase/         # Supabase client setup
│   ├── auth.ts           # Authentication helpers
│   └── types/            # TypeScript type definitions
└── supabase/
    └── migrations/       # Database migrations
```

## Key Features

### Database-First Security
All authorization is enforced at the database level via RLS policies. The website cannot bypass these policies.

### Payment Immutability
Payments are append-only. Reversals are implemented as new payment records with `is_reversal=true`.

### Website as Control Plane
Only the website can:
- Create customers
- Enroll customers in schemes
- Manage routes
- Assign customers to staff
- Update market rates
- Approve withdrawals
- Manage staff accounts

## Deployment

Deploy to Vercel:
1. Connect your GitHub repository
2. Set environment variables in Vercel dashboard
3. Deploy

The website will automatically build and deploy on every push to the main branch.

## Support

For issues or questions, refer to the main project documentation in `Website_PDR_v1.0.md`.

