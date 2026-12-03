import { useState } from "react";
import { ExternalLink, Globe, Loader2, Search } from "lucide-react";

interface GroundingSource {
  title: string;
  uri: string;
}

export function SearchGroundingWidget({
  domain,
  title,
  subtitle,
  suggestions,
  containerClass = "bg-white/5 border border-white/15 text-white",
  buttonClass = "bg-white text-black",
  accentTextClass = "text-amber-400",
}: {
  domain: "gold" | "digital" | "pharmacy" | "beauty" | "cafe" | "cosmetics";
  title: string;
  subtitle: string;
  suggestions: string[];
  containerClass?: string;
  buttonClass?: string;
  accentTextClass?: string;
}) {
  const [query, setQuery] = useState(suggestions[0] ?? "");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string>("");
  const [sources, setSources] = useState<GroundingSource[]>([]);
  const [error, setError] = useState<string>("");

  const runSearch = async (textToSearch: string) => {
    const q = textToSearch.trim();
    if (!q) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/grounding", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: q, domain }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "دریافت اطلاعات زنده با خطا مواجه شد.");
        setResult("");
        setSources([]);
      } else {
        setResult(data.text || "");
        setSources(Array.isArray(data.sources) ? data.sources : []);
      }
    } catch {
      setError("خطا در برقراری ارتباط با سرور جستجوی زنده.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`rounded-3xl p-5 md:p-7 ${containerClass}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <Globe className={`w-4 h-4 ${accentTextClass}`} />
            <h4 className="font-bold text-base md:text-lg">{title}</h4>
          </div>
          <p className="text-xs opacity-75 mt-1">{subtitle}</p>
        </div>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          runSearch(query);
        }}
        className="flex flex-col sm:flex-row gap-2.5"
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 absolute right-3.5 top-1/2 -translate-y-1/2 opacity-50" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="عبارت مورد نظر را جستجو کنید..."
            className="w-full h-11 pr-10 pl-4 rounded-xl bg-black/10 border border-current/20 text-sm focus:outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className={`h-11 px-5 rounded-xl font-bold text-xs md:text-sm inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 disabled:opacity-60 ${buttonClass}`}
        >
          {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
          <span>{loading ? "در حال جستجو..." : "استعلام زنده از وب"}</span>
        </button>
      </form>

      <div className="flex flex-wrap gap-2 mt-3">
        {suggestions.map((sug) => (
          <button
            key={sug}
            type="button"
            onClick={() => {
              setQuery(sug);
              runSearch(sug);
            }}
            className="text-[11px] px-3 py-1.5 rounded-lg border border-current/15 hover:border-current/40 transition-colors"
          >
            {sug}
          </button>
        ))}
      </div>

      {error ? (
        <div className="mt-4 p-3.5 rounded-xl border border-rose-500/40 bg-rose-500/10 text-xs leading-relaxed">
          {error}
        </div>
      ) : null}

      {result ? (
        <div className="mt-4 p-4 rounded-2xl border border-current/15 bg-black/10 space-y-3">
          <p className="text-sm leading-relaxed whitespace-pre-line">{result}</p>
          {sources.length > 0 ? (
            <div className="pt-2 border-t border-current/10 flex flex-wrap gap-3">
              <span className="text-[11px] opacity-70">منابع معتبر:</span>
              {sources.slice(0, 4).map((src, idx) => (
                <a
                  key={`${src.uri}-${idx}`}
                  href={src.uri}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center gap-1 text-[11px] underline underline-offset-4 ${accentTextClass}`}
                >
                  <span className="max-w-[180px] truncate">{src.title}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              ))}
            </div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
