import { useState } from "react";
import { ZipSearchForm } from "@/components/ZipSearchForm";
import { ZipResultCard } from "@/components/ZipResultCard";
import { ZipError } from "@/components/ZipError";
import { searchZip } from "@/services/api";
import type { SearchResponse } from "@/types/api";

const Index = () => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SearchResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (query: string) => {
    setLoading(true);
    setError(null);
    setResult(null);
    try {
      const data = await searchZip(query);
      setResult(data);
    } catch (e: any) {
      setError(e?.payload?.message || e?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen">
      <section className="container mx-auto py-16">
        <header className="text-center max-w-3xl mx-auto mb-10">
          <h1 className="text-4xl sm:text-5xl font-bold leading-tight">
            Find postal/ZIP code for any place worldwide
          </h1>
          <p className="text-muted-foreground mt-3">
            Enter an address, place name, or coordinates. We return the ZIP code, state, country, continent, and a map image.
          </p>
        </header>

        <ZipSearchForm onSubmit={handleSearch} loading={loading} />

        <div className="mt-10 max-w-4xl mx-auto space-y-6">
          {error && <ZipError message={error} />}
          {result && <ZipResultCard result={result} />}
        </div>

        <aside className="text-center text-xs text-muted-foreground mt-8">
          We only use your query to fetch public location data. We do not store personal data by default.
        </aside>
      </section>
    </main>
  );
};

export default Index;
