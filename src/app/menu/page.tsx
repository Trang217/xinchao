import { Suspense } from "react";
import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";
import { MenuPageClient } from "@/components/menu/MenuPageClient";
import "./menu.css";
import { dehydrate, HydrationBoundary, QueryClient } from "@tanstack/react-query";
import { createCategoriesQueryOptions } from "@/queries/category-query-options";
import AddButtonFromAdmin from "@/components/common/AddButtonFromAdmin";
import { createMenuQueryOptions } from "@/queries/menu-query-options";

export default async function MenuPage() {
  const queryClient = new QueryClient();
  await Promise.all([
    queryClient.query(createCategoriesQueryOptions()),
    queryClient.query(createMenuQueryOptions())]
  );
 
  const dehydratedState = dehydrate(queryClient);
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
        <HydrationBoundary state={dehydratedState}>
          <MenuPageClient adminAction={<Suspense fallback={null}><AddButtonFromAdmin title="Add Menu" /></Suspense>} />
        </HydrationBoundary>
      </main>
      <Footer />
    </>
  );
}
