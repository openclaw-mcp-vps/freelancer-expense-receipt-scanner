import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ReceiptScan — Freelancer Expense Tracker',
  description: 'Scan receipts, categorize business expenses, and automate tax deductions for freelancers and independent contractors.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="17ab8271-cb7d-4ef2-bb37-52ce8cd2dec9"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
