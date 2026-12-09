"use client";

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };

const label = (k: string) => k.replace(/([A-Z])/g, " $1").replace(/^./, (c) => c.toUpperCase());

function emptyLike(sample: Json | undefined): Json {
  if (typeof sample === "string") return "";
  if (typeof sample === "number") return 0;
  if (typeof sample === "boolean") return false;
  if (Array.isArray(sample)) return [];
  if (sample && typeof sample === "object") {
    const o: { [k: string]: Json } = {};
    for (const [k, v] of Object.entries(sample)) o[k] = emptyLike(v);
    return o;
  }
  return "";
}

export function FieldEditor({ value, onChange, name }: { value: Json; onChange: (v: Json) => void; name?: string }) {
  if (typeof value === "string") {
    const long = value.length > 80 || /about|summary|body|description|problem|approach|outcome|subhead|text/i.test(name || "");
    return long ? (
      <textarea className="adm-input adm-textarea" value={value} onChange={(e) => onChange(e.target.value)} rows={Math.min(8, Math.max(3, Math.ceil(value.length / 90)))} />
    ) : (
      <input className="adm-input" value={value} onChange={(e) => onChange(e.target.value)} />
    );
  }
  if (typeof value === "number") {
    return <input className="adm-input" type="number" value={value} onChange={(e) => onChange(Number(e.target.value))} />;
  }
  if (typeof value === "boolean") {
    return (
      <label className="adm-check">
        <input type="checkbox" checked={value} onChange={(e) => onChange(e.target.checked)} /> {value ? "Yes" : "No"}
      </label>
    );
  }
  if (Array.isArray(value)) {
    const move = (i: number, d: number) => {
      const next = [...value];
      const j = i + d;
      if (j < 0 || j >= next.length) return;
      [next[i], next[j]] = [next[j], next[i]];
      onChange(next);
    };
    return (
      <div className="adm-array">
        {value.map((item, i) => (
          <div key={i} className="adm-array-item">
            <div className="adm-array-tools">
              <span className="adm-idx">#{i + 1}</span>
              <button type="button" onClick={() => move(i, -1)} aria-label="Move up">↑</button>
              <button type="button" onClick={() => move(i, 1)} aria-label="Move down">↓</button>
              <button type="button" className="adm-danger" onClick={() => onChange(value.filter((_, j) => j !== i))}>Remove</button>
            </div>
            <FieldEditor value={item} name={name} onChange={(v) => onChange(value.map((x, j) => (j === i ? v : x)))} />
          </div>
        ))}
        <button type="button" className="adm-add" onClick={() => onChange([...value, emptyLike(value[0] ?? "")])}>
          + Add item
        </button>
      </div>
    );
  }
  if (value && typeof value === "object") {
    return (
      <div className="adm-object">
        {Object.entries(value).map(([k, v]) => (
          <div key={k} className="adm-field">
            <span className="adm-label">{label(k)}</span>
            <FieldEditor value={v} name={k} onChange={(nv) => onChange({ ...value, [k]: nv })} />
          </div>
        ))}
      </div>
    );
  }
  return <input className="adm-input" value="" onChange={(e) => onChange(e.target.value)} />;
}

export type { Json };
export { label as prettyLabel };
