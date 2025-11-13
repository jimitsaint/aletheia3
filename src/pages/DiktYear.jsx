import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import JimiLayout from "../components/JimiLayout.jsx";

export default function DiktYear() {
  const { year } = useParams();
  const [dikter, setDikter] = useState([]);
  const [selectedSlug, setSelectedSlug] = useState(null);
  const [content, setContent] = useState("");
  const [loadingList, setLoadingList] = useState(true);
  const [loadingDikt, setLoadingDikt] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoadingList(true);

    fetch(`/dikter/${year}/index.json`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Kunde inte ladda dikterna.");
        }
        return res.json();
      })
      .then((data) => {
        setDikter(data);
        if (data.length > 0) setSelectedSlug(data[0].slug);
        setLoadingList(false);
      })
      .catch(() => {
        setError("Kunde inte ladda dikterna.");
        setLoadingList(false);
      });
  }, [year]);

  useEffect(() => {
    if (!selectedSlug) return;

    setLoadingDikt(true);

    fetch(`/dikter/${year}/${selectedSlug}.md`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Kunde inte ladda dikten.");
        }
        return res.text();
      })
      .then((text) => {
        setContent(text);
        setLoadingDikt(false);
      })
      .catch(() => {
        setError("Kunde inte ladda dikten.");
        setLoadingDikt(false);
      });
  }, [year, selectedSlug]);

  let title = "";
  let body = content;

  if (content) {
    const lines = content.split("\n");
    if (lines[0].startsWith("# ")) {
      title = lines[0].slice(2).trim();
      body = lines.slice(1).join("\n").trim();
    }
  }

  return (
    <JimiLayout title={year}>
      {error && <p className="text-red-400 mb-4">{error}</p>}

      <div className="grid md:grid-cols-[200px,1fr] gap-8">
        <div>
          <h2 className="text-xl font-semibold mb-4">Dikter</h2>
          <ul className="space-y-2">
            {dikter.map((dikt) => (
              <li key={dikt.slug}>
                <button
                  onClick={() => setSelectedSlug(dikt.slug)}
                  className={`w-full text-left px-3 py-2 rounded border border-zinc-700 hover:bg-zinc-900 ${
                    selectedSlug === dikt.slug ? "bg-zinc-900" : ""
                  }`}
                >
                  {dikt.title}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          {loadingDikt && <p>Laddar dikt…</p>}

          {!loadingDikt && content && (
            <>
              <h1 className="text-2xl font-bold mb-4">{title}</h1>
              <pre className="whitespace-pre-wrap leading-relaxed font-sans">
                {body}
              </pre>
            </>
          )}

          {!loadingDikt && !content && !error && (
            <p>Välj en dikt i listan.</p>
          )}
        </div>
      </div>
    </JimiLayout>
  );
}
