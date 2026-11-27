import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/final-cta";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <Navbar />
      <main id="main-content" className="flex-1 bg-aurora-soft">
        {children}
      </main>
      <Footer />
    </div>
  );
}

