import { useState, useEffect, useRef } from "react";
import { ShoppingBag, Utensils, GraduationCap, Wine, ArrowRight, MapPin, BarChart3, Users, ChevronDown, TrendingUp, Globe, Layers } from "lucide-react";

const useIntersect = (threshold = 0.15) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
};

const FadeIn = ({ children, delay = 0 }) => {
  const [ref, visible] = useIntersect();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms, transform 0.9s cubic-bezier(0.16,1,0.3,1) ${delay}ms`
    }}>
      {children}
    </div>
  );
};

// ── BRIGHT JEWEL PALETTE ──────────────────────────────────────────
// Light ivory/parchment base — jewel accents pop against warmth
const C = {
  ink:         "#FBF5E6",   // page base — warm ivory parchment
  inkMid:      "#F3EAD3",   // slightly deeper sections
  inkLight:    "#EDE0C4",   // card backgrounds — warm sand
  saffron:     "#D96B10",   // deepened saffron for contrast on light
  turmeric:    "#B8930A",   // rich turmeric gold
  ruby:        "#B01E24",   // deep ruby red
  emerald:     "#145E46",   // rich forest emerald
  cream:       "#1C1209",   // primary text — near-black warm
  creamDim:    "#6B5335",   // secondary text — warm brown
  saffronGlow: "rgba(217,107,16,0.12)",
  rubyGlow:    "rgba(176,30,36,0.1)",
  emeraldGlow: "rgba(20,94,70,0.1)",
  turmericGlow:"rgba(184,147,10,0.1)",
};

const ff = {
  display: "'Playfair Display', Georgia, serif",
  body:    "'Cormorant Garamond', Georgia, serif",
  ui:      "'Montserrat', sans-serif",
};

export default function TasteLanding() {
  const [scrolled, setScrolled] = useState(false);
  const [activeRevenue, setActiveRevenue] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const revenueStreams = [
    { label:"The Kitchens", pct:45, color:C.saffron,  icon:<Utensils size={16}/>,      desc:"Live Tandoor theater, Chaat bar, flagship sit-down restaurant." },
    { label:"The Market",   pct:35, color:C.turmeric, icon:<ShoppingBag size={16}/>,   desc:"White-labeled pantry staples, single-origin spices, Indian homeware." },
    { label:"The Bar",      pct:12, color:C.ruby,     icon:<Wine size={16}/>,          desc:"Craft Indian spirits, botanical cocktails, premium chai & coffee." },
    { label:"The Lab",      pct:8,  color:C.emerald,  icon:<GraduationCap size={16}/>, desc:"Ticketed masterclasses, corporate events, culinary workshops." },
  ];

  const advantages = [
    { icon:<Layers size={20}/>,     accent:C.saffron,  title:"Vertical Integration", body:"Direct agri-cooperative partnerships ensure provenance and superior margins. Prime Cost target below 60%." },
    { icon:<MapPin size={20}/>,     accent:C.turmeric, title:"Real Estate Synergy",   body:"Positioned as Anchor Tenant, driving significant footfall for favorable lease structures and TI allowances." },
    { icon:<Globe size={20}/>,      accent:C.emerald,  title:"The Eataly Factor",     body:"We own the intellectual space of High-End Indian — a high barrier to entry for any competitor." },
    { icon:<TrendingUp size={20}/>, accent:C.ruby,     title:"Exit Strategy",         body:"Acquisition targets: LVMH, Reliance. Alternative: IPO as global hospitality-retail hybrid in Tier-1 metros." },
  ];

  const metros = ["New York","London","Dubai","Mumbai"];

  const eyebrowStyle = { fontFamily:ff.ui, fontSize:"9px", letterSpacing:"0.4em", textTransform:"uppercase", color:C.saffron, marginBottom:"14px" };
  const titleStyle   = { fontFamily:ff.display, fontSize:"clamp(32px,5vw,50px)", fontWeight:400, lineHeight:1.1, color:C.cream };
  const subStyle     = { fontFamily:ff.body, fontSize:"18px", fontStyle:"italic", color:C.creamDim, maxWidth:"520px", margin:"0 auto", lineHeight:1.75 };
  const rule = (c=C.saffron) => ({ width:"48px", height:"2px", background:`linear-gradient(90deg,${c},rgba(0,0,0,0))`, margin:"18px auto 20px", borderRadius:"1px" });

  return (
    <div style={{ minHeight:"100vh", background:C.ink, color:C.cream, fontFamily:ff.body, overflowX:"hidden" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,700;1,400;1,700&family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Montserrat:wght@200;300;400;500;600;700&display=swap');
        @keyframes heroReveal { from{opacity:0;transform:translateY(32px)} to{opacity:1;transform:translateY(0)} }
        @keyframes bounce     { 0%,100%{transform:translateY(0)} 50%{transform:translateY(9px)} }
        @keyframes slowspin   { from{transform:translate(-50%,-50%) rotate(0deg)} to{transform:translate(-50%,-50%) rotate(360deg)} }
        * { box-sizing:border-box; }
      `}</style>

      {/* ══ NAV ══ */}
      <nav style={{
        position:"fixed", top:0, left:0, right:0, zIndex:100,
        display:"flex", justifyContent:"space-between", alignItems:"center",
        padding:"0 52px", height:"72px",
        background: scrolled ? "rgba(251,245,230,0.97)" : "transparent",
        borderBottom: scrolled ? `1px solid rgba(217,107,16,0.22)` : "1px solid transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
        transition:"all 0.5s ease",
      }}>
        <div style={{ display:"flex", alignItems:"center", gap:"10px", fontFamily:ff.display, fontSize:"22px" }}>
          <span style={{ color:C.saffron, fontWeight:600 }}>taste</span>
          <span style={{ color:"rgba(244,130,30,0.3)" }}>|</span>
          <span style={{ color:C.creamDim, fontStyle:"italic", fontSize:"18px" }}>स्वाद</span>
        </div>
        <ul style={{ display:"flex", gap:"40px", listStyle:"none" }}>
          {["Concept","Economics","Footprint"].map(l => (
            <li key={l}><span style={{ fontFamily:ff.ui, fontSize:"10px", letterSpacing:"0.25em", textTransform:"uppercase", color:C.creamDim, cursor:"pointer" }}>{l}</span></li>
          ))}
        </ul>
        <button style={{ fontFamily:ff.ui, fontSize:"10px", letterSpacing:"0.2em", textTransform:"uppercase", background:"transparent", border:`1px solid ${C.saffron}`, color:C.saffron, padding:"10px 24px", cursor:"pointer" }}>Investor Deck</button>
      </nav>

      {/* ══ HERO ══ */}
      <header style={{ position:"relative", minHeight:"100vh", display:"flex", flexDirection:"column", justifyContent:"center", alignItems:"center", textAlign:"center", padding:"120px 40px 80px", overflow:"hidden" }}>

        {/* Multi-color radial glows */}
        <div style={{ position:"absolute", inset:0, background:`
          radial-gradient(ellipse 65% 50% at 50% 38%, rgba(217,107,16,0.15) 0%, transparent 60%),
          radial-gradient(ellipse 45% 40% at 12% 88%, rgba(176,30,36,0.1) 0%, transparent 55%),
          radial-gradient(ellipse 40% 35% at 88% 15%, rgba(20,94,70,0.09) 0%, transparent 55%),
          radial-gradient(ellipse 35% 30% at 80% 80%, rgba(184,147,10,0.1) 0%, transparent 50%)
        `}}/>

        {/* Dot grid */}
        <div style={{ position:"absolute", inset:0, backgroundImage:`radial-gradient(circle, rgba(217,107,16,0.12) 1px, transparent 1px)`, backgroundSize:"48px 48px" }}/>

        {/* Mandala */}
        <svg style={{ position:"absolute", top:"50%", left:"50%", width:"760px", height:"760px", opacity:0.06, pointerEvents:"none", animation:"slowspin 150s linear infinite" }} viewBox="0 0 760 760">
          {[0,45,90,135].map(a => (
            <g key={a} transform={`rotate(${a} 380 380)`}>
              <circle cx="380" cy="380" r="340" fill="none" stroke={C.saffron} strokeWidth="0.6"/>
              <circle cx="380" cy="380" r="260" fill="none" stroke={C.turmeric} strokeWidth="0.5"/>
              <circle cx="380" cy="380" r="170" fill="none" stroke={C.emerald} strokeWidth="0.5"/>
              <line x1="380" y1="40"  x2="380" y2="720" stroke={C.saffron} strokeWidth="0.4"/>
              <line x1="40"  y1="380" x2="720" y2="380" stroke={C.saffron} strokeWidth="0.4"/>
            </g>
          ))}
          <circle cx="380" cy="380" r="80" fill="none" stroke={C.turmeric} strokeWidth="0.6"/>
        </svg>

        <div style={{ position:"relative", zIndex:5, maxWidth:"900px" }}>

          {/* Eyebrow */}
          <div style={{ animation:"heroReveal 1s cubic-bezier(0.16,1,0.3,1) both" }}>
            <div style={{ fontFamily:ff.ui, fontSize:"10px", letterSpacing:"0.4em", textTransform:"uppercase", color:C.turmeric, marginBottom:"36px", display:"flex", alignItems:"center", gap:"16px", justifyContent:"center" }}>
              <span style={{ width:"52px", height:"1px", background:`linear-gradient(90deg,transparent,${C.turmeric})` }}/>
              The Premier Global Destination for Indian Culinary Heritage
              <span style={{ width:"52px", height:"1px", background:`linear-gradient(90deg,${C.turmeric},transparent)` }}/>
            </div>
          </div>

          {/* Wordmark */}
          <div style={{ animation:"heroReveal 1.1s cubic-bezier(0.16,1,0.3,1) both", animationDelay:"120ms" }}>
            <span style={{
              fontFamily:ff.display, fontSize:"clamp(100px,18vw,200px)", fontWeight:400,
              lineHeight:0.85, letterSpacing:"-0.02em", display:"block",
            background:`linear-gradient(145deg, ${C.turmeric} 0%, ${C.saffron} 45%, ${C.ruby} 100%)`,
              WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text",
            }}>taste</span>
            <div style={{ width:"55%", height:"1px", background:`linear-gradient(90deg,transparent,${C.saffron},${C.ruby},transparent)`, margin:"16px auto", opacity:0.4 }}/>
            <span style={{ fontFamily:ff.display, fontSize:"clamp(28px,5vw,54px)", fontStyle:"italic", fontWeight:400, letterSpacing:"0.12em", color:C.creamDim, opacity:0.7, display:"block", marginBottom:"44px" }}>स्वाद</span>
          </div>

          {/* NEW tagline */}
          <div style={{ animation:"heroReveal 1.1s cubic-bezier(0.16,1,0.3,1) both", animationDelay:"240ms" }}>
            <p style={{ fontFamily:ff.body, fontSize:"clamp(18px,2.4vw,24px)", fontWeight:300, fontStyle:"italic", color:C.creamDim, lineHeight:1.65, maxWidth:"600px", margin:"0 auto 48px" }}>
              One address. Twenty-eight states.<br/>
              <span style={{ color:C.cream, fontStyle:"normal" }}>Experience India.</span>
            </p>
          </div>

          {/* CTA */}
          <div style={{ animation:"heroReveal 1s cubic-bezier(0.16,1,0.3,1) both", animationDelay:"360ms" }}>
            <button style={{
              fontFamily:ff.ui, fontSize:"11px", letterSpacing:"0.22em", textTransform:"uppercase",
              background:C.saffron, color:C.ink, fontWeight:700, padding:"16px 40px",
              border:"none", cursor:"pointer", display:"inline-flex", alignItems:"center", gap:"12px",
              boxShadow:`0 4px 24px rgba(217,107,16,0.4)`,
            }}>
              View Investor Deck <ArrowRight size={14}/>
            </button>
          </div>

          <div style={{ marginTop:"64px" }}>
            <ChevronDown size={18} style={{ color:`rgba(217,107,16,0.5)`, animation:"bounce 2s ease-in-out infinite" }}/>
          </div>
        </div>
      </header>

      {/* ══ STATS BAR ══ */}
      <section style={{ background:C.inkMid, borderTop:`1px solid rgba(217,107,16,0.2)`, borderBottom:`1px solid rgba(217,107,16,0.2)`, padding:"60px 0" }}>
        <div style={{ maxWidth:"900px", margin:"0 auto", padding:"0 40px", display:"grid", gridTemplateColumns:"repeat(3,1fr)" }}>
          {[
            { label:"Square Footage",            value:"25K+", icon:<MapPin size={14}/>,    accent:C.saffron },
            { label:"Global Indian Food Market",  value:"$50B+",icon:<BarChart3 size={14}/>, accent:C.turmeric },
            { label:"Indian States Featured",     value:"28",   icon:<Users size={14}/>,     accent:C.emerald },
          ].map((s,i) => (
            <FadeIn key={i} delay={i*100}>
              <div style={{ textAlign:"center", padding:"0 24px", position:"relative" }}>
                {i < 2 && <div style={{ position:"absolute", right:0, top:"10%", bottom:"10%", width:"1px", background:`linear-gradient(180deg,transparent,${s.accent}55,transparent)` }}/>}
                <div style={{ width:"36px", height:"36px", borderRadius:"50%", border:`1px solid ${s.accent}50`, display:"flex", alignItems:"center", justifyContent:"center", color:s.accent, margin:"0 auto 12px" }}>{s.icon}</div>
                <div style={{ fontFamily:ff.ui, fontSize:"9px", letterSpacing:"0.3em", textTransform:"uppercase", color:C.creamDim, opacity:0.65, marginBottom:"8px" }}>{s.label}</div>
                <div style={{ fontFamily:ff.display, fontSize:"44px", fontWeight:600, lineHeight:1, color:s.accent }}>{s.value}</div>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ══ REVENUE STREAMS ══ */}
      <section style={{ background:C.inkMid, padding:"120px 0" }}>
        <div style={{ maxWidth:"1100px", margin:"0 auto", padding:"0 40px" }}>
          <FadeIn>
            <div style={{ textAlign:"center", marginBottom:"72px" }}>
              <div style={eyebrowStyle}>Revenue Architecture</div>
              <h2 style={titleStyle}>Four Diversified Income Streams</h2>
              <div style={rule()}/>
              <p style={subStyle}>Engineered for resilience and maximum Average Transaction Value.</p>
            </div>
          </FadeIn>

          {/* Interactive stacked bar */}
          <FadeIn delay={100}>
            <div style={{ display:"flex", gap:"3px", height:"72px", marginBottom:"28px", borderRadius:"3px", overflow:"hidden" }}>
              {revenueStreams.map((r,i) => (
                <div key={i} style={{
                  flex:r.pct, background:r.color,
                  opacity: activeRevenue===null || activeRevenue===i ? 1 : 0.22,
                  transition:"opacity 0.3s, flex 0.5s",
                  cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center",
                  boxShadow: activeRevenue===i ? `0 4px 20px ${r.color}55` : "none",
                }}
                  onMouseEnter={() => setActiveRevenue(i)}
                  onMouseLeave={() => setActiveRevenue(null)}
                >
                  <span style={{ fontFamily:ff.display, fontSize:"20px", fontWeight:700, color:"rgba(14,10,7,0.85)" }}>{r.pct}%</span>
                </div>
              ))}
            </div>
          </FadeIn>

          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:"3px", background:`${C.saffron}08` }}>
            {revenueStreams.map((r,i) => (
              <FadeIn key={i} delay={i*80}>
                <div style={{
                  background: activeRevenue===i ? C.inkLight : C.ink,
                  padding:"36px 28px",
                  borderTop:`2px solid ${activeRevenue===i ? r.color : "transparent"}`,
                  transition:"all 0.3s", cursor:"default",
                  boxShadow: activeRevenue===i ? `0 2px 16px ${r.color}22` : "none",
                }}
                  onMouseEnter={() => setActiveRevenue(i)}
                  onMouseLeave={() => setActiveRevenue(null)}
                >
                  <div style={{ color:r.color, marginBottom:"14px" }}>{r.icon}</div>
                  <div style={{ fontFamily:ff.display, fontSize:"17px", fontWeight:500, marginBottom:"10px", color:C.cream }}>{r.label}</div>
                  <div style={{ fontFamily:ff.ui, fontSize:"26px", fontWeight:700, color:r.color, marginBottom:"12px" }}>{r.pct}%</div>
                  <div style={{ fontFamily:ff.body, fontSize:"14px", fontStyle:"italic", color:C.creamDim, lineHeight:1.75 }}>{r.desc}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══ TRI-PILLAR ══ */}
      <section style={{ padding:"120px 0" }}>
        <div style={{ maxWidth:"1100px", margin:"0 auto", padding:"0 40px" }}>
          <FadeIn>
            <div style={{ textAlign:"center", marginBottom:"72px" }}>
              <div style={eyebrowStyle}>The Concept</div>
              <h2 style={titleStyle}>The Tri-Pillar Ecosystem</h2>
              <div style={rule()}/>
              <p style={subStyle}>Bridging the gap between fine dining and artisanal retail.</p>
            </div>
          </FadeIn>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:"3px", background:`${C.saffron}10` }}>
            {[
              { title:"The Market",   icon:<ShoppingBag size={18}/>, accent:C.turmeric, desc:"High-margin, white-labeled pantry staples, single-origin spices, and curated Indian homeware. A provenance-first retail experience." },
              { title:"The Kitchens", icon:<Utensils size={18}/>,    accent:C.saffron,  desc:"Live 'theater' stations for Chaat, Tandoor, and Dosas. A premier sit-down Thali anchor as the culinary flagship." },
              { title:"The Lab",      icon:<GraduationCap size={18}/>,accent:C.emerald, desc:"Ticketed masterclasses and corporate events that drive high-loyalty community engagement and premium margins." },
            ].map((p,i) => (
              <FadeIn key={i} delay={i*120}>
                <div style={{ background:C.inkLight, padding:"52px 40px", position:"relative", borderBottom:`3px solid ${p.accent}` }}>
                  <span style={{ fontFamily:ff.display, fontSize:"80px", fontWeight:700, color:`${p.accent}09`, position:"absolute", top:"8px", right:"24px", lineHeight:1 }}>0{i+1}</span>
                  <div style={{ width:"44px", height:"44px", borderBottom:`2px solid ${p.accent}`, display:"flex", alignItems:"center", justifyContent:"center", color:p.accent, marginBottom:"28px" }}>{p.icon}</div>
                  <div style={{ fontFamily:ff.display, fontSize:"22px", fontWeight:500, marginBottom:"16px", color:C.cream }}>{p.title}</div>
                  <div style={{ fontFamily:ff.body, fontSize:"16px", fontStyle:"italic", color:C.creamDim, lineHeight:1.8 }}>{p.desc}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══ FLOOR PLAN ══ */}
      <section style={{ background:C.inkMid, padding:"120px 0", borderTop:`1px solid rgba(217,107,16,0.15)`, borderBottom:`1px solid rgba(217,107,16,0.15)` }}>
        <div style={{ maxWidth:"1100px", margin:"0 auto", padding:"0 40px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"80px", alignItems:"center" }}>
          <FadeIn>
            <div>
              <div style={eyebrowStyle}>Spatial Design</div>
              <h2 style={{ ...titleStyle, textAlign:"left", marginBottom:"24px" }}>25,000 Sq. Ft.<br/><em>of Discovery</em></h2>
              <div style={{ width:"40px", height:"2px", background:`linear-gradient(90deg,${C.saffron},transparent)`, marginBottom:"28px" }}/>
              <p style={{ fontFamily:ff.body, fontSize:"18px", fontStyle:"italic", color:C.creamDim, lineHeight:1.85, marginBottom:"40px" }}>
                Strategic floor-planning designed to maximize Dwell Time. Our zoning ensures customers flow from the aroma of the Chai bar into high-margin retail zones, concluding with premium dining.
              </p>
              <div style={{ display:"flex", flexDirection:"column", gap:"18px" }}>
                {[
                  ["01",C.saffron, "Spice Apothecary — Interactive single-origin grinding stations"],
                  ["02",C.ruby,    "The Tandoor Pit — 360° glass-enclosed viewing gallery"],
                  ["03",C.emerald, "The Liquid Gold Bar — Curated Indian Whiskies & Craft Gins"],
                ].map(([n,accent,t]) => (
                  <div key={n} style={{ display:"flex", gap:"16px", alignItems:"flex-start" }}>
                    <div style={{ flexShrink:0, width:"28px", height:"28px", border:`1px solid ${accent}55`, display:"flex", alignItems:"center", justifyContent:"center", fontFamily:ff.ui, fontSize:"9px", color:accent }}>{n}</div>
                    <div style={{ fontFamily:ff.body, fontSize:"16px", color:C.creamDim, paddingTop:"4px" }}>{t}</div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(5,1fr)", gridTemplateRows:"repeat(5,1fr)", gap:"4px", aspectRatio:"1", border:`1px solid rgba(244,130,30,0.2)`, padding:"4px" }}>
              <div style={{ gridColumn:"1/3", gridRow:"1/2", background:`${C.turmeric}18`, border:`1px solid ${C.turmeric}44`, display:"flex", alignItems:"center", justifyContent:"center", padding:"6px" }}><span style={{ fontFamily:ff.ui, fontSize:"7px", letterSpacing:"0.14em", textTransform:"uppercase", color:C.turmeric, textAlign:"center" }}>Market North</span></div>
              <div style={{ gridColumn:"3/4", gridRow:"1/2", background:`${C.emerald}14`, border:`1px solid ${C.emerald}30`, display:"flex", alignItems:"center", justifyContent:"center" }}><span style={{ fontFamily:ff.ui, fontSize:"7px", letterSpacing:"0.12em", textTransform:"uppercase", color:C.emerald, opacity:0.8 }}>The Lab</span></div>
              <div style={{ gridColumn:"4/6", gridRow:"1/2", background:`${C.turmeric}18`, border:`1px solid ${C.turmeric}44`, display:"flex", alignItems:"center", justifyContent:"center" }}><span style={{ fontFamily:ff.ui, fontSize:"7px", letterSpacing:"0.14em", textTransform:"uppercase", color:C.turmeric, textAlign:"center" }}>Spice Apothecary</span></div>
              <div style={{ gridColumn:"1/2", gridRow:"2/4", background:`rgba(255,255,255,0.02)`, border:`1px solid rgba(244,130,30,0.08)`, display:"flex", alignItems:"center", justifyContent:"center" }}><span style={{ fontFamily:ff.ui, fontSize:"7px", textTransform:"uppercase", color:C.creamDim, opacity:0.35 }}>Entry</span></div>
              <div style={{ gridColumn:"2/5", gridRow:"2/4", background:`${C.saffron}28`, border:`1px solid ${C.saffron}66`, display:"flex", alignItems:"center", justifyContent:"center", boxShadow:`0 0 32px ${C.saffron}22` }}><span style={{ fontFamily:ff.ui, fontSize:"8px", letterSpacing:"0.18em", textTransform:"uppercase", color:C.saffron, textAlign:"center", fontWeight:600 }}>Central Chaat Island</span></div>
              <div style={{ gridColumn:"5/6", gridRow:"2/3", background:`rgba(255,255,255,0.02)`, border:`1px solid rgba(244,130,30,0.08)`, display:"flex", alignItems:"center", justifyContent:"center" }}><span style={{ fontFamily:ff.ui, fontSize:"7px", textTransform:"uppercase", color:C.creamDim, opacity:0.4 }}>Chai Bar</span></div>
              <div style={{ gridColumn:"5/6", gridRow:"3/4", background:`${C.ruby}22`, border:`1px solid ${C.ruby}44`, display:"flex", alignItems:"center", justifyContent:"center" }}><span style={{ fontFamily:ff.ui, fontSize:"7px", letterSpacing:"0.12em", textTransform:"uppercase", color:C.ruby, fontWeight:600 }}>Bar</span></div>
              <div style={{ gridColumn:"1/3", gridRow:"4/5", background:`rgba(255,255,255,0.02)`, border:`1px solid rgba(244,130,30,0.07)`, display:"flex", alignItems:"center", justifyContent:"center" }}><span style={{ fontFamily:ff.ui, fontSize:"7px", textTransform:"uppercase", color:C.creamDim, opacity:0.35 }}>Market South</span></div>
              <div style={{ gridColumn:"3/5", gridRow:"4/5", background:`${C.ruby}18`, border:`1px solid ${C.ruby}40`, display:"flex", alignItems:"center", justifyContent:"center" }}><span style={{ fontFamily:ff.ui, fontSize:"7px", letterSpacing:"0.14em", textTransform:"uppercase", color:C.ruby }}>Tandoor Pit</span></div>
              <div style={{ gridColumn:"5/6", gridRow:"4/5", background:`rgba(255,255,255,0.02)`, border:`1px solid rgba(244,130,30,0.07)`, display:"flex", alignItems:"center", justifyContent:"center" }}><span style={{ fontFamily:ff.ui, fontSize:"7px", textTransform:"uppercase", color:C.creamDim, opacity:0.35 }}>Retail</span></div>
              <div style={{ gridColumn:"1/6", gridRow:"5/6", background:`${C.emerald}14`, border:`1px solid ${C.emerald}40`, display:"flex", alignItems:"center", justifyContent:"center" }}><span style={{ fontFamily:ff.ui, fontSize:"8px", letterSpacing:"0.28em", textTransform:"uppercase", color:C.emerald, fontWeight:600 }}>Premium Dining Anchor — The Thali Room</span></div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══ MARKET OPPORTUNITY ══ */}
      <section style={{ background:C.inkLight, padding:"120px 0" }}>
        <div style={{ maxWidth:"1100px", margin:"0 auto", padding:"0 40px", display:"grid", gridTemplateColumns:"1fr 1fr", gap:"80px", alignItems:"center" }}>
          <FadeIn>
            <div style={{ display:"flex", flexDirection:"column", gap:"36px" }}>
              {[
                { num:"$50B+", label:"Global Indian Food Market",  color:C.saffron },
                { num:"< 60%", label:"Target Prime Cost",          color:C.turmeric },
                { num:"$600",  label:"Revenue Per Sq. Ft. Target", color:C.emerald },
              ].map((s,i) => (
                <div key={i}>
                  <div style={{ fontFamily:ff.display, fontSize:"clamp(44px,6vw,72px)", fontWeight:600, lineHeight:1, color:s.color }}>{s.num}</div>
                  <div style={{ fontFamily:ff.ui, fontSize:"9px", letterSpacing:"0.3em", textTransform:"uppercase", color:C.creamDim, opacity:0.6, marginTop:"4px" }}>{s.label}</div>
                  {i < 2 && <div style={{ width:"32px", height:"1px", background:`linear-gradient(90deg,${s.color}80,transparent)`, marginTop:"24px" }}/>}
                </div>
              ))}
            </div>
          </FadeIn>
          <FadeIn delay={150}>
            <div>
              <div style={eyebrowStyle}>Market Opportunity</div>
              <h2 style={{ ...titleStyle, textAlign:"left", marginBottom:"24px" }}>The Premium Pivot</h2>
              <div style={{ width:"40px", height:"2px", background:`linear-gradient(90deg,${C.saffron},transparent)`, marginBottom:"28px" }}/>
              <p style={{ fontFamily:ff.body, fontSize:"18px", fontStyle:"italic", color:C.creamDim, lineHeight:1.85, marginBottom:"24px" }}>
                The global Indian food market is undergoing a fundamental transformation. While the South Asian diaspora remains one of the wealthiest demographics globally, it is profoundly underserved.
              </p>
              <p style={{ fontFamily:ff.body, fontSize:"18px", fontStyle:"italic", color:C.creamDim, lineHeight:1.85, marginBottom:"40px" }}>
                Mass-market grocery lacks the prestige for affluent consumers. Fine dining operates in a vacuum, lacking the retail "stickiness" that drives repeat visits. <strong style={{ fontStyle:"normal", color:C.cream }}>taste</strong> captures the Experience Economy gap.
              </p>
              <div style={{ display:"flex", gap:"24px", flexWrap:"wrap" }}>
                {metros.map((m,i) => (
                  <div key={i} style={{ fontFamily:ff.ui, fontSize:"9px", letterSpacing:"0.22em", textTransform:"uppercase", color:i===0?C.saffron:C.creamDim, opacity:i===0?1:0.45, borderBottom:i===0?`1px solid ${C.saffron}`:"1px solid transparent", paddingBottom:"4px" }}>{m}</div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══ COMPETITIVE ADVANTAGES ══ */}
      <section style={{ padding:"120px 0" }}>
        <div style={{ maxWidth:"1100px", margin:"0 auto", padding:"0 40px" }}>
          <FadeIn>
            <div style={{ textAlign:"center", marginBottom:"72px" }}>
              <div style={eyebrowStyle}>Strategic Moat</div>
              <h2 style={titleStyle}>Competitive Advantages</h2>
              <div style={rule()}/>
              <p style={subStyle}>Designed for defensibility in Tier-1 global metros.</p>
            </div>
          </FadeIn>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(2,1fr)", gap:"3px", background:`${C.saffron}08` }}>
            {advantages.map((a,i) => (
              <FadeIn key={i} delay={i*100}>
                <div style={{ background:C.inkLight, padding:"48px 44px", borderLeft:`3px solid ${a.accent}` }}>
                  <div style={{ color:a.accent, marginBottom:"20px" }}>{a.icon}</div>
                  <div style={{ fontFamily:ff.display, fontSize:"22px", fontWeight:500, marginBottom:"14px", color:C.cream }}>{a.title}</div>
                  <div style={{ fontFamily:ff.body, fontSize:"16px", fontStyle:"italic", color:C.creamDim, lineHeight:1.85 }}>{a.body}</div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA BAND ══ */}
      <div style={{ background:`linear-gradient(135deg,${C.inkMid} 0%,${C.inkLight} 100%)`, borderTop:`1px solid rgba(217,107,16,0.3)`, borderBottom:`1px solid rgba(217,107,16,0.3)`, padding:"100px 40px", textAlign:"center", position:"relative", overflow:"hidden" }}>
        <div style={{ position:"absolute", inset:0, background:`radial-gradient(ellipse 60% 60% at 25% 50%,${C.rubyGlow} 0%,transparent 55%),radial-gradient(ellipse 55% 55% at 75% 50%,${C.emeraldGlow} 0%,transparent 55%)`, pointerEvents:"none" }}/>
        <FadeIn>
          <div style={{ position:"relative", zIndex:2 }}>
            <div style={eyebrowStyle}>Investment Opportunity</div>
            <h2 style={{ fontFamily:ff.display, fontSize:"clamp(28px,4vw,46px)", fontWeight:400, marginBottom:"16px", color:C.cream }}>Seeking Strategic Partners</h2>
            <p style={{ fontFamily:ff.body, fontSize:"18px", fontStyle:"italic", color:C.creamDim, maxWidth:"440px", margin:"0 auto 44px", lineHeight:1.75 }}>Designed for acquisition by luxury conglomerates or a global hospitality IPO.</p>
            <button style={{ fontFamily:ff.ui, fontSize:"11px", letterSpacing:"0.25em", textTransform:"uppercase", background:C.saffron, color:"#FBF5E6", fontWeight:700, padding:"18px 52px", border:"none", cursor:"pointer", boxShadow:`0 4px 24px rgba(217,107,16,0.35)` }}>
              Request Full Investor Deck
            </button>
          </div>
        </FadeIn>
      </div>

      {/* ══ FOOTER ══ */}
      <footer style={{ background:"#1C1209", borderTop:`1px solid rgba(217,107,16,0.18)`, padding:"80px 40px 56px", textAlign:"center" }}>
        <div style={{ fontFamily:ff.display, fontSize:"52px", fontWeight:400, background:`linear-gradient(145deg,${C.turmeric},${C.saffron})`, WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent", backgroundClip:"text", marginBottom:"6px" }}>taste</div>
        <div style={{ fontFamily:ff.body, fontSize:"22px", fontStyle:"italic", color:C.saffron, opacity:0.65, marginBottom:"8px" }}>स्वाद</div>
        <div style={{ fontFamily:ff.body, fontSize:"16px", fontStyle:"italic", color:"#C4AD8A", opacity:0.6, marginBottom:"44px" }}>The next evolution of the global food hall.</div>
        <div style={{ display:"flex", justifyContent:"center", alignItems:"center" }}>
          {metros.map((m,i) => (
            <span key={i} style={{ display:"flex", alignItems:"center" }}>
              <span style={{ fontFamily:ff.ui, fontSize:"9px", letterSpacing:"0.3em", textTransform:"uppercase", color:"#C4AD8A", opacity:0.45, padding:"0 20px" }}>{m}</span>
              {i < metros.length-1 && <span style={{ width:"1px", height:"14px", background:`rgba(217,107,16,0.3)` }}/>}
            </span>
          ))}
        </div>
        <div style={{ fontFamily:ff.ui, fontSize:"9px", letterSpacing:"0.2em", color:"#C4AD8A", opacity:0.25, marginTop:"48px" }}>© 2025 taste | स्वाद. All rights reserved. Confidential &amp; Proprietary.</div>
      </footer>

    </div>
  );
}
