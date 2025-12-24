import type { Metadata } from "next";
import { Geist, Geist_Mono, Lato } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layouts/theme-provider";
import { SidebarProvider } from "ui/sidebar";
import { AppSidebar } from "@/components/layouts/app-sidebar";
import { AppHeader } from "@/components/layouts/app-header";
import { Toaster } from "ui/sonner";
import { HideInDemo } from "@/components/demo-wrapper";
import { DemoModeProvider } from "@/components/demo-mode-provider";
import "./api/mcp/mcp-manager";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const lato = Lato({
  variable: "--font-lato",
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
});

export const metadata: Metadata = {
  title: "t360 Agent",
  description:
    "t360 Agent is a Tower 360 AI assistant that leverages MCP Tools for document, chart, and data workflows.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script src="https://cdn.jsdelivr.net/npm/chart.js"></script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${lato.variable} antialiased`}
      >
        <DemoModeProvider>
          <SidebarProvider>
            <ThemeProvider
              attribute="class"
              defaultTheme="light"
              enableSystem
              disableTransitionOnChange
            >
              <HideInDemo>
                <AppSidebar />
              </HideInDemo>
              <main className="relative w-full flex flex-col h-screen">
                <AppHeader />
                <div className="flex-1 overflow-y-auto">{children}</div>
              </main>
              <Toaster richColors />
            </ThemeProvider>
          </SidebarProvider>
        </DemoModeProvider>
      </body>
    </html>
  );
}
