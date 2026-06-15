// Grafo.scenes.jsx — cinematic 62s scope-&-impact film, "titaniumorphism" look.
// Mounted inside <Stage> (from animations.jsx). All animation primitives are read
// off `window` at RENDER time (never module-eval time) so load order is safe.

// ── Look tokens ──────────────────────────────────────────────────────────────
const METAL    = 'linear-gradient(143deg,#f2f5f8 0%,#c2cbd3 24%,#646d75 50%,#9ba5ad 70%,#e6ecf1 100%)';
const METAL_V  = 'linear-gradient(180deg,#eef3f7 0%,#aab4bd 40%,#5c656d 60%,#dde4ea 100%)';
const ACCENT   = '#5fa8e6';
const ACCENT_HI= '#9ed0ff';
const STEEL    = '#9fb4c9';
const STEEL_DIM= '#6f7c89';
const RISK      = '#e0915a';
const RISK_HOT  = '#d96a52';
const INK       = '#eef2f6';
const FONT_D = "'Sora',system-ui,sans-serif";
const FONT_B = "'Manrope',system-ui,sans-serif";
const FONT_M = "'JetBrains Mono',ui-monospace,monospace";

// ── tiny helpers (window read at call time) ──────────────────────────────────
function clampN(v,a,b){ return Math.max(a,Math.min(b,v)); }
function easeOutCubic(t){ return 1-Math.pow(1-t,3); }
function easeOutBack(t){ const c1=1.70158,c3=c1+1; return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2); }
function easeInOut(t){ return t<0.5?4*t*t*t:(t-1)*(2*t-2)*(2*t-2)+1; }

// reveal style from local time
function rev(lt,start,dur=0.7,dist=20,ease=easeOutCubic){
  const e = ease(clampN((lt-start)/dur,0,1));
  return { opacity:e, transform:`translateY(${(1-e)*dist}px)` };
}
function fadeAt(lt,start,dur=0.6){ return easeOutCubic(clampN((lt-start)/dur,0,1)); }
function sceneFade(lt,dur,inD=0.7,outD=0.85){
  return Math.min(easeOutCubic(clampN(lt/inD,0,1)), easeInOut(clampN((dur-lt)/outD,0,1)));
}

// ── styled text spans ─────────────────────────────────────────────────────────
const metalText = (extra={}) => ({
  background:METAL, WebkitBackgroundClip:'text', backgroundClip:'text',
  WebkitTextFillColor:'transparent', color:'transparent', ...extra,
});
function Accent({children}){ return <span style={{color:ACCENT,textShadow:`0 0 22px rgba(95,168,230,0.45)`}}>{children}</span>; }
function Metal({children}){ return <span style={metalText()}>{children}</span>; }
function Risk({children}){ return <span style={{color:RISK}}>{children}</span>; }

function Kicker({children,style}){
  return <div style={{fontFamily:FONT_M,fontSize:19,letterSpacing:'0.46em',
    textTransform:'uppercase',color:STEEL,...style}}>{children}</div>;
}
function Center({top,w=1480,children,style={}}){
  const {transform,...rest}=style;
  return <div style={{position:'absolute',left:'50%',top,width:w,textAlign:'center',
    ...rest, transform:`translateX(-50%) ${transform||''}`}}>{children}</div>;
}

// ── graph primitives ──────────────────────────────────────────────────────────
function MetalNode({x,y,r=58,accent=ACCENT,glow=0,enter=1,dim=false,dead=false}){
  const s = 0.55+0.45*enter;
  const acc = dead?STEEL_DIM:accent;
  return (
    <div style={{position:'absolute',left:x,top:y,transform:`translate(-50%,-50%) scale(${s})`,
      opacity:(dim?0.45:1)*enter, width:r*2,height:r*2,borderRadius:'50%',
      background:METAL, padding:Math.max(2,r*0.05),
      filter: dead?'grayscale(1) brightness(0.7)':'none',
      boxShadow:`0 14px 38px rgba(0,0,0,0.55), inset 0 2px 2px rgba(255,255,255,0.75), inset 0 -4px 7px rgba(0,0,0,0.42), 0 0 ${glow*52}px rgba(124,180,255,${glow*0.85})`}}>
      <div style={{width:'100%',height:'100%',borderRadius:'50%',
        background:'radial-gradient(circle at 36% 28%, rgba(255,255,255,0.18), rgba(15,19,25,0.97) 72%)',
        border:'1px solid rgba(255,255,255,0.10)',display:'flex',alignItems:'center',justifyContent:'center'}}>
        <div style={{width:r*0.46,height:r*0.46,borderRadius:'50%',background:acc,opacity:0.9,
          boxShadow:`0 0 ${9+glow*26}px ${acc}`}}/>
      </div>
    </div>
  );
}
function Edge({x1,y1,x2,y2,p=1,color=ACCENT,width=3,glow=true,pulse=null,dash=false}){
  const L = Math.hypot(x2-x1,y2-y1);
  const pp = clampN(p,0,1);
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={width} strokeLinecap="round"
        strokeDasharray={dash?'2 9':L} strokeDashoffset={dash?0:L*(1-pp)}
        style={glow?{filter:`drop-shadow(0 0 7px ${color})`}:undefined}/>
      {pulse!=null && pp>=0.999 &&
        <circle cx={x1+(x2-x1)*pulse} cy={y1+(y2-y1)*pulse} r="6.5" fill="#fff"
          style={{filter:`drop-shadow(0 0 9px ${color})`}}/>}
    </g>
  );
}
function NodeLabel({x,y,title,sub,enter=1,color=INK}){
  const {transform,opacity}=rev(enter,0,1,14);
  return (
    <div style={{position:'absolute',left:x,top:y,transform:`translateX(-50%) ${transform}`,opacity,
      width:300,textAlign:'center'}}>
      <div style={{fontFamily:FONT_D,fontWeight:600,fontSize:25,color}}>{title}</div>
      {sub && <div style={{marginTop:5,fontFamily:FONT_B,fontSize:16,color:STEEL,lineHeight:1.25}}>{sub}</div>}
    </div>
  );
}

// ── ambient drifting graph (whole film) ──────────────────────────────────────
const AMB = [
  [180,180],[470,120],[760,250],[300,470],[600,520],[120,720],[430,820],[760,760],
  [1150,160],[1480,250],[1780,150],[1300,470],[1640,560],[1180,760],[1520,820],[1820,720],
  [960,420],[960,900],
];
const AMB_E = [[0,1],[1,2],[0,3],[3,4],[2,4],[3,5],[5,6],[4,6],[6,7],[2,7],[8,9],[9,10],[8,11],
  [11,12],[9,12],[12,15],[11,13],[13,14],[14,15],[13,7]/*bridge*/,[16,2],[16,11],[16,4],[16,12],
  [17,6],[17,13],[17,4],[17,12]];
function AmbientGraph({t,opacity=0.15}){
  const pts = AMB.map(([x,y],i)=>({x:x+Math.sin(t*0.18+i*1.3)*16, y:y+Math.cos(t*0.15+i*0.9)*14}));
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080"
      style={{position:'absolute',inset:0,opacity}}>
      {AMB_E.map(([a,b],i)=>(
        <line key={i} x1={pts[a].x} y1={pts[a].y} x2={pts[b].x} y2={pts[b].y}
          stroke={STEEL} strokeWidth="1"/>
      ))}
      {pts.map((p,i)=>(<circle key={i} cx={p.x} cy={p.y} r="2.6" fill="#cdd7df"/>))}
    </svg>
  );
}

// ── atmospherics ──────────────────────────────────────────────────────────────
function Background({t}){
  return (
    <div style={{position:'absolute',inset:0,
      background:'radial-gradient(120% 92% at 50% 26%, #1d232a 0%, #14181e 46%, #0a0c0f 100%)'}}>
      <div style={{position:'absolute',inset:0,opacity:0.05,
        backgroundImage:'repeating-linear-gradient(116deg, rgba(255,255,255,0.6) 0 1px, transparent 1px 3px)'}}/>
      <div style={{position:'absolute',left:`${20+18*Math.sin(t*0.13)}%`,top:'-25%',
        width:'70%',height:'150%',filter:'blur(60px)',
        background:'radial-gradient(closest-side, rgba(95,168,230,0.13), transparent 70%)'}}/>
    </div>
  );
}
function Vignette(){
  return <div style={{position:'absolute',inset:0,pointerEvents:'none',
    background:'radial-gradient(125% 105% at 50% 48%, transparent 52%, rgba(0,0,0,0.6) 100%)'}}/>;
}
function Grain(){
  const u="url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='140' height='140'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.55'/%3E%3C/svg%3E\")";
  return <div style={{position:'absolute',inset:0,pointerEvents:'none',opacity:0.055,
    mixBlendMode:'overlay',backgroundImage:u}}/>;
}
function Chrome({t,dur}){
  const p = clampN(t/dur,0,1);
  return (
    <div style={{position:'absolute',inset:0,pointerEvents:'none'}}>
      {/* brand watermark */}
      <div style={{position:'absolute',left:64,top:54,display:'flex',alignItems:'center',gap:12,opacity:0.6}}>
        <div style={{width:13,height:13,transform:'rotate(45deg)',background:METAL,borderRadius:2}}/>
        <span style={{fontFamily:FONT_M,fontSize:15,letterSpacing:'0.34em',color:STEEL,textTransform:'uppercase'}}>Grafo</span>
      </div>
      <div style={{position:'absolute',right:64,top:56,fontFamily:FONT_M,fontSize:14,
        letterSpacing:'0.22em',color:STEEL_DIM,textTransform:'uppercase'}}>Inteligencia fiscal · grafo</div>
      {/* progress hairline */}
      <div style={{position:'absolute',left:0,bottom:0,height:2,width:`${p*100}%`,
        background:`linear-gradient(90deg,${ACCENT},${ACCENT_HI})`,boxShadow:`0 0 12px ${ACCENT}`}}/>
    </div>
  );
}

// ── glass stat chip ────────────────────────────────────────────────────────────
function Chip({big,unit,label,enter=1}){
  const {opacity,transform}=rev(enter,0,0.7,26);
  return (
    <div style={{opacity,transform,width:340,padding:'30px 30px',borderRadius:20,
      background:'rgba(255,255,255,0.045)',backdropFilter:'blur(16px)',WebkitBackdropFilter:'blur(16px)',
      border:'1px solid rgba(255,255,255,0.11)',
      boxShadow:'inset 0 1px 0 rgba(255,255,255,0.22), 0 22px 50px rgba(0,0,0,0.4)'}}>
      <div style={{display:'flex',alignItems:'baseline',gap:8}}>
        <span style={{fontFamily:FONT_M,fontWeight:600,fontSize:54,...metalText()}}>{big}</span>
        <span style={{fontFamily:FONT_M,fontSize:22,color:STEEL}}>{unit}</span>
      </div>
      <div style={{marginTop:12,fontFamily:FONT_B,fontSize:18,lineHeight:1.4,color:'#c4cdd5'}}>{label}</div>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
// SCENES
// ════════════════════════════════════════════════════════════════════════════

function SceneTitle(){
  const {useSprite}=window;
  const {localTime:lt,duration:dur}=useSprite();
  const op = sceneFade(lt,dur,1.0,0.9);
  // constellation forms behind wordmark
  const cx=960,cy=470;
  const sats=[[-360,-150],[330,-180],[-300,140],[360,120],[-460,30],[470,-20]];
  const grow = easeOutCubic(clampN((lt-0.3)/1.4,0,1));
  return (
    <div style={{position:'absolute',inset:0,opacity:op}}>
      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{position:'absolute',inset:0,opacity:0.55*grow}}>
        {sats.map((s,i)=>(
          <Edge key={i} x1={cx} y1={cy} x2={cx+s[0]*grow} y2={cy+s[1]*grow} p={grow}
            color={STEEL} width={1.5} glow={false}/>
        ))}
      </svg>
      {sats.map((s,i)=>(
        <MetalNode key={i} x={cx+s[0]*grow} y={cy+s[1]*grow} r={16} enter={grow}
          accent={STEEL} dim/>
      ))}
      <MetalNode x={cx} y={cy} r={30} enter={fadeAt(lt,0.2,0.8)} glow={0.4+0.3*Math.sin(lt*1.8)}/>

      <Center top={560} style={rev(lt,1.1,0.9,26)}>
        <div style={{fontFamily:FONT_D,fontWeight:800,fontSize:184,lineHeight:0.95,letterSpacing:'-0.04em',
          ...metalText(),filter:'drop-shadow(0 14px 40px rgba(0,0,0,0.5))'}}>Grafo</div>
      </Center>
      <Center top={770} style={rev(lt,1.9,0.9,18)}>
        <div style={{fontFamily:FONT_M,fontSize:24,letterSpacing:'0.34em',textTransform:'uppercase',color:STEEL}}>
          Motor de inteligencia fiscal
        </div>
      </Center>
      <Center top={848} w={1500} style={rev(lt,3.7,1.0,18)}>
        <div style={{width:300,height:1,background:`linear-gradient(90deg,transparent,${STEEL},transparent)`,
          margin:'0 auto 30px'}}/>
        <div style={{fontFamily:FONT_D,fontWeight:500,fontSize:46,lineHeight:1.25,letterSpacing:'-0.01em',color:INK}}>
          El copiloto fiscal que <Accent>firma con evidencia</Accent>,<br/>
          <span style={{color:STEEL_DIM}}>no con suposiciones.</span>
        </div>
      </Center>
    </div>
  );
}

function Tangle({lt}){
  const enter = easeOutCubic(clampN(lt/1.0,0,1));
  const cx=960,cy=560,R=180;
  const N=8;
  const pts=[];
  for(let i=0;i<N;i++){
    const a=(i/N)*Math.PI*2 + Math.sin(lt*0.5)*0.05;
    const rr=R*(0.7+0.3*Math.sin(lt*1.3+i));
    pts.push([cx+Math.cos(a)*rr+Math.sin(lt*2+i)*7, cy+Math.sin(a)*rr+Math.cos(lt*1.7+i)*7]);
  }
  const edges=[];
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++) if((i*3+j)%2===0) edges.push([i,j]);
  return (
    <svg width="1920" height="1080" viewBox="0 0 1920 1080"
      style={{position:'absolute',inset:0,opacity:0.85*enter}}>
      {edges.map(([a,b],i)=>{
        const flick = 0.3+0.45*Math.abs(Math.sin(lt*2.2+i*1.7));
        const col = i%4===0?RISK_HOT:RISK;
        return <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]}
          stroke={col} strokeWidth={i%4===0?2.4:1.3} opacity={flick}
          style={{filter:`drop-shadow(0 0 5px ${col})`}}/>;
      })}
      {pts.map((p,i)=>(<circle key={i} cx={p[0]} cy={p[1]} r="6" fill={RISK}
        opacity={0.8} style={{filter:`drop-shadow(0 0 6px ${RISK})`}}/>))}
    </svg>
  );
}

function SceneProblema(){
  const {useSprite}=window;
  const {localTime:lt,duration:dur}=useSprite();
  const op = sceneFade(lt,dur);
  return (
    <div style={{position:'absolute',inset:0,opacity:op}}>
      <Tangle lt={lt}/>
      <Center top={150} style={rev(lt,0.2,0.7,14)}>
        <Kicker>El problema</Kicker>
      </Center>
      <Center top={232} w={1560} style={rev(lt,0.6,0.9,22)}>
        <div style={{fontFamily:FONT_D,fontWeight:600,fontSize:62,lineHeight:1.16,letterSpacing:'-0.02em',
          color:INK,textWrap:'balance'}}>
          Saber si un gasto es deducible es<br/>
          <Risk>manual</Risk>, <Risk>fragmentado</Risk> y de <Risk>alto riesgo</Risk>.
        </div>
      </Center>
      {/* chips */}
      <div style={{position:'absolute',left:'50%',top:800,transform:'translateX(-50%)',
        display:'flex',gap:36}}>
        <Chip big="5–10" unit="h / sem" enter={fadeAt(lt,3.6,0.7)}
          label="por profesional, validando vigencia normativa"/>
        <Chip big="20–100" unit="%" enter={fadeAt(lt,3.95,0.7)}
          label="multa sobre el impuesto, por una deducción mal sustentada"/>
        <Chip big="0×" unit="escala" enter={fadeAt(lt,4.3,0.7)}
          label="cada cliente nuevo es más carga manual"/>
      </div>
    </div>
  );
}

function SceneSolucion(){
  const {useSprite}=window;
  const {localTime:lt,duration:dur}=useSprite();
  const op = sceneFade(lt,dur);
  const P=[[300,560],[740,560],[1180,560],[1620,560]];
  const drawn = i => easeOutCubic(clampN((lt-(1.4+i*0.7))/0.85,0,1));
  const nodeEnter = i => easeOutBack(clampN((lt-(1.2+i*0.7))/0.7,0,1));
  const labels=[
    ['Consulta','régimen · concepto · monto/fecha'],
    ['Grafo legal','norma vigente a la fecha'],
    ['Dictamen','veredicto · ruta · sustento'],
    ['Validación','el contador firma'],
  ];
  return (
    <div style={{position:'absolute',inset:0,opacity:op}}>
      <Center top={150} style={rev(lt,0.2,0.7,14)}><Kicker>La solución</Kicker></Center>
      <Center top={228} w={1560} style={rev(lt,0.5,0.9,22)}>
        <div style={{fontFamily:FONT_D,fontWeight:600,fontSize:54,lineHeight:1.18,letterSpacing:'-0.02em',color:INK}}>
          Un motor que <Metal>mapea, vincula y valida la vigencia</Metal><br/>de las normas — con trazabilidad total.
        </div>
      </Center>

      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{position:'absolute',inset:0}}>
        {[0,1,2].map(i=>{
          const dr=drawn(i);
          const pulse = dr>=0.999 ? ((lt-(1.4+i*0.7))*0.55)%1 : null;
          return <Edge key={i} x1={P[i][0]} y1={P[i][1]} x2={P[i+1][0]} y2={P[i+1][1]}
            p={dr} color={ACCENT} width={3} pulse={pulse}/>;
        })}
      </svg>
      {P.map((p,i)=>(<MetalNode key={i} x={p[0]} y={p[1]} r={52} enter={nodeEnter(i)} glow={0.5}/>))}
      {P.map((p,i)=>(<NodeLabel key={i} x={p[0]} y={p[1]+78} title={labels[i][0]} sub={labels[i][1]}
        enter={fadeAt(lt,1.3+i*0.7,0.7)}/>))}

      <Center top={830} w={1500} style={rev(lt,5.2,1.0,20)}>
        <div style={{fontFamily:FONT_D,fontWeight:500,fontSize:42,lineHeight:1.3,color:INK}}>
          Un copiloto, <span style={{color:STEEL_DIM}}>no un robot que decide</span>:<br/>
          el sistema entrega la <Accent>evidencia</Accent>, el contador <Metal>firma el criterio</Metal>.
        </div>
      </Center>
    </div>
  );
}

function SceneTrazabilidad(){
  const {useSprite}=window;
  const {localTime:lt,duration:dur}=useSprite();
  const op = sceneFade(lt,dur);
  const A=[480,600], B=[960,600], C=[1440,600];
  const dead=[960,360];
  const e1=easeOutCubic(clampN((lt-1.4)/0.9,0,1));
  const e2=easeOutCubic(clampN((lt-2.5)/0.9,0,1));
  const ne=i=>easeOutBack(clampN((lt-(1.0+i*1.1))/0.7,0,1));
  const deadFade = clampN((lt-4.6)/0.9,0,1);
  const p1 = e1>=0.999 ? ((lt-1.4)*0.5)%1 : null;
  const p2 = e2>=0.999 ? ((lt-2.5)*0.5)%1 : null;
  return (
    <div style={{position:'absolute',inset:0,opacity:op}}>
      <Center top={132} style={rev(lt,0.15,0.7,14)}><Kicker>El diferenciador</Kicker></Center>
      <Center top={206} style={rev(lt,0.4,0.9,20)}>
        <div style={{fontFamily:FONT_D,fontWeight:700,fontSize:96,letterSpacing:'-0.03em',
          ...metalText(),filter:'drop-shadow(0 10px 30px rgba(0,0,0,0.5))'}}>Trazabilidad total</div>
      </Center>

      <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{position:'absolute',inset:0}}>
        <Edge x1={A[0]} y1={A[1]} x2={B[0]} y2={B[1]} p={e1} color={ACCENT} width={4} pulse={p1}/>
        <Edge x1={B[0]} y1={B[1]} x2={C[0]} y2={C[1]} p={e2} color={ACCENT} width={4} pulse={p2}/>
        {/* link to derogated, struck */}
        <line x1={B[0]} y1={B[1]} x2={dead[0]} y2={dead[1]} stroke={STEEL_DIM} strokeWidth="2"
          strokeDasharray="3 9" opacity={0.5*(1-deadFade)}/>
      </svg>

      <MetalNode x={A[0]} y={A[1]} r={72} enter={ne(0)} glow={0.55}/>
      <MetalNode x={B[0]} y={B[1]} r={84} enter={ne(1)} glow={0.7+0.2*Math.sin(lt*2)}/>
      <MetalNode x={C[0]} y={C[1]} r={72} enter={ne(2)} glow={0.55}/>
      <MetalNode x={dead[0]} y={dead[1]} r={42} enter={fadeAt(lt,3.0,0.7)} dead glow={0}
        dim/>

      <NodeLabel x={A[0]} y={A[1]+96} title="Gasto" sub="concepto + monto + fecha" enter={fadeAt(lt,1.2,0.6)}/>
      <NodeLabel x={B[0]} y={B[1]+108} title="Art. 28 LISR" sub="norma vigente a la fecha" enter={fadeAt(lt,2.3,0.6)}/>
      <NodeLabel x={C[0]} y={C[1]+96} title="Criterio SAT 2026" sub="sustento aplicable" enter={fadeAt(lt,3.4,0.6)}/>

      {/* vigente badge over B */}
      <div style={{position:'absolute',left:B[0],top:B[1]-118,transform:'translateX(-50%)',
        opacity:fadeAt(lt,2.6,0.6),
        fontFamily:FONT_M,fontSize:15,letterSpacing:'0.18em',textTransform:'uppercase',
        padding:'7px 16px',borderRadius:999,color:ACCENT_HI,
        background:'rgba(95,168,230,0.12)',border:'1px solid rgba(95,168,230,0.5)',
        boxShadow:'0 0 22px rgba(95,168,230,0.3)'}}>vigente</div>
      {/* derogated label */}
      <div style={{position:'absolute',left:dead[0],top:dead[1]-78,transform:'translateX(-50%)',
        opacity:0.6*fadeAt(lt,3.2,0.6)*(1-deadFade*0.4),
        fontFamily:FONT_M,fontSize:14,letterSpacing:'0.14em',color:STEEL_DIM,
        textDecoration:'line-through',textDecorationColor:RISK_HOT}}>norma derogada</div>

      {/* source_version + closing line */}
      <Center top={820} style={{opacity:fadeAt(lt,5.4,0.7)}}>
        <span style={{fontFamily:FONT_M,fontSize:20,color:STEEL,
          padding:'10px 20px',borderRadius:10,background:'rgba(255,255,255,0.04)',
          border:'1px solid rgba(255,255,255,0.10)'}}>
          source_version: <span style={{color:ACCENT_HI}}>LISR-2026.1</span> · vigente al 12·06·2026
        </span>
      </Center>
      <Center top={905} w={1500} style={rev(lt,7.4,0.9,18)}>
        <div style={{fontFamily:FONT_D,fontWeight:500,fontSize:40,color:INK}}>
          No es una opinión. Es <Metal>prueba de debida diligencia</Metal>.
        </div>
      </Center>
    </div>
  );
}

function KPI({x,target,prefix='',suffix='',label,note,lt,start}){
  const p = easeOutCubic(clampN((lt-start)/2.0,0,1));
  const val = Math.round(target*p);
  const under = clampN((lt-(start+1.5))/0.7,0,1);
  return (
    <div style={{position:'absolute',left:x,top:440,transform:'translateX(-50%)',width:460,textAlign:'center',
      opacity:fadeAt(lt,start,0.5)}}>
      <div style={{fontFamily:FONT_M,fontWeight:600,fontSize:138,lineHeight:1,letterSpacing:'-0.03em',
        ...metalText(),filter:'drop-shadow(0 12px 30px rgba(0,0,0,0.5))'}}>
        {prefix}{val}{suffix}
      </div>
      <div style={{height:3,width:`${under*64}%`,margin:'20px auto 0',borderRadius:2,
        background:`linear-gradient(90deg,${ACCENT},${ACCENT_HI})`,boxShadow:`0 0 16px ${ACCENT}`}}/>
      <div style={{marginTop:28,fontFamily:FONT_D,fontWeight:600,fontSize:27,color:'#e2e8ee'}}>{label}</div>
      <div style={{marginTop:9,fontFamily:FONT_B,fontSize:18,color:STEEL,lineHeight:1.35}}>{note}</div>
    </div>
  );
}

function SceneImpacto(){
  const {useSprite}=window;
  const {localTime:lt,duration:dur}=useSprite();
  const op = sceneFade(lt,dur);
  return (
    <div style={{position:'absolute',inset:0,opacity:op}}>
      <Center top={170} style={rev(lt,0.2,0.7,14)}><Kicker>El valor, en números · objetivo V1</Kicker></Center>
      <KPI x={480}  target={45} prefix="<" suffix=" s" label="Dictamen con ruta legal"
        note="−90% vs. el proceso manual" lt={lt} start={0.8}/>
      <KPI x={960}  target={80} suffix="%" label="Cobertura"
        note="conceptos de gasto recurrentes (PM)" lt={lt} start={1.2}/>
      <KPI x={1440} target={70} prefix="≥" suffix="%" label="Adopción"
        note="consultas → Reporte de Sustento" lt={lt} start={1.6}/>
    </div>
  );
}

function SceneCierre(){
  const {useSprite}=window;
  const {localTime:lt,duration:dur}=useSprite();
  const op = sceneFade(lt,dur,0.8,0.6);
  return (
    <div style={{position:'absolute',inset:0,opacity:op}}>
      <Center top={360} style={rev(lt,0.2,0.9,18)}>
        <div style={{fontFamily:FONT_D,fontWeight:500,fontSize:46,color:STEEL_DIM,letterSpacing:'-0.01em'}}>
          De <span style={{color:STEEL}}>horas de incertidumbre</span>
          <span style={{color:ACCENT,margin:'0 20px'}}>→</span>
          <Accent>45 segundos con evidencia.</Accent>
        </div>
      </Center>
      <Center top={470} style={rev(lt,1.1,0.9,24)}>
        <div style={{fontFamily:FONT_D,fontWeight:800,fontSize:168,lineHeight:0.95,letterSpacing:'-0.04em',
          ...metalText(),filter:'drop-shadow(0 14px 40px rgba(0,0,0,0.5))'}}>Grafo</div>
      </Center>
      <Center top={730} style={rev(lt,2.1,0.9,18)}>
        <div style={{fontFamily:FONT_D,fontWeight:600,fontSize:40,color:INK}}>
          ¿Construimos el piloto con su despacho?
        </div>
        <div style={{marginTop:18,fontFamily:FONT_M,fontSize:22,letterSpacing:'0.3em',
          textTransform:'uppercase',color:ACCENT}}>Hablemos</div>
      </Center>
    </div>
  );
}

// ════════════════════════════════════════════════════════════════════════════
function GrafoScenes(){
  const {useTime,Sprite}=window;
  const t = useTime();
  const DUR = 62;
  return (
    <div data-screen-label={`Grafo · t=${Math.floor(t)}s`}
      style={{position:'absolute',inset:0,overflow:'hidden',fontFamily:FONT_B,color:INK}}>
      <Background t={t}/>
      <AmbientGraph t={t} opacity={0.14}/>

      <Sprite start={0}    end={9.6}>{()=> <SceneTitle/>}</Sprite>
      <Sprite start={9.2}  end={22.6}>{()=> <SceneProblema/>}</Sprite>
      <Sprite start={22.2} end={34.6}>{()=> <SceneSolucion/>}</Sprite>
      <Sprite start={34.2} end={47.6}>{()=> <SceneTrazabilidad/>}</Sprite>
      <Sprite start={47.2} end={57.6}>{()=> <SceneImpacto/>}</Sprite>
      <Sprite start={57.2} end={62.01}>{()=> <SceneCierre/>}</Sprite>

      <Vignette/>
      <Grain/>
      <Chrome t={t} dur={DUR}/>
    </div>
  );
}

if (typeof module !== 'undefined' && module.exports) module.exports = { GrafoScenes };
window.GrafoScenes = GrafoScenes;
