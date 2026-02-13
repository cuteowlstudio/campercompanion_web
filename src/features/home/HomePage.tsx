import { MainLayout } from "@/components/layout/MainLayout";

export function HomePage() {
  return (
    <MainLayout>
      <div className="flex flex-col items-center justify-center gap-4 py-20">
        <h2 className="text-4xl font-bold">Welcome to CamperCompanion</h2>
        <p className="text-muted-foreground">
          Your ultimate companion for camping adventures.
        </p>
      </div>
    </MainLayout>
  );
}
