import { Suspense } from "react";
import { Footer } from "@/components/Footer";

function FooterSkeleton() {
  return <footer className="bg-[var(--color-bg)] border-t border-[var(--color-border)] py-14" />;
}

export default function SiteFooter() {
  return (
    <Suspense fallback={<FooterSkeleton />}>
      <Footer />
    </Suspense>
  );
}
