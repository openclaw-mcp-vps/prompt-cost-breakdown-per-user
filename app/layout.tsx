import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'PromptCost — Track AI Prompt Costs Per Customer',
  description: 'Monitor AI API usage per user session, calculate profit margins, and get alerts when users exceed cost thresholds. Built for AI SaaS founders.'
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="ab33398d-e991-4c10-bf91-908403310134"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  )
}
