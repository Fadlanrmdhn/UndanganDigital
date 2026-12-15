import React, { Suspense } from "react";
import { InvitationExperience } from "@/components/InvitationExperience";

interface HomePageProps {
  searchParams: Promise<{ to?: string; kepada?: string }>;
}

export default async function HomePage({ searchParams }: HomePageProps) {
  const params = await searchParams;
  const initialGuest = params.to ?? params.kepada;

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-espresso text-gold-light font-serif text-xl tracking-widest">
          Memuat Undangan...
        </div>
      }
    >
      <InvitationExperience initialGuest={initialGuest} />
    </Suspense>
  );
}
