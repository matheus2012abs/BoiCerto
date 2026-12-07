import "./globals.css";
import { AppSidebar } from "@/components/app-sidebar";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className="bg-[#f5f7f5] text-slate-800">
        <AppSidebar />
        <main className="min-h-screen lg:pl-64">{children}</main>
      </body>
    </html>
  );
}
