import { Suspense } from "react";
import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";
import { MenuPageClient } from "@/components/menu/MenuPageClient";
import "./menu.css";

export default function MenuPage() {
  return (
    <>
      <Suspense
        fallback={
          <div className="h-22 bg-background" aria-hidden="true" />
        }
      >
        <Header />
      </Suspense>
      <main>
        <MenuPageClient />
      </main>
      <Footer />
    </>
  );
}
