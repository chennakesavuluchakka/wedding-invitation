import { useEffect, useState } from "react";

const css = `
.photo-grid{display:flex;gap:14px;max-width:1200px;margin:0 auto}
.photo-grid__column{flex:1;min-width:0;display:flex;flex-direction:column;justify-content:center;gap:14px}
.photo-grid img{display:block;width:100%;height:auto;cursor:zoom-in}
@media (max-width:800px){.photo-grid,.photo-grid__column{gap:10px}}
`;

export default function PhotoGrid({ photos, onOpen }: { photos: string[]; onOpen: (index: number) => void }) {
  const [mobile, setMobile] = useState(() => window.matchMedia("(max-width: 800px)").matches);
  useEffect(() => {
    const query = window.matchMedia("(max-width: 800px)");
    const update = () => setMobile(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // Which photos go in each column (positions in the photos list)
  const columns = mobile ? [[0, 1, 2], [3, 4]] : [[0, 1], [2], [3, 4]];

  return (
    <div className="photo-grid" data-reveal>
      <style>{css}</style>
      {columns.map((column, c) => (
        <div className="photo-grid__column" key={c}>
          {column.filter((i) => photos[i]).map((i) => (
            <img key={photos[i]} src={photos[i]} alt={`Wedding memory ${i + 1}`} loading="lazy"
              role="button" tabIndex={0} onClick={() => onOpen(i)} onKeyDown={(e) => e.key === "Enter" && onOpen(i)} />
          ))}
        </div>
      ))}
    </div>
  );
}
