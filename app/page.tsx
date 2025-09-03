import { ChargebeeForm } from "./components/chargebee-form";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-4xl font-bold text-center mb-8 text-gray-900">
          Chargebee + MSW Integration Test
        </h1>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          This is a minimal Next.js application demonstrating basic Chargebee
          integration with MSW (Mock Service Worker) setup for testing purposes.
        </p>
        <ChargebeeForm />
      </div>
    </main>
  );
}
