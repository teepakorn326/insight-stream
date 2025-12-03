export const metadata = {
    title: 'InsightStream Dashboard',
    description: 'Real-time AI Sentiment Analysis',
  }
  
  export default function RootLayout({ children }) {
    return (
      <html lang="en">
        <head>
          <script src="https://cdn.tailwindcss.com"></script>
        </head>
        <body className="bg-slate-900 text-white min-h-screen">
          {children}
        </body>
      </html>
    )
  }