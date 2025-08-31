import type { NameInfo } from "../models/NameInfo";

interface Props {
  result: NameInfo | null;
}

export default function NameInfoResult({ result }: Props) {
  if (!result) return <p className="p-4 text-gray-500">No result yet</p>;

  return (
    <div className="p-4 border rounded mt-2">
      <h2 className="font-bold text-lg">Result</h2>
      <p>Name: {result.name}</p>
      {result.age && <p>Age: {result.age}</p>}
      {result.gender && <p>Gender: {result.gender}</p>}

      <ul>
        {result.nationalities?.map((nat, idx) => (
            <li key={idx}>
            {nat.country} – {(nat.probability * 100).toFixed(2)}%
            </li>
        ))}
        </ul>
    </div>
  );
}
