import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'DentalCare Clinics',
  description: 'Premium Dental Appointment Management System',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <main className="container animate-fade-in-up">
          {children}
        </main>
      </body>
    </html>
  );
}
