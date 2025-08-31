import { useState } from "react";
import NameInfoForm from "./components/NameInfoForm";
import NameInfoResult from "./components/NameInfoResult";
import { fetchNameInfo } from "./api/nameInfoApi";
import type { NameInfo } from "./models/NameInfo";

export default function App() {
  const [result, setResult] = useState<NameInfo | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSearch = async (name: string) => {
    setError(null);
    setLoading(true);
    try {
      const data = await fetchNameInfo(name);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch name info. Please try again.");
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Name Info Lookup</h1>
      <NameInfoForm onSearch={handleSearch} />
      {loading && <p className="p-2 text-blue-600">Loading...</p>}
      {error && <p className="p-2 text-red-600">{error}</p>}
      <NameInfoResult result={result} />
    </div>
  );
}
