import React, { useEffect, useMemo, useRef, useState } from "react";

const Icon = ({ path, className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={className} style={{verticalAlign:'middle'}}>
    <path d={path} strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const icons = {
  x: "M6 6l12 12M18 6L6 18",
  plus: "M12 5v14M5 12h14",
  info: "M13 16h-2v-4h2m-2-4h.01",
  link: "M10 14l-2 2a3 3 0 104.2 4.2l2-2M14 10l2-2a3 3 0 10-4.2-4.2l-2 2",
  search: "M11 19a8 8 0 100-16 8 8 0 000 16zm10 2l-4.35-4.35",
  chevronRight: "M9 5l7 7-7 7",
  check: "M5 13l4 4L19 7",
  grid: "M3 3h8v8H3V3zm10 0h8v8h-8V3zM3 13h8v8H3v-8zm10 10h8v-8h-8v8z",
  list: "M4 6h16M4 12h16M4 18h16",
};

const Photo = ({ label = "PHOTO", className = "" }) => (
  <div style={{borderRadius:16,overflow:'hidden',background:'linear-gradient(135deg, rgba(14,165,233,0.08), rgba(99,102,241,0.06))'}} className={className}>
    <div style={{padding:24,display:'flex',alignItems:'center',justifyContent:'center',height:'100%'}}>
      <span style={{color:'rgba(255,255,255,0.85)',fontSize:12,letterSpacing:'0.06em'}}>{label}</span>
    </div>
  </div>
);

const SectionTitle = ({ overline, title, subtitle }) => (
  <div style={{textAlign:'center',maxWidth:920,margin:'0 auto 48px'}}>
    {overline && <div style={{fontSize:11,letterSpacing:'0.18em',color:'rgba(255,255,255,0.6)',marginBottom:6}}>{overline}</div>}
    <h2 style={{fontSize:28,fontWeight:800}}>{title}</h2>
    {subtitle && <p style={{marginTop:12,color:'rgba(255,255,255,0.7)'}}>{subtitle}</p>}
  </div>
);

const Badge = ({ children }) => (
  <span style={{display:'inline-flex',alignItems:'center',gap:8,borderRadius:999,background:'rgba(255,255,255,0.06)',padding:'6px 10px',fontSize:12,color:'rgba(255,255,255,0.85)'}}>{children}</span>
);

function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    if (typeof window === "undefined") return initial;
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const raw = localStorage.getItem(key);
      if (raw) setValue(JSON.parse(raw));
    } catch {}
  }, [key]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  }, [key, value]);

  return [value, setValue];
}

const initialShowcase = [
  {
    id: "smarthome",
    title: "スマートホーム",
    summary: "Home Assistant で照明/家電を自動化。省エネ＆快適化。",
    bullets: ["照明/エアコン/テレビの一括制御", "センサー連携で在室/温湿度に応答", "外出先からも操作・監視"],
    links: [{ label: "Home Assistant", url: "https://www.home-assistant.io/" }],
    img: null,
    tag: "自動化",
  },
  {
    id: "robot",
    title: "ロボット / 自律走行",
    summary: "距離/IMU/カメラでマップ作成・追従・障害物回避など。",
    bullets: ["モーター/エンコーダ制御", "SLAM/ライン追従/遠隔操作", "文化祭や競技に最適"],
    links: [{ label: "Raspberry Pi Docs", url: "https://www.raspberrypi.com/documentation/" }],
    img: null,
    tag: "ロボット",
  },
  {
    id: "media",
    title: "メディアセンター / NAS",
    summary: "KodiやSambaで家庭の映像/音楽/写真を一元管理。",
    bullets: ["4K再生/Kodi", "録画サーバー化", "家族共有の写真庫"],
    links: [{ label: "Kodi", url: "https://kodi.tv/" }],
    img: null,
    tag: "サーバー",
  },
];

const Card = ({ item, onOpen }) => (
  <button onClick={() => onOpen(item)} style={{width:'100%',textAlign:'left',background:'transparent',border:'none',padding:0}}>
    <div style={{borderRadius:16,background:'rgba(255,255,255,0.03)',padding:16,boxShadow:'0 4px 14px rgba(2,6,23,0.6)',transition:'transform 260ms, box-shadow 260ms'}} onMouseEnter={(e)=>{e.currentTarget.style.transform='translateY(-6px) scale(1.02)';}} onMouseLeave={(e)=>{e.currentTarget.style.transform='';}}>
      <div style={{overflow:'hidden',borderRadius:12}}>
        <div style={{transition:'transform 500ms'}}>
          <Photo label={item.title} className="h-48" />
        </div>
      </div>
      <div style={{marginTop:12,display:'flex',alignItems:'center',gap:8}}>
        <Badge>{item.tag}</Badge>
        <h3 style={{fontWeight:700}}>{item.title}</h3>
      </div>
      <p style={{marginTop:8,color:'rgba(255,255,255,0.75)'}}>{item.summary}</p>
      <div style={{marginTop:12,display:'inline-flex',alignItems:'center',gap:8,color:'rgba(255,255,255,0.8)'}}>
        <span>くわしく見る</span>
        <Icon path={icons.chevronRight} className="w-4 h-4" />
      </div>
    </div>
  </button>
);

const Modal = ({ open, onClose, item }) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) setVisible(true);
    else {
      const t = setTimeout(() => setVisible(false), 240);
      return () => clearTimeout(t);
    }
  }, [open]);

  if (!visible || !item) return null;

  return (
    <div style={{position:'fixed',inset:0,zIndex:60}}>
      <div style={{position:'absolute',inset:0,background:'rgba(0,0,0,0.6)',transition:'opacity 200ms',opacity: open?1:0}} onClick={onClose} />
      <div ref={ref} style={{position:'absolute',left:'50%',top:'50%',transform:'translate(-50%,-50%)',width:'min(92vw,900px)',maxHeight:'85vh',overflow:'auto',borderRadius:16,background:'#0f1724',padding:20,boxShadow:'0 8px 40px rgba(2,6,23,0.8)',transition:'transform 240ms, opacity 240ms',opacity: open?1:0,transformOrigin:'center'}}>
        <div style={{display:'flex',alignItems:'start',justifyContent:'space-between',gap:12}}>
          <div>
            <div style={{display:'flex',alignItems:'center',gap:8,marginBottom:8}}>
              <Badge>{item.tag}</Badge>
              <h3 style={{fontSize:18,fontWeight:800}}>{item.title}</h3>
            </div>
            <p style={{color:'rgba(255,255,255,0.8)'}}>{item.summary}</p>
          </div>
          <button onClick={onClose} style={{borderRadius:999,padding:8,background:'transparent',border:'none',color:'rgba(255,255,255,0.8)'}}>
            <Icon path={icons.x} className="w-5 h-5" />
          </button>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:16,marginTop:20}}>
          <Photo label={item.title} className="h-56" />
          <div>
            <h4 style={{fontWeight:700,marginBottom:8}}>ポイント</h4>
            <ul style={{color:'rgba(255,255,255,0.8)',fontSize:14,lineHeight:1.5}}>
              {item.bullets?.map((b, i) => <li key={i}>{b}</li>)}
            </ul>
            {item.links?.length > 0 && (
              <div style={{marginTop:12}}>
                <h4 style={{fontWeight:700}}>関連リンク</h4>
                <ul style={{fontSize:14}}>
                  {item.links.map((l, i) => (
                    <li key={i} style={{color:'#7dd3fc'}}>
                      <a href={l.url} target="_blank" rel="noreferrer" style={{display:'inline-flex',alignItems:'center',gap:8}}>
                        <Icon path={icons.link} className="w-4 h-4" /> {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const AddForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [bullets, setBullets] = useState("");
  const [tag, setTag] = useState("");
  const [linkLabel, setLinkLabel] = useState("");
  const [linkUrl, setLinkUrl] = useState("");

  const submit = (e) => {
    e.preventDefault();
    const item = {
      id: `${Date.now()}`,
      title: title || "新しい項目",
      summary: summary || "説明文",
      bullets: bullets
        .split(/\n|・|,/) 
        .map((s) => s.trim())
        .filter(Boolean),
      tag: tag || "NEW",
      links: linkUrl ? [{ label: linkLabel || linkUrl, url: linkUrl }] : [],
      img: null,
    };
    onAdd(item);
    setTitle("");
    setSummary("");
    setBullets("");
    setTag("");
    setLinkLabel("");
    setLinkUrl("");
  };

  return (
    <form onSubmit={submit} style={{borderRadius:16,background:'rgba(255,255,255,0.03)',padding:18}}>
      <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
        <div>
          <label style={{fontSize:12,color:'rgba(255,255,255,0.7)'}}>タイトル</label>
          <input value={title} onChange={(e) => setTitle(e.target.value)} style={{width:'100%',marginTop:6,padding:8,borderRadius:10,background:'#0b1220',border:'1px solid rgba(255,255,255,0.04)',color:'#fff'}} />
        </div>
        <div>
          <label style={{fontSize:12,color:'rgba(255,255,255,0.7)'}}>タグ（例: ロボット/自動化/サーバー）</label>
          <input value={tag} onChange={(e) => setTag(e.target.value)} style={{width:'100%',marginTop:6,padding:8,borderRadius:10,background:'#0b1220',border:'1px solid rgba(255,255,255,0.04)',color:'#fff'}} />
        </div>
        <div style={{gridColumn:'1 / -1'}}>
          <label style={{fontSize:12,color:'rgba(255,255,255,0.7)'}}>概要</label>
          <textarea value={summary} onChange={(e) => setSummary(e.target.value)} rows={2} style={{width:'100%',marginTop:6,padding:8,borderRadius:10,background:'#0b1220',border:'1px solid rgba(255,255,255,0.04)',color:'#fff'}} />
        </div>
        <div style={{gridColumn:'1 / -1'}}>
          <label style={{fontSize:12,color:'rgba(255,255,255,0.7)'}}>ポイント（改行・読点・「・」区切りOK）</label>
          <textarea value={bullets} onChange={(e) => setBullets(e.target.value)} rows={3} style={{width:'100%',marginTop:6,padding:8,borderRadius:10,background:'#0b1220',border:'1px solid rgba(255,255,255,0.04)',color:'#fff'}} />
        </div>
        <div>
          <label style={{fontSize:12,color:'rgba(255,255,255,0.7)'}}>リンク名</label>
          <input value={linkLabel} onChange={(e) => setLinkLabel(e.target.value)} style={{width:'100%',marginTop:6,padding:8,borderRadius:10,background:'#0b1220',border:'1px solid rgba(255,255,255,0.04)',color:'#fff'}} />
        </div>
        <div>
          <label style={{fontSize:12,color:'rgba(255,255,255,0.7)'}}>リンクURL</label>
          <input value={linkUrl} onChange={(e) => setLinkUrl(e.target.value)} style={{width:'100%',marginTop:6,padding:8,borderRadius:10,background:'#0b1220',border:'1px solid rgba(255,255,255,0.04)',color:'#fff'}} placeholder="https://..." />
        </div>
      </div>
      <div style={{marginTop:12}}>
        <button type="submit" style={{display:'inline-flex',alignItems:'center',gap:8,borderRadius:12,background:'#fff',color:'#0b1220',padding:'8px 12px',fontWeight:700}}>追加</button>
      </div>
    </form>
  );
};

export default function RaspberryPiFeatureSite_Interactive() {
  const [query, setQuery] = useState("");
  const [items, setItems] = useLocalStorage("rp-showcase", initialShowcase);
  const [active, setActive] = useState(null);
  const [view, setView] = useState('grid');
  const [cols, setCols] = useState(3);
  const [sort, setSort] = useState('newest');

  const filtered = useMemo(() => {
    if (!query) return items;
    const q = query.toLowerCase();
    return items.filter((i) =>
      [i.title, i.summary, i.tag, ...(i.bullets||[])].join(" ").toLowerCase().includes(q)
    );
  }, [items, query]);

  const features = useMemo(() => [
    { title: "教育・学習", desc: "Python/Scratchで入門。LED/センサーの実験も。" },
    { title: "スマートホーム", desc: "家電連携・省エネ・見守り。" },
    { title: "メディア", desc: "4K再生や写真/音楽管理、録画サーバー。" },
    { title: "ロボット/IoT", desc: "モーター制御や遠隔操作、SLAMにも挑戦。" },
  ], []);

  const sorted = (arr) => {
    const copy = [...arr];
    if (sort === 'title') return copy.sort((a,b)=>a.title.localeCompare(b.title));
    if (sort === 'tag') return copy.sort((a,b)=> (a.tag||'').localeCompare(b.tag||''));
    return copy.sort((a,b)=> Number(b.id) - Number(a.id));
  };

  return (
    <main style={{minHeight:'100vh'}}>
      <div style={{paddingTop:40}} className="container">
        <SectionTitle overline="SHOWCASE" title="写真でみる活用例" subtitle="カードをクリックすると詳細が開きます。" />

        <div style={{display:'flex',alignItems:'center',gap:12,flexWrap:'wrap',marginBottom:18}}>
          <div style={{flex:1,minWidth:220}}>
            <div style={{display:'flex',alignItems:'center',gap:8,background:'rgba(255,255,255,0.03)',padding:10,borderRadius:12}}>
              <Icon path={icons.search} />
              <input value={query} onChange={(e)=>setQuery(e.target.value)} placeholder="検索" style={{flex:1,background:'transparent',border:'none',outline:'none',color:'#fff'}} />
            </div>
          </div>

          <div style={{display:'flex',gap:8,alignItems:'center'}}>
            <div style={{display:'flex',gap:6,background:'rgba(255,255,255,0.03)',padding:8,borderRadius:12}}>
              <button onClick={()=>setView('grid')} style={{background:view==='grid'?'rgba(255,255,255,0.06)':'transparent',padding:8,borderRadius:8}} aria-label="grid"><Icon path={icons.grid} /></button>
              <button onClick={()=>setView('list')} style={{background:view==='list'?'rgba(255,255,255,0.06)':'transparent',padding:8,borderRadius:8}} aria-label="list"><Icon path={icons.list} /></button>
            </div>

            <div style={{display:'flex',gap:6,alignItems:'center',background:'rgba(255,255,255,0.03)',padding:'8px 10px',borderRadius:12}}>
              <label style={{fontSize:12,color:'rgba(255,255,255,0.7)'}}>Columns</label>
              <select value={cols} onChange={(e)=>setCols(Number(e.target.value))} style={{background:'transparent',color:'#fff',border:'none',outline:'none'}}>
                <option value={1}>1</option>
                <option value={2}>2</option>
                <option value={3}>3</option>
                <option value={4}>4</option>
              </select>
            </div>

            <div style={{display:'flex',gap:6,alignItems:'center',background:'rgba(255,255,255,0.03)',padding:'8px 10px',borderRadius:12}}>
              <label style={{fontSize:12,color:'rgba(255,255,255,0.7)'}}>Sort</label>
              <select value={sort} onChange={(e)=>setSort(e.target.value)} style={{background:'transparent',color:'#fff',border:'none',outline:'none'}}>
                <option value="newest">Newest</option>
                <option value="title">Title</option>
                <option value="tag">Tag</option>
              </select>
            </div>
          </div>
        </div>

        <div style={{display:'grid',gap:18,gridTemplateColumns: view==='list' ? '1fr' : `repeat(${cols}, minmax(0, 1fr))`}}>
          {sorted(filtered).map((item, idx)=> (
            <div key={item.id} className="animate-fade-in" style={{animationDelay:`${Math.min(idx*40,400)}ms`}}>
              <Card item={item} onOpen={setActive} />
            </div>
          ))}

          {filtered.length===0 && <div style={{color:'rgba(255,255,255,0.7)'}}>該当する事例がありません。</div>}
        </div>

      </div>

      <Modal open={!!active} onClose={()=>setActive(null)} item={active} />

      <footer style={{marginTop:40,padding:'30px 0',borderTop:'1px solid rgba(255,255,255,0.04)'}}>
        <div className="container" style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <div style={{color:'rgba(255,255,255,0.6)'}}>© {new Date().getFullYear()} Raspberry Pi 特集サイト</div>
          <div style={{color:'rgba(255,255,255,0.6)'}}><a href="#top">トップへ戻る</a></div>
        </div>
      </footer>
    </main>
  );
}
