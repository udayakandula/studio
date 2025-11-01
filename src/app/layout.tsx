import type {Metadata} from 'next';
import './globals.css';
import {Sidebar, SidebarInset, SidebarProvider} from '@/components/ui/sidebar';
import {Header} from '@/components/layout/header';
import {SidebarNav} from '@/components/layout/sidebar-nav';
import {Toaster} from '@/components/ui/toaster';

export const metadata: Metadata = {
  title: 'CareerCompass',
  description: 'Find your career path',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <SidebarProvider>
          <Sidebar>
            <SidebarNav />
          </Sidebar>
          <SidebarInset>
            <Header />
            <main className="flex-1 p-4 md:p-6 lg:p-8">{children}</main>
          </SidebarInset>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
