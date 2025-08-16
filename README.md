# Hospital Management System

A modern, full-stack Hospital Management System built with Next.js, React, TypeScript, and PostgreSQL.

## Features

- 🏥 **Dashboard** - Overview of hospital operations
- 👥 **Patient Management** - Add, edit, delete, and view patient records
- 👨‍⚕️ **Doctor Management** - Manage doctor profiles and information
- 📅 **Appointment Scheduling** - Book and manage appointments
- 💰 **Billing System** - Handle patient billing and payments
- 🔐 **Authentication** - Secure login/signup system
- 📱 **Responsive Design** - Works on all devices
- 🌙 **Professional Dark UI** - Modern and clean interface

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js
- **Deployment**: Ready for Vercel/Netlify

## Getting Started

### Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/YOUR_USERNAME/hospital-management-system.git
cd hospital-management-system
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env.local` file in the root directory:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/hmis"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
```

4. Set up the database:
```bash
npx prisma generate
npx prisma migrate dev --name init
```

5. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Database Schema

The application uses the following main entities:
- **Patients** - Patient information and medical records
- **Doctors** - Doctor profiles and specializations
- **Appointments** - Appointment scheduling and management
- **Bills** - Billing and payment tracking

## Authentication

Default login credentials:
- Username: `admin`
- Password: `admin123`

## Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── api/            # API routes
│   ├── dashboard/      # Dashboard page
│   ├── patients/       # Patient management
│   ├── doctors/        # Doctor management
│   ├── appointments/   # Appointment system
│   └── billing/        # Billing system
├── components/         # Reusable components
│   └── ui/            # UI components
├── lib/               # Utility libraries
└── middleware.ts      # Route protection
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please open an issue on GitHub.

---

Built with ❤️ by **UDSPL**