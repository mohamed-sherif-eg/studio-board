const NAVLINKS=[["/","الغرفة"],["/plan","المكتب"],["/team","الفريق"],["/waiting","مستني منك"],["/deliveries","التسليمات"],["/deliverables","المخرجات"],["/archive","الأرشيف"],["/v2","اللوحة"]];
const NAVLINKS2=[["/quotes","العروض"],["/promises","المتابعة"],["/spec","المواصفات"],["/report","تقرير اليوم"]];
const SHELL_CSS=`<style>
:root{--bg:#14130F;--panel:#1B1A16;--raise:#26221F;--active:#2A2A26;--line:rgba(255,255,255,.07);--ink:#F4EFE8;--dim:#8B857C;--dim2:#9A948B;--acc:#DA9952;--warn:#E7A933;--bad:#B4544A;--r:10px}
*{box-sizing:border-box}
html,body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.7 system-ui,-apple-system,"Segoe UI",sans-serif}
header{position:sticky;top:0;z-index:5;background:rgba(20,19,15,.94);border-bottom:1px solid var(--line)}.hbar{display:flex;align-items:flex-start;gap:10px;padding:8px 12px;flex-wrap:wrap}.brand{font-weight:600;font-size:13px;color:var(--ink);padding-top:5px}.pillrow{display:flex;gap:4px;flex-wrap:wrap;margin-inline-start:auto;justify-content:flex-end}.pillrow+.pillrow{margin-top:4px}nav a{height:24px;display:inline-flex;align-items:center;padding:0 10px;border-radius:6px;background:var(--raise);color:var(--dim);text-decoration:none;font-size:12px;line-height:1}nav a:hover{color:var(--ink)}nav a[aria-current]{background:var(--active);color:var(--ink)}
.wrap{max-width:1080px;margin:0 auto;padding:0 16px}
.bar{display:flex;align-items:center;gap:14px;height:56px}
.brand{font-weight:700}
nav{display:flex;gap:6px;margin-inline-start:auto;flex-wrap:wrap}
nav a{color:var(--dim);text-decoration:none;font-size:13.5px;padding:6px 10px;border-radius:999px}
nav a:hover,nav a[aria-current]{color:var(--ink);background:#16241d}
.hero{padding:26px 0 6px}
.hero h1{margin:0;font-size:clamp(22px,3.2vw,30px)}
.hero p{margin:6px 0 0;color:var(--dim);font-size:14px;max-width:min(100%,760px);line-height:1.85}
h2{font-size:16px;margin:18px 0 0;color:var(--ink)}
main{padding-bottom:40px}
table{width:100%;border-collapse:collapse;font-size:13px;margin-top:14px;background:var(--panel);border:1px solid var(--line);border-radius:var(--r);overflow:hidden}
th,td{text-align:right;padding:9px 10px;border-bottom:1px solid var(--line)}
th{color:var(--ink);font-weight:600;background:#0f1815}
td{color:var(--dim)}
a{color:var(--acc)}
.tag{font-size:11px;padding:2px 8px;border-radius:999px;border:1px solid var(--line);color:var(--dim)}
.ok{color:var(--acc)}.warn{color:var(--warn)}
.note{margin:14px 0;color:var(--dim);font-size:12.5px;border:1px solid var(--line);border-radius:var(--r);padding:10px 12px;background:#0f1815}
footer{margin-top:22px;color:var(--dim);font-size:12px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin-top:14px}
.box{border:1px solid var(--line);border-radius:var(--r);padding:12px;background:var(--panel);color:var(--dim);font-size:12.5px}
.k{color:var(--ink);font-size:24px;font-weight:700;line-height:1.2}
section{padding:6px 0}
td.empty{text-align:center;padding:26px 12px;color:var(--dim);font-size:13px;line-height:1.9}
@media(max-width:560px){
 table.rt{display:block}
 table.rt thead,table.rt tr:first-child th{display:none}
 table.rt tr{display:block;border:1px solid var(--line);border-radius:10px;margin-bottom:8px;padding:4px 10px;background:var(--panel)}
 table.rt td{display:flex;justify-content:space-between;align-items:baseline;gap:12px;border:0;padding:4px 0;font-size:13px}
 table.rt td:before{content:attr(data-l);color:var(--dim);font-size:12px;flex:0 0 auto}
}
nav a.newjob{background:#2F5D50;color:#F4EFE8;font-weight:700;height:26px;padding:0 13px;font-size:12.5px}
nav a.newjob:hover{background:#376e5e;color:#F4EFE8}
</style>`;
const shEsc=(v)=>String(v).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const navA=(l,c)=>`<a href="${l[0]}"${c===l[0]?' aria-current="page"':""}>${l[1]}</a>`;
const shellHead=(title,current)=>"<!doctype html><html lang=\"ar\" dir=\"rtl\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"robots\" content=\"noindex,nofollow\"><title>"+esc(title)+" | المكتب</title>"+SHELL_CSS+
  "<header><div class=\"hbar\"><div class=\"brand\">المكتب</div><nav><div class=\"pillrow\">"+
  '<a class="newjob" href="/?new=1">مهمة جديدة</a>'+
  NAVLINKS.map(function(x){return navA(x,current)}).join("")+
  "</div><div class=\"pillrow\">"+
  NAVLINKS2.map(function(x){return navA(x,current)}).join("")+
  "</div></nav></div></header>";
const OFFICE_CSS=`<style>
.floor{display:grid;grid-template-columns:repeat(12,1fr);gap:14px;margin-top:18px}
.room{border:1px solid var(--line);border-radius:16px;padding:12px;background:linear-gradient(180deg,#101a15,#0d1512)}
.room h2{margin:0 0 10px;font-size:13px;color:var(--dim);font-weight:600;letter-spacing:.2px}
.r-mgr{grid-column:span 4}.r-leads{grid-column:span 4}.r-rev{grid-column:span 4}
.r-desks{grid-column:span 8}.r-hist{grid-column:span 4}
.desk{border:1px solid var(--line);border-radius:12px;padding:10px;background:var(--panel);margin-bottom:8px;transition:box-shadow .5s,border-color .5s;overflow:visible}
.desk:last-child{margin-bottom:0}
.desk.flash{border-color:var(--acc);box-shadow:0 0 0 2px rgba(95,208,138,.25)}
.dh{display:flex;align-items:center;gap:8px}
.dh b{font-size:13.5px}
.dot{width:8px;height:8px;border-radius:50%;background:#3a4a42;flex:0 0 auto}
.s-running .dot{background:var(--acc);animation:pulse 1.4s infinite}
.s-waiting_quota .dot,.s-waiting_user .dot{background:var(--warn)}
.s-blocked .dot,.s-failed .dot{background:var(--bad)}
.s-done .dot{background:var(--acc);opacity:.55}
@keyframes pulse{0%{box-shadow:0 0 0 0 rgba(95,208,138,.55)}70%{box-shadow:0 0 0 7px rgba(95,208,138,0)}100%{box-shadow:0 0 0 0 rgba(95,208,138,0)}}
.role{color:var(--dim);font-size:12px;margin-top:3px;overflow-wrap:anywhere}
.st{font-size:12px;margin-top:6px;overflow-wrap:anywhere}
.meta{color:var(--dim);font-size:11.5px;margin-top:4px;line-height:1.6}
.st-idle{color:#7b8f84}.st-running{color:var(--acc)}.st-waiting_quota,.st-waiting_user{color:var(--warn)}
.st-blocked,.st-failed{color:var(--bad)}.st-done{color:var(--acc)}
.flow{display:flex;align-items:stretch;gap:0;margin-top:10px;flex-wrap:wrap}
.stage{flex:1 1 150px;border:1px solid var(--line);border-radius:12px;padding:10px;background:var(--panel);position:relative}
.stage+.stage{margin-inline-start:10px}
.stage.cur{border-color:var(--acc);box-shadow:0 0 0 2px rgba(95,208,138,.18)}
.stage.gate{border-color:var(--warn);box-shadow:0 0 0 2px rgba(227,179,65,.12)}
.stage .sn{font-size:11.5px;color:var(--dim)}
.stage .sv{font-size:12.5px;margin-top:4px}
.jobbar{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:16px}
.pill{font-size:11.5px;padding:2px 9px;border-radius:999px;border:1px solid var(--line);color:var(--dim)}
details{border:1px solid var(--line);border-radius:12px;padding:10px;background:var(--panel);margin-bottom:8px}
summary{cursor:pointer;font-size:13px}
.q{display:flex;justify-content:space-between;gap:10px;font-size:12.5px;padding:5px 0;border-bottom:1px dashed var(--line)}
.q:last-child{border-bottom:0}
.date{white-space:nowrap}
.qbar{height:4px;background:#1c2a23;border-radius:3px;overflow:hidden;margin-top:5px}
.qbar i{display:block;height:100%;background:var(--acc);transition:width .8s}
@media(max-width:900px){.r-mgr,.r-leads,.r-rev,.r-desks,.r-hist{grid-column:span 12}}
</style>`;
const INTAKE_DAILY_JOBS=10;
const INTAKE_MAX_CHARS=1500;
const INTAKE_MAX_TOKENS=900;
const STUDIO_DAILY=50;
const cleanTxt=(x)=>{const t=String(x||"").replace(/[^\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFFA-Za-z0-9\s.,:;!?()\-\/\u060C\u061B\u061F«»'%+#*\n]/g," ").replace(/[ \t]+/g," ").replace(/\n{3,}/g,"\n\n").replace(/^\s+|\s+$/g,"");return t};
const MEDIA_MEM=new Map();
const sha256hex=async(s)=>{
  const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("");
};
const jparse=(t)=>{
  try{ return JSON.parse(t) }catch(e){}
  const a=String(t||"").indexOf("{"), b=String(t||"").lastIndexOf("}");
  if(a>=0&&b>a){ try{ return JSON.parse(String(t).slice(a,b+1)) }catch(e){} }
  return null;
};
const asText=(v)=>{
  if(v==null)return "";
  if(typeof v==="string")return v;
  try{return JSON.stringify(v)}catch(e){return String(v)}
};
const aiText=(out)=>{
  if(!out)return "";
  if(typeof out==="string")return out;
  if(Array.isArray(out.choices)&&out.choices[0]&&out.choices[0].message)return String(out.choices[0].message.content||"");
  if(out.response!==undefined)return String(out.response);
  return JSON.stringify(out);
};
const SCRIPT_RX=/(سكريبت|اسكريبت|script|ريلز|reels?|شورت|short|فيديو|video)/i;
const SCRIPT_RULES=" اكتب سكريبت فيديو قصير بالعربي المصري، بصيغة تتقال بصوت عالي. السكريبت لازم يحمل موقف واحد واضح، يتقال في أول ٣ ثواني، وكل سطر بعده يبني عليه. ممنوع تبدأ بجملة ممكن تفتح أي فيديو عن أي موضوع: «تخيل كده»، «هل تعلم»، «في عالم النهاردة»، «الكل بيتكلم عن»، «في الفيديو ده»، «النهاردة هنتكلم». الهوك يقول حاجة محددة عن الموضوع نفسه ومش يوعد بحاجة مش حقيقية. المتن من ٣ لـ ٥ سطور، كل سطر يضيف خطوة في الحجة: سبب، مثال، تفصيل، أو نتيجة، ومش يعيد اللي قبله ومش يناقض الموقف. القفلة تسيب موقف يقدر يدافع عنه أو سؤال مبني على الحجة. ممنوع فصحى وممنوع كلام أكاديمي. بعد السكريبت اكتب قسم «اللي بيظهر على الشاشة» في جدول: المدة بالثواني، اللقطة، والنص على الشاشة. وبعده قسم «محتاج إيه» للأصول المطلوبة. لو الطلب فيه مدة، التزم: ١٥٠ كلمة ≈ دقيقة.";
const DESK_LABEL={ "desk-web":"مكتب بناء المواقع", "desk-write":"مكتب الكتابة", "dev-site":"مطوّر الموقع", "desk-auto":"مكتب الأتمتة", "desk-design":"مكتب التصميم", "desk-ops":"مكتب الخدمة", "desk-image":"مكتب الصور", "desk-edit":"مكتب المونتاج", "desk-voice":"مكتب الصوت" };
const ddgDecode=(h)=>{try{const m=String(h).match(/[?&]uddg=([^&]+)/);if(m)return decodeURIComponent(m[1])}catch(e){}const x=String(h||"");return x.startsWith("//")?"https:"+x:x};
const searchWeb=async(env,q,limit,dbg)=>{
  const out=[]; const lim=limit||5; const qq=encodeURIComponent(q); const D=(x)=>{try{if(dbg)dbg.push(x)}catch(e){}};
  if(env.TAVILY_KEY){
    try{
      const c=new AbortController(); const t=setTimeout(()=>c.abort(),9000);
      const r=await fetch("https://api.tavily.com/search",{method:"POST",headers:{"content-type":"application/json","authorization":"Bearer "+env.TAVILY_KEY},body:JSON.stringify({query:q,max_results:lim,search_depth:"basic"}),signal:c.signal});
      clearTimeout(t);
      if(r.ok){const j=await r.json();for(const x of (j.results||[])){if(x&&x.url)out.push({title:String(x.title||"").slice(0,140),url:String(x.url),snippet:String(x.content||"").slice(0,400),via:"tavily"})}D({p:"tavily",status:r.status,n:out.length})}else D({p:"tavily",status:r.status})
    }catch(e){D({p:"tavily",err:String(e).slice(0,80)})}
  }
  if(out.length)return out;
  try{
    const c=new AbortController(); const t=setTimeout(()=>c.abort(),9000);
    const r=await fetch("https://html.duckduckgo.com/html/?q="+qq,{headers:{"user-agent":"studio-board/1.0 (+https://example.workers.dev)","accept-language":"ar,en"},signal:c.signal});
    clearTimeout(t);
    const h=await r.text();
    const re=/<a[^>]+class="result__a"[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g;
    let m;
    while((m=re.exec(h))&&out.length<lim){
      const url=ddgDecode(m[1]); const title=String(m[2]).replace(/<[^>]+>/g,"").replace(/\s+/g," ").trim();
      if(/^https?:/i.test(url)&&!/duckduckgo\.com/i.test(url))out.push({title:title.slice(0,140),url:url,snippet:"",via:"ddg"});
    }
    D({p:"ddg_parsed",n:out.length});
  }catch(e){D({p:"ddg",err:String(e).slice(0,80)})}
  if(out.length)return out;
  try{
    const c=new AbortController(); const t=setTimeout(()=>c.abort(),7000);
    const r=await fetch("https://ar.wikipedia.org/w/api.php?action=query&list=search&format=json&srlimit="+lim+"&srsearch="+qq,{signal:c.signal});
    clearTimeout(t);
    if(r.ok){const j=await r.json();for(const x of (((j.query||{}).search)||[])){out.push({title:String(x.title||""),url:"https://ar.wikipedia.org/wiki/"+encodeURIComponent(String(x.title||"").replace(/ /g,"_")),snippet:String(x.snippet||"").replace(/<[^>]+>/g,"").slice(0,300),via:"wiki"})}D({p:"wiki",status:r.status,n:out.length})}else D({p:"wiki",status:r.status})
  }catch(e){D({p:"wiki",err:String(e).slice(0,80)})}
  return out;
};
const verifyLinks=async(urls)=>{
  const res=[];
  for(const u of (urls||[]).slice(0,3)){
    let ok=false,status=0,title="",ctype="";
    for(const m of ["HEAD","GET"]){
      try{
        const c=new AbortController(); const t=setTimeout(()=>c.abort(),7000);
        const r=await fetch(u,{method:m,redirect:"follow",signal:c.signal,headers:{"user-agent":"studio-board/1.0 (+https://example.workers.dev)"}});
        clearTimeout(t);
        status=r.status; ctype=String(r.headers.get("content-type")||"");
        if(m==="GET"&&/text\/html|application\/xhtml/i.test(ctype)){
          const h=(await r.text()).slice(0,60000);
          const mt=h.match(/<title[^>]*>([\s\S]{0,160}?)<\/title>/i);
          title=mt?mt[1].replace(/\s+/g," ").trim():"";
        }
        if(status>=200&&status<400){ok=true;break}
        if(status===403||status===405||status===501||status===400)continue;
        break;
      }catch(e){status=0}
    }
    res.push({url:u,status:status,ok:ok,title:title.slice(0,140)});
  }
  return res;
};

const inflateRaw=async(u8)=>{const ds=new DecompressionStream("deflate-raw");const st=new Blob([u8]).stream().pipeThrough(ds);return new Uint8Array(await new Response(st).arrayBuffer())};
const inflateZlib=async(u8)=>{const ds=new DecompressionStream("deflate");const st=new Blob([u8]).stream().pipeThrough(ds);return new Uint8Array(await new Response(st).arrayBuffer())};
const pdfUnesc=(x)=>String(x).replace(/\\([nrtbf()\\])/g,(a,c)=>({n:"\n",r:"\n",t:"\t",b:"",f:"",")":")","(":"("})[c]||c).replace(/\\([0-7]{1,3})/g,(a,o)=>String.fromCharCode(parseInt(o,8)));
const pdfHexToStr=(h)=>{const hex=String(h).replace(/\s+/g,"");let str="";for(let i=0;i+1<hex.length;i+=2){const c=parseInt(hex.slice(i,i+2),16);if(c>=32&&c<127)str+=String.fromCharCode(c);}return str;};
const pdfOps=(txt)=>{
  const out=[];
  const re=/\[((?:[^\[\]\\]|\\.)*)\]\s*TJ|(\((?:[^()\\]|\\.)*\))\s*Tj|(<[0-9A-Fa-f\s]+>)\s*Tj|(T\*|Td|TD|ET)/g;
  let m;
  while((m=re.exec(txt))){
    if(m[1]!==undefined){
      const inner=m[1]; const ir=/\((?:[^()\\]|\\.)*\)|<[0-9A-Fa-f\s]+>|-?\d+(?:\.\d+)?/g; let k; let buf="";
      while((k=ir.exec(inner))){
        const tok=k[0];
        if(tok[0]==="(")buf+=pdfUnesc(tok.slice(1,-1));
        else if(tok[0]==="<")buf+=pdfHexToStr(tok.slice(1,-1));
        else{const n=parseFloat(tok); if(n<-120&&buf&&!buf.endsWith(" "))buf+=" ";}
      }
      if(buf)out.push(buf);
    }else if(m[2]!==undefined)out.push(pdfUnesc(m[2].slice(1,-1)));
    else if(m[3]!==undefined)out.push(pdfHexToStr(m[3].slice(1,-1)));
    else out.push("\n");
  }
  return out.join(" ");
};
const pdfText=async(u8)=>{
  const lat=new TextDecoder("latin1");
  const s=lat.decode(u8); const parts=[]; let idx=0, okc=0;
  while(true){
    const a=s.indexOf("stream",idx); if(a<0)break;
    if(s.slice(Math.max(0,a-3),a)==="end"){idx=a+6;continue}
    let b=a+6; if(s[b]==="\r")b++; if(s[b]==="\n")b++;
    const e=s.indexOf("endstream",b); if(e<0)break;
    const dict=s.slice(Math.max(0,s.lastIndexOf("<<",a)),a);
    if(/DCTDecode|JPXDecode|CCITTFaxDecode/.test(dict)){idx=e+9;continue}
    const lm=dict.match(/\/Length\s+(\d+)(?!\s+\d+\s+R)/);
    const len=lm?Math.min(parseInt(lm[1],10),e-b):(e-b);
    const raw=u8.slice(b,b+len);
    let dec=null;
    try{dec=await inflateZlib(raw)}catch(err){try{dec=await inflateRaw(raw)}catch(e2){dec=null}}
    if(dec&&dec.length>10){
      const txt=lat.decode(dec);
      if(/BT[\s\S]{0,6000}?(Tj|TJ)/.test(txt)){parts.push(pdfOps(txt));okc++;}
    }
    idx=e+9;
  }
  const out=parts.join(" ").replace(/\ben-US\b/g,"").replace(/[ \t]+/g," ").replace(/\s*\n\s*/g,"\n").replace(/\n{2,}/g,"\n").trim();
  return {text:out,streams:okc};
};
const textQuality=(t)=>{const s=String(t||"");if(!s)return 0;const letters=(s.match(/[A-Za-z\u0600-\u06FF]/g)||[]).length;return letters/Math.max(1,s.length)};
const extractDocText=async(u8,mime,name)=>{
  const nm=String(name||"").toLowerCase(); const mm=String(mime||"").toLowerCase();
  const td=new TextDecoder("utf-8");
  try{
    if(/^text\/|csv|markdown|json/.test(mm)||/\.(txt|csv|md|json)$/.test(nm)){
      const t=td.decode(u8).trim();
      if(t)return{text:t.slice(0,30000),why:""};
      return{text:"",why:"الملف فاضي"};
    }
    if(/wordprocessingml|\.docx$/.test(mm+nm)){
      const xml=await docxXml(u8);
      const t=String(xml||"").replace(/<\/w:p>/g,"\n").replace(/<[^>]+>/g," ").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,"\"").replace(/&#39;/g,"'").replace(/[ \t]+/g," ").replace(/\n{3,}/g,"\n\n").trim();
      if(t.length>=20)return{text:t.slice(0,30000),why:""};
      return{text:"",why:"ملف وورد من غير نص واضح"};
    }
    if(/pdf/.test(mm)||/\.pdf$/.test(nm)){
      const r=await pdfText(u8);
      if(r.text.length>=200&&textQuality(r.text)>=0.55)return{text:r.text.slice(0,30000),why:""};
      return{text:"",why:"الـPDF ده مفيهوش طبقة نص نقراها (سكان أو صور)، والنص اللي طلع مش مفهوم"};
    }
    return{text:"",why:"نوع الملف مش مدعوم للقراءة"};
  }catch(e){return{text:"",why:"الاستخراج فشل"}}
};
const stripForeignLinks=(body,brief)=>{
  const grab=(x)=>new Set((String(x||"").match(/https?:\/\/[^\s)\]"'<>\u060C،]+/g)||[]).map(u=>u.replace(/[.,;:]+$/,"").toLowerCase()));
  const allowed=grab(brief);
  const found=[...grab(body)];
  const foreign=found.filter(u=>!allowed.has(u));
  if(!foreign.length)return{body:body,cut:0};
  let out=String(body);
  for(const u of foreign){
    const esc=u.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
    out=out.replace(new RegExp("\\[([^\\]]{1,140})\\]\\("+esc+"\\)","gi"),"$1");
    out=out.split("("+u+")").join("");
    out=out.split(u).join("");
  }
  out=out.replace(/[ \t]+\(\s*\)/g,"").replace(/\(\s*\)/g,"").replace(/^[ \t]*[-*•][ \t]*$/gm,"").replace(/[ \t]+$/gm,"").replace(/\n{3,}/g,"\n\n").trim();
  return{body:out,cut:foreign.length};
};
const cleanCode=(x)=>String(x||"").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,"").replace(/\r\n/g,"\n").trim();
const stripFence=(x)=>{const t=String(x||"").trim();const m=t.match(/^```[a-zA-Z]*\n([\s\S]*?)\n```$/);return m?m[1].trim():t};
const ART_KINDS={html:{mime:"text/html; charset=utf-8",ext:"html"},csv:{mime:"text/csv; charset=utf-8",ext:"csv"},image:{mime:"image/png",ext:"png"},md:{mime:"text/markdown; charset=utf-8",ext:"md"}};
const classifyBrief=(b)=>{
  const t=String(b||"");
  const scriptAsk=/سكريبت|اسكريبت|script|نص الفيديو|كلام الفيديو|شوت ليست|shot ?list/i.test(t);
  const wantsFile=/ركّب|ركب الفيديو|نزّل الفيديو|نزل الفيديو|صدّر|تصدير|رندر|مونتاج|mp4|ملف فيديو/i.test(t);
  if(scriptAsk&&!wantsFile)return{kind:"md"};
  if(/فيديو|مونتاج|رندر|موشن|انيميشن|تحريك|موسيقى|تعليق صوتي|صوت|فويس|voice|video|3d|ثلاثي الأبعاد/i.test(t))return{kind:"machine",why:"فيديو أو صوت أو رندر"};
  const wantsPage=/صفحة ويب|صفحة هبوط|موقع إلكتروني|موقع ويب|موقع الشركة|html|لاندنج|landing|ويب ?سايت|ويب سايت|لاندنج بيدج|لاندنج بيج/i.test(t);
  const textOfPage=/نص صفحة|نص الصفحة|نص الصفحه|اكتب نص|كلام الصفحة|كلام الصفحه/i.test(t);
  if(wantsPage&&!textOfPage)return{kind:"html"};
  if(/جدول|سي ?اس ?في|csv|اكسل|excel|بيانات|قايمة أسعار|قائمة أسعار/i.test(t))return{kind:"csv"};
  if(/اعمل صورة|صمم صورة|صمّم صورة|ولّد صورة|صورة ل|اعمل شعار|صمّم شعار|صمم شعار|لوجو|logo|بوستر|غلاف|بانر|أيقونة|ايقونة|تصميم بصري/i.test(t))return{kind:"image"};
  return{kind:"md"};
};
const PROVIDER_ORDER=["groq","gemini","openrouter"];
const PROVIDERS=[
 {id:"gemini",key:"GEMINI_KEY",model:"gemini-flash-latest",url:(m)=>`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,
  body:(sys,user,max)=>({systemInstruction:{parts:[{text:sys}]},contents:[{role:"user",parts:[{text:user}]}],generationConfig:{maxOutputTokens:max,temperature:0.4}}),
  headers:(k)=>({"content-type":"application/json","x-goog-api-key":k}),
  pick:(j)=>((j.candidates&&j.candidates[0]&&j.candidates[0].content&&j.candidates[0].content.parts)||[]).map(p=>p.text||"").join("")},
 {id:"groq",key:"GROQ_KEY",model:"openai/gpt-oss-120b",url:()=>"https://api.groq.com/openai/v1/chat/completions",
  body:(sys,user,max)=>({model:"openai/gpt-oss-120b",messages:[{role:"system",content:sys},{role:"user",content:user}],max_tokens:max,temperature:0.4}),
  headers:(k)=>({"content-type":"application/json","authorization":"Bearer "+k}),
  pick:(j)=>(((j.choices||[])[0]||{}).message||{}).content||""},
 {id:"openrouter",key:"OPENROUTER_KEY",model:"google/gemma-4-26b-a4b-it:free",url:()=>"https://openrouter.ai/api/v1/chat/completions",
  body:(sys,user,max)=>({model:"google/gemma-4-26b-a4b-it:free",messages:[{role:"system",content:sys},{role:"user",content:user}],max_tokens:max}),
  headers:(k)=>({"content-type":"application/json","authorization":"Bearer "+k}),
  pick:(j)=>(((j.choices||[])[0]||{}).message||{}).content||""}
];
const aiSimple=async(env,system,user,maxTokens)=>{
  for(const p of PROVIDERS){
    const k=env[p.key]; if(!k)continue;
    try{
      const c=new AbortController();const t=setTimeout(()=>c.abort(),25000);
      const r=await fetch(p.url(p.model),{method:"POST",headers:p.headers(k),body:JSON.stringify(p.body(system,user,maxTokens)),signal:c.signal});
      clearTimeout(t);
      if(!r.ok)continue;
      const j=await r.json();
      const rawC=(j&&j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content)||(j&&j.response)||"";
      const txt=asText(rawC).trim();
      if(txt)return txt;
    }catch(e){}
  }
  try{
    const r=await env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast",{messages:[{role:"system",content:system},{role:"user",content:user}],max_tokens:maxTokens});
    return String((r&&r.response)||"").trim();
  }catch(e){return ""}
};
const PLAN_SYS="أنت مدير مكتب تصميم معماري، ودورك دلوقتي تجهيز خطة قبل أي تنفيذ. أعد JSON فقط بالشكل: {\"ready\":true,\"title\":\"عنوان قصير\",\"steps\":[{\"n\":1,\"desk\":\"desk-write\",\"deliver\":\"إيه اللي هيتسلّم بالظبط\"}],\"result\":\"شكل المخرج النهائي في سطر\"} أو لو الطلب ناقص: {\"ready\":false,\"questions\":[\"سؤال قصير\",\"سؤال تاني\"]}. المكاتب المتاحة: desk-web (صفحات), dev-site (فحص موقع), desk-auto (أتمتة وملفات), desk-design (تصميم وهوية), desk-image (صور), desk-write (كتابة وبحث), desk-ops (تشغيل). القاعدة: لو الطلب ناقص معلومة جوهرية (المكان، الجمهور، المدة أو الطول، الملف المصدر، أو المطلوب بالظبط) خلّي ready=false واسأل ٢ أو ٣ أسئلة قصيرة بالمصري، ومتحطش steps. لو الطلب واضح، اكتب من ٢ لـ ٥ خطوات مرقّمة، كل خطوة فيها المكتب وإيه اللي هيسلّمه، وحدد شكل المخرج النهائي. اللغة: نفس لغة الطلب — لو الطلب بالعربي، اكتب العنوان والخطوات وشكل المخرج بالعربي المصري كله، وممنوع جملة إنجليزية في الخطة. ممنوع تكتب أي كلام بره الـJSON.";
const planParse=(t)=>{const x=String(t||"");const a=x.indexOf("{");const b=x.lastIndexOf("}");if(a<0||b<=a)return null;try{return JSON.parse(x.slice(a,b+1))}catch(e){return null}};
const ARX=/[\u0600-\u06FF]/;
const needsAr=(t)=>!!String(t||"").trim()&&!ARX.test(String(t));
const planArabicFix=async(env,steps,result,title)=>{
  const bad=steps.some(x=>needsAr(x.deliver))||needsAr(result)||needsAr(title);
  if(!bad)return {steps:steps,result:result,title:title};
  const src=JSON.stringify({title:String(title||""),steps:steps.map(x=>({n:x.n,desk:x.desk,deliver:x.deliver})),result:String(result||"")});
  const out=await aiSimple(env,"ترجم الخطة دي للعربي المصري بالكامل، بنفس عدد الخطوات ونفس المعنى بالظبط، ومن غير أي زيادة. أعد JSON فقط بنفس الشكل: {\"title\":\"...\",\"steps\":[{\"n\":1,\"desk\":\"desk-write\",\"deliver\":\"...\"}],\"result\":\"...\"}. ممنوع أي كلام بره الـJSON.","الخطة:\n"+src.slice(0,2600),700);
  const j=planParse(out)||{};
  const st2=planSteps(j);
  const okSteps=st2.length===steps.length&&!st2.some(x=>needsAr(x.deliver));
  return {
    steps:okSteps?st2:steps,
    result:(ARX.test(String(j.result||""))?String(j.result):result),
    title:(ARX.test(String(j.title||""))?String(j.title):title)
  };
};
const ensureTwoSteps=async(env,steps,briefRaw)=>{
  if(steps.length>=2)return steps;
  const out=await aiSimple(env,"أنت مدير المكتب. اكتب خطة من ٢ لـ ٣ خطوات مفصّلة للمهمة دي، كل خطوة فيها المكتب وإيه اللي هيسلّمه بالظبط، بالعربي. ممنوع خطوة عامة زي «تنفيذ الطلب». أعد JSON فقط: {\"steps\":[{\"n\":1,\"desk\":\"desk-write\",\"deliver\":\"...\"}]}. ممنوع أي كلام بره الـJSON.","المهمة: "+String(briefRaw||"").slice(0,700),500);
  const j=planParse(out)||{};
  const st2=planSteps(j).filter(x=>ARX.test(x.deliver));
  if(st2.length>=2)return st2.map((x,i)=>({n:i+1,desk:x.desk,deliver:x.deliver}));
  const one=steps[0]||{desk:"desk-write",deliver:String(briefRaw||"").slice(0,180)};
  return [{n:1,desk:one.desk,deliver:"تجميع المعلومات والمصادر عن الموضوع"},{n:2,desk:one.desk,deliver:one.deliver}];
};
const planSteps=(j)=>Array.isArray(j&&j.steps)?j.steps.map((x,i)=>({n:Number(x&&x.n)||i+1,desk:String((x&&x.desk)||"desk-write"),deliver:String((x&&x.deliver)||"")})).filter(x=>x.deliver).slice(0,6):[];
const planCreate=async(env,db,briefRaw,briefFull,fileMedia)=>{
  let out=await aiSimple(env,PLAN_SYS,"الطلب: "+String(briefFull||"").slice(0,6000),800);
  let j=planParse(out)||{};
  if(!Array.isArray(j.steps)&&!Array.isArray(j.questions)){
    const out2=await aiSimple(env,"أعد JSON فقط، مفيش أي كلام تاني. لو الطلب ناقص: {\"ready\":false,\"questions\":[\"سؤال\",\"سؤال\"]}. لو الطلب واضح: {\"ready\":true,\"steps\":[{\"n\":1,\"desk\":\"desk-write\",\"deliver\":\"...\"}],\"result\":\"...\"}","الطلب: "+String(briefFull||"").slice(0,3000),600);
    const j2=planParse(out2)||{};
    if(Array.isArray(j2.steps)||Array.isArray(j2.questions))j=j2;
  }
  const pid="plan-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,6);
  const qs=Array.isArray(j.questions)?j.questions.map(x=>String(x||"").trim()).filter(Boolean).slice(0,3):[];
  let steps=planSteps(j);
  if(j.ready===true&&!steps.length){
    const out2=await aiSimple(env,PLAN_SYS,"الطلب: "+String(briefFull||"").slice(0,3000)+"\n\nالطلب واضح. اكتب الخطة بس: من ١ لـ ٤ خطوات، كل خطوة فيها المكتب وإيه اللي هيسلّمه.",600);
    const j2=planParse(out2)||{};
    steps=planSteps(j2);
    if(!j.result)j.result=String(j2.result||"");
  }
  if(j.ready===true&&!steps.length)steps=[{n:1,desk:"desk-write",deliver:String(briefRaw||"").slice(0,200)}];
  if(!steps.length&&!qs.length)steps=[{n:1,desk:"desk-write",deliver:String(briefRaw||"").slice(0,200)}];
  if(steps.length&&ARX.test(String(briefFull||briefRaw||""))){const fx=await planArabicFix(env,steps,String(j.result||""),String(j.title||""));steps=fx.steps;j.result=fx.result;j.title=fx.title}
  if(steps.length)steps=await ensureTwoSteps(env,steps,String(briefFull||briefRaw||""));
  const ready=(j.ready===true&&steps.length>=1)||(!qs.length&&steps.length>=1);
  const state=ready?"planned":"asking";
  await db.prepare("INSERT INTO plans(id,job_id,brief,state,questions,answers,steps,result,file_media,created_at,approved_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)")
    .bind(pid,"",String(briefRaw||"").slice(0,8000),state,JSON.stringify(ready?[]:qs),"",JSON.stringify(steps),String(j.result||"").slice(0,300),String(fileMedia||""),Date.now(),0).run();
  return {id:pid,state:state,questions:ready?[]:qs,steps:ready?steps:[],result:String(j.result||""),title:String(j.title||"").slice(0,80)};
};
const planFromAnswers=async(env,db,plan,answers)=>{
  let qs=[];try{qs=JSON.parse(plan.questions||"[]")}catch(e){}
  const ctx="الطلب الأصلي: "+String(plan.brief||"").slice(0,2500)+"\n\nأسئلة المدير:\n"+qs.map((q,i)=>(i+1)+") "+q).join("\n")+"\n\nأجوبة صاحب المكتب:\n"+(answers||[]).map((a,i)=>(i+1)+") "+a).join("\n");
  let out=await aiSimple(env,PLAN_SYS,ctx,800);
  let j=planParse(out)||{};
  let steps=planSteps(j);
  if(!steps.length){
    const out2=await aiSimple(env,"أعد JSON فقط بخطوات مرقّمة من ٢ لـ ٤ خطوات. كل خطوة فيها المكتب (desk-write أو desk-web أو desk-design أو desk-image أو desk-auto أو desk-ops أو dev-site) وإيه اللي هيسلّمه بالظبط. ممنوع أي كلام بره الـJSON.","{\"steps\":[{\"n\":1,\"desk\":\"...\",\"deliver\":\"...\"}],\"result\":\"...\"}\n\n"+ctx,700);
    const j2=planParse(out2)||{};
    steps=planSteps(j2);
    if(!j.result)j.result=String(j2.result||"");
  }
  if(steps.length&&ARX.test(String(plan.brief||""))){const fx=await planArabicFix(env,steps,String(j.result||""),String(j.title||""));steps=fx.steps;j.result=fx.result;j.title=fx.title}
  if(steps.length)steps=await ensureTwoSteps(env,steps,String(plan.brief||""));
  return {steps:steps,result:String(j.result||"").slice(0,300),title:String(j.title||"").slice(0,80)};
};
const planBlockText=(steps,result)=>{
  const list=(steps||[]).map((x,i)=>(Number(x.n)||i+1)+") "+String(x.desk||"")+" — "+String(x.deliver||"")).join("\n");
  return "\n\n[خطة معتمدة من صاحب المكتب، نفّذها بالترتيب ومتخرجش عنها. دي خطة داخلية للمكتب: ممنوع تكتب عناوينها أو أسماء خطواتها أو نصها جوه المخرج النهائي، والمخرج لازم يبقى النص المطلوب بس:\n"+list+(result?("\nالمخرج النهائي المتفق عليه: "+result):"")+"]";
};
const planAuth=async(db,req)=>{
  const row=await db.prepare("SELECT v FROM settings WHERE k='intake_pass'").first();
  if(!row)return false;
  const kk=(req.headers.get("x-intake-key")||"").trim();
  if(kk&&(await sha256hex(kk))===row.v)return true;
  const ckRaw=req.headers.get("cookie")||"";
  const ck=(ckRaw.split(/;\s*/).find(x=>x.startsWith("office_key="))||"").slice(11);
  let ckDec="";try{ckDec=decodeURIComponent(ck)}catch(e){ckDec=ck}
  if(!ckDec)return false;
  const h=await sha256hex(ckDec);
  if(h===row.v)return true;
  try{
    const ses=await db.prepare("SELECT id,expires_at,revoked_at FROM sessions WHERE hash=?").bind(h).first();
    if(ses&&!ses.revoked_at&&Number(ses.expires_at||0)>Date.now())return true;
  }catch(e){}
  return false;
};
const REVIEW_STRICT="أنت مراجع صارم لمخرج مكتب معماري. دورك تلاقي مشاكل في المضمون مش في الأسلوب: جملة مش مدعومة بمصدر أو دليل، تكرار لنفس المعنى، سطر مش بيجاوب على الطلب، كلام عام من غير رقم أو مثال، أو تناقض داخل المخرج. ممنوع تعلّق على اختيار الكلمات أو التنسيق أو النبرة. وفرّق بين حاجة حقيقية لمصدر وحاجة مش حقيقية: الأرقام والإحصاءات والدراسات والادعاءات الوقائعية عن العالم (سعر، تاريخ، نسبة، «أثبتت دراسة») لازم مصدر أو تتشال. أما الوصف والتفسير المعماري (الفراغ بيدي إحساس، ينظم الحركة، يعزز الهوية) فمش محتاج مصدر، لكن لازم يكون محدد ومش مكرر ومش عام فاضي. ممنوع تطلب مصدر على جملة وصفية. وممنوع تقبل «مستند إلى …» على جملة المصدر مش بيقولها. وكل تعليق لازم يقول إيه الناقص بالظبط: النقطة مفيهاش مكان، ولا مساحة، ولا نوع مبنى، ولا أثر على اللي جوه المكان. ومتقولش «جملة عامة» وخلاص: سمّي الناقص. واختبار التخصيص: لو السطر ينفع يتحط في أي مشروع تاني زي ما هو، يبقى فاضي ويستحق تعليق حتى لو مش غلط. أعد JSON فقط: {\"comments\":[{\"quote\":\"جملة حرفية من المخرج\",\"issue\":\"المشكلة فيها بالظبط\",\"kind\":\"unsupported أو repeat أو off-brief أو thin أو contradicts\"}]}. الاقتباس لازم يكون موجود حرفيًا في المخرج، ولازم ترجّع تعليقين على الأقل لو المخرج أطول من ٤٠٠ حرف. ودوّر على الخمسة دول قبل أي حاجة: (١) معنى متكرر في سطرين، (٢) سطر عام لدرجة إنه مش بيقول حاجة جديدة، (٣) سطر مش بيجاوب على اللي الطلب طلبه، (٤) رقم أو ادعاء وقائعي من غير سند، (٥) حشو هيكلي زي عنوان خطوة من خطة المكتب ظاهر جوه المخرج (مثال: «مسودة أولية للـ ٨ نقاط»)، (٦) نقطة مفيهاش مكان ولا مساحة ولا نوع مبنى ولا أثر على اللي جوه المكان، (٧) لو ده سكريبت: هوك ممكن يفتح أي فيديو عن أي موضوع، أو سطر مش بيضيف خطوة للحجة، أو سطر بيناقض موقف السكريبت. لو المخرج أطول من ٤٠٠ حرف لازم ترجّع تعليقين على الأقل من دول؛ ومتقولش إن مفيش مشاكل قبل ما تدوّر عليهم. لو مش لاقي مشكلة حقيقية، أعد بدل comments: {\"verdict\":\"CLEAN\",\"checked\":[{\"quote\":\"سطر من المخرج\",\"note\":\"ليه سليم\"}]} وسطر لكل نقطة، وممنوع تكتب CLEAN قبل ما تراجع كل سطر. ممنوع أي كلام بره الـJSON.";
const NO_INVENT="قاعدة ثابتة ممنوع تخترع مصدر أو مرجع أو دراسة أو رقم. لو التعليق بيقول إن الادعاء مش مدعوم، عندك تلات حلول بس: (١) تشيل الادعاء، (٢) تلطّفه لحاجة تقدر تدافع عنها من غير مصدر، (٣) تستشهد بمصدر موجود فعلًا في المادة المرفقة بالمهمة. أي مرجع مش موجود حرفيًا في المادة حرام، حتى لو اسمه حقيقي وسنته معقولة. ولو مفيش مصدر في المادة، شيل الادعاء أو لطّفه وقول في ردك إنك عملت كده. وممنوع تحط «مستند إلى» أو أي إحالة على جملة إلا لو المصدر موجود في المادة وبيقول الجملة دي بنفسها. ممنوع تنسب كذا جملة مختلفة لمصدر واحد. لو المصدر مش بيدعم الجملة، سيبها من غير مصدر أو شيلها، وممنوع تستلف ليها مصدر.";
const citedYears=(t)=>String(t||"").match(/(?:19|20)\d{2}/g)||[];
const inventCheck=(reply,material)=>{const ys=citedYears(reply);if(!ys.length)return "";const m=String(material||"");const miss=ys.filter(y=>m.indexOf(y)<0);return miss.length?("الرد بيستشهد بسنة ("+miss[0]+") مش موجودة في المادة المرفقة"):""};
const judgeReplies=async(env,cms,answers,material,revised)=>{
  const list=cms.map((c,i)=>{const a=answers.find(x=>Number(x&&x.n)===i+1)||answers[i]||{};return (i+1)+") «"+c.quote.slice(0,160)+"» — "+c.issue.slice(0,180)+"\n   رد المكتب: "+String((a&&a.reply)||"(مفيش رد)").slice(0,400)}).join("\n");
  const out=await aiSimple(env,"أنت المراجع اللي كتب التعليقات دي. دورك دلوقتي تتأكد إن كل تعليق اتقفل فعلًا، مش إن فيه رد وخلاص. التعليق يتقفل بس لو: الادعاء اتشال من المخرج، أو اتلطّف لحاجة مش محتاجة مصدر، أو الرد استشهد بمصدر موجود حرفيًا في المادة المرفقة. رد زي «أضفنا مرجع (اسم, سنة)» والمصدر ده مش موجود في المادة = التعليق مفتوح. الرد اللي بيوعد بحاجة بعدين = مفتوح. وكمان: لو الرد بيقول إن المكتب عدّل أو شال أو لطّف، لازم تلاقي التغيير ده فعلًا في المخرج بعد التعديل. لو الجملة اللي عليها التعليق لسه موجودة بنفس المعنى، التعليق مفتوح حتى لو الرد قال إنه اتصلح. ولو المكتب حط «مستند إلى …» على جملة، لازم المصدر ده يكون في المادة وبيقول الجملة؛ ومصدر واحد منسوب لأكتر من جملة = التعليق مفتوح. أعد JSON فقط: {\"verdicts\":[{\"n\":1,\"closed\":true,\"why\":\"سطر قصير\"}]}. ممنوع أي كلام بره الـJSON.","التعليقات وردود المكتب:\n"+list+"\n\nالمادة المرفقة بالمهمة (أي مصدر لازم يكون موجود هنا):\n"+String(material||"").slice(0,3000)+"\n\nالمخرج بعد تعديل المكتب:\n"+String(revised||material||"").slice(0,3000),700);
  const x=String(out||"");let o={};try{o=JSON.parse(x.slice(x.indexOf("{"),x.lastIndexOf("}")+1))||{}}catch(e){}
  const arr=Array.isArray(o.verdicts)?o.verdicts:[];
  const borrow=borrowHits(revised)>=3;
  return cms.map((c,i)=>{
    const a=answers.find(x=>Number(x&&x.n)===i+1)||answers[i]||{};
    const reply=String((a&&a.reply)||"").trim();
    if(!reply)return {n:i+1,closed:false,why:"مفيش رد",fab:false};
    const inv=inventCheck(reply,material);
    if(inv)return {n:i+1,closed:false,why:inv,fab:true};
    if(!arr.length)return {n:i+1,closed:null,why:"",fab:false};
    if(borrow)return {n:i+1,closed:false,why:"مصدر واحد منسوب لأكتر من جملة في المخرج",fab:false};
    const v=arr.find(x=>Number(x&&x.n)===i+1)||arr[i]||{};
    return {n:i+1,closed:(v.closed===true),why:String(v.why||"").slice(0,160),fab:false};
  });
};
const borrowHits=(t)=>(String(t||"").match(/مستند\s*إلى/g)||[]).length;
const AR_NUM={"٠":0,"١":1,"٢":2,"٣":3,"٤":4,"٥":5,"٦":6,"٧":7,"٨":8,"٩":9};
const wantedCount=(brief)=>{const m=String(brief||"").match(/([0-9٠-٩]{1,2})\s*(?:نقط|نقاط|عناصر|بنود|سطور|أسطر)/);if(!m)return 0;let v=0;for(const ch of m[1])v=v*10+(AR_NUM[ch]!==undefined?AR_NUM[ch]:Number(ch));return (v>=2&&v<=20)?v:0};
const countItems=(t)=>{let n=0;for(const l of String(t||"").split("\n")){if(/^\s*(?:[-*•]|\d{1,2}[.)])\s+\S/.test(l))n++}return n};
const normSc=(t)=>String(t||"").replace(/[*#_>\-]/g,"").replace(/[٠-٩0-9]+/g,"").replace(/\s+/g," ").trim();
const isScaffoldLine=(l,steps)=>{
  const t=String(l||"").trim();
  if(!/^(#{1,6}\s|\*\*)/.test(t))return false;
  if(/desk/i.test(t))return true;
  const n=normSc(t);
  return (steps||[]).some(x=>{const d=normSc(x&&x.deliver);if(!d||d.length<8)return false;const dw=d.split(" ").slice(0,4).join(" ");return n.indexOf(dw)>=0||d.indexOf(n)>=0});
};
const stripScaffold=(body,steps)=>{
  const lines=String(body||"").split("\n");
  const idx=[];lines.forEach((l,i)=>{if(isScaffoldLine(l,steps))idx.push(i)});
  if(!idx.length)return body;
  const tail=lines.slice(idx[idx.length-1]+1).join("\n").trim();
  const cut=(tail.length>=80)?tail:String(body||"");
  return cut.replace(/\n{3,}/g,"\n\n").trim();
};
const normTxt=(t)=>String(t||"").replace(/[\u064B-\u0652]/g,"").replace(/[إأآا]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/[^\p{L}\p{N} ]/gu," ").replace(/\s+/g," ").trim().toLowerCase();
const AR_STOP=new Set("في من على عن الي إلى مع او أو ثم قد كان كانت هو هي هم ان أن إن ما لا لم لن ده دي دا كل بعض غير بين عند لدي لدى حيث كما لكن بل ولا وان وإن هذا هذه ذلك تلك التي الذي الذين وهو وهي فيه فيها به بها له لها منه منها".split(" "));
const toks=(t)=>normTxt(t).split(" ").filter(w=>w.length>=3&&!AR_STOP.has(w));
const relevanceOk=(point,quote)=>{
  const a=new Set(toks(point)), b=new Set(toks(quote));
  if(!a.size||!b.size)return false;
  let hit=0;for(const w of b){if(a.has(w))hit++}
  return hit>=2;
};
const bodyPoints=(body)=>String(body||"").split("\n").map(l=>l.trim()).filter(l=>/^([-*•]|\d{1,2}[.)])\s+\S/.test(l));
const verifySupport=(arr,pts,srcs)=>{
  const ok=[];
  for(const it of (arr||[])){
    const n=Number(it&&it.n), si=Number(it&&it.src), q=String((it&&it.quote)||"").trim();
    if(!(n>=1&&n<=pts.length)||!(si>=1&&si<=srcs.length))continue;
    if(q.length<15)continue;
    const hay=normTxt(srcs[si-1].snippet||"");
    if(!hay.includes(normTxt(q)))continue;
    if(!relevanceOk(pts[n-1]||"",q))continue;
    if(ok.some(x=>x.n===n))continue;
    ok.push({n:n,src:si,quote:q.slice(0,220)});
  }
  return ok;
};
const supportPass=async(env,body,sources)=>{
  const pts=bodyPoints(body);
  const srcs=(sources||[]).filter(x=>String((x&&x.snippet)||"").trim().length>=40);
  if(!pts.length||!srcs.length)return {ok:[],srcs:srcs};
  const mat=srcs.map((x,i)=>(i+1)+") "+(x.title||"")+"\n"+(x.snippet||"")).join("\n\n");
  const out=await aiSimple(env,"أنت تتحقق من إسناد. عندك نقاط مكتوبة ومصادر بمقتطفاتها. لكل نقطة: هل فيه جملة موجودة حرفيًا في مقتطف مصدر بتدعم النقطة دي؟ أعد JSON فقط: {\"support\":[{\"n\":1,\"src\":2,\"quote\":\"الجملة الحرفية من المقتطف\"}]}. النقطة اللي مش مدعومة سيبها بره الليستة. الاقتباس لازم يكون موجود حرفيًا في المقتطف، وممنوع تأليف اقتباس. ممنوع أي كلام بره الـJSON.","النقاط:\n"+pts.map((l,i)=>(i+1)+") "+l.slice(0,200)).join("\n")+"\n\nالمصادر:\n"+mat.slice(0,3500),800);
  let arr=[];try{const x=String(out||"");const o=JSON.parse(x.slice(x.indexOf("{"),x.lastIndexOf("}")+1))||{};arr=Array.isArray(o.support)?o.support:[]}catch(e){}
  return {ok:verifySupport(arr,pts,srcs),srcs:srcs};
};
const decorateSupport=async(env,body,sources,preSupport)=>{
  try{
    const b=String(body||"");
    if(b.length<200)return body;
    if(b.includes("أمثلة اجتهاد من المكتب")||b.includes("إيه المدعوم وإيه اجتهاد المكتب"))return body;
    const srcs=(sources||[]).filter(x=>String((x&&x.snippet)||"").trim().length>=40);
    let sp=null;
    if(Array.isArray(preSupport)&&preSupport.length&&srcs.length)sp={ok:verifySupport(preSupport,bodyPoints(b),srcs),srcs:srcs};
    if(!sp)sp=await supportPass(env,b,sources);
    const pts=bodyPoints(b);
    const sup=new Set(((sp&&sp.ok)||[]).map(x=>x.n));
    const unsup=pts.map((l,i)=>i+1).filter(n=>!sup.has(n));
    if(sp&&sp.ok&&sp.ok.length){
      const parts=sp.ok.map(x=>"النقطة "+x.n+" («"+String(x.quote).slice(0,110)+"» — "+String(((sp.srcs||[])[x.src-1]||{}).url||"")+")");
      let blk="\n\n**إيه المدعوم وإيه اجتهاد المكتب**\n- مدعوم بمصدر: "+parts.join(" / ");
      if(unsup.length)blk+="\n- اجتهاد المكتب مش من المصدر: النقاط "+unsup.join("، ")+" — دي حجّتك إنت تدافع عنها.";
      return b+blk;
    }
    const note="> النقط دي أمثلة اجتهاد من المكتب، مش أدلة من الطلب. لو هتستخدمها في التقديم، اعتبر الادعاءات اللي فيها حجّتك إنت تدافع عنها.";
    const ls=b.split("\n");
    let at=0;for(let i=0;i<ls.length;i++){if(/^(#{1,6}\s|\*\*)/.test(ls[i].trim())){at=i+1;break}}
    ls.splice(at,0,"",note);
    return ls.join("\n").replace(/\n{3,}/g,"\n\n").trim();
  }catch(e){return body}
};
const PLACE_RE=/(مدخل|فناء|بهو|صالة|ساحة|فصل|مدرسة|مستشفى|مكتب|سكن|مسجد|جامع|ملعب|سوق|رصيف|ممر|سلم|درج|شرفة|سطح|حوش|محطة|مطار|معرض|متحف|مسرح|مقهى|مطعم|حديقة|مبنى|مبان|طابق|واجهة|نافذة|باب|حائط|سقف|استقبال|كوريدور|أتيليه|ورشة|مخزن|جراج|مصعد|ميدان|شارع|حي|قرية|كمبوند|جناح|قاعة|مصلّى|مظلة)/;
const thinLines=(body)=>{
  const ls=String(body||"").split("\n").map(l=>l.trim()).filter(l=>/^([-*•]|\d{1,2}[.)])\s+\S/.test(l));
  if(ls.length<3)return {n:0,total:ls.length,thin:[]};
  const thin=ls.filter(l=>!PLACE_RE.test(l));
  return {n:thin.length,total:ls.length,thin:thin};
};
const pickComments=(txt)=>{
  const x=String(txt||"");const a=x.indexOf("{");const b=x.lastIndexOf("}");
  if(a<0||b<=a)return [];
  let o=null;try{o=JSON.parse(x.slice(a,b+1))}catch(e){return []}
  const arr=Array.isArray(o&&o.comments)?o.comments:[];
  const ok={"unsupported":1,"repeat":1,"off-brief":1,"thin":1,"contradicts":1};
  return arr.filter(c=>c&&String(c.quote||"").trim()&&String(c.issue||"").trim()).map(c=>({quote:String(c.quote).slice(0,300),issue:String(c.issue).slice(0,300),kind:ok[String(c.kind||"")]?String(c.kind):"thin"})).slice(0,4);
};
const storeReviewDraft=async(db,jid,body)=>{
  const mid="dr-"+jid;
  const b64=btoa(unescape(encodeURIComponent(String(body||""))));
  const ch=Math.ceil(b64.length/900000)||1;
  await db.prepare("INSERT OR REPLACE INTO media(id,mime,bytes,chunks,created_at) VALUES(?,?,?,?,?)").bind(mid,"text/plain",String(body||"").length,ch,Date.now()).run();
  await db.prepare("DELETE FROM media_chunks WHERE id=?").bind(mid).run();
  for(let i=0;i<ch;i++)await db.prepare("INSERT INTO media_chunks(id,seq,data) VALUES(?,?,?)").bind(mid,i,b64.slice(i*900000,(i+1)*900000)).run();
  await db.prepare("INSERT OR REPLACE INTO artifacts(id,job_id,name,mime,bytes,media_id,state,created_at) VALUES(?,?,?,?,?,?,?,?)").bind("art-dr-"+jid,jid,"مسودة مستنية مراجعة.txt","text/plain",String(body||"").length,mid,"review_draft",Date.now()).run();
  return mid;
};
const readDraftText=async(db,jid)=>{
  const a=await db.prepare("SELECT media_id FROM artifacts WHERE job_id=? AND state='review_draft' LIMIT 1").bind(jid).first();
  if(!a||!a.media_id)return "";
  const rows=(await db.prepare("SELECT data FROM media_chunks WHERE id=? ORDER BY seq").bind(String(a.media_id)).all()).results||[];
  const b64=rows.map(x=>String(x.data||"")).join("");
  try{return new TextDecoder().decode(Uint8Array.from(atob(b64),c=>c.charCodeAt(0)))}catch(e){return ""}
};
const drainReviewWaits=async(env,db,limit)=>{
  const q=(await db.prepare("SELECT id,title,brief,lane FROM jobs WHERE state='review_wait' ORDER BY created_at ASC LIMIT ?").bind(limit||1).all().catch(()=>({results:[]}))).results||[];
  const out=[];
  for(const r of q){
    const probe=await aiSimple(env,"أعد كلمة واحدة فقط: تم","اختبار",8);
    if(!probe)break;
    const brief=String(r.brief||"");
    const body=await readDraftText(db,r.id);
    if(!body||body.length<40){
      await db.prepare("UPDATE jobs SET state='blocked' WHERE id=?").bind(r.id).run();
      await db.prepare("INSERT OR REPLACE INTO reviews(id,job_id,task_id,verdict,round,max_rounds,notes,ts) VALUES(?,?,?,?,?,?,?,?)").bind(r.id+"-rw",r.id,r.id+"-mgr","STOP",1,2,"مسودة المراجعة مش موجودة، فالمهمة محتاجة إعادة إرسال.",Date.now()).run();
      out.push({id:r.id,result:"blocked_no_draft"});
      continue;
    }
    const strict=await aiSimple(env,REVIEW_STRICT,"المخرج:\n"+body.slice(0,6000),700);
    if(!String(strict||"").trim()){out.push({id:r.id,result:"still_waiting"});break}
    const cms=pickComments(strict);
    if(cms.length<2){
      await db.prepare("UPDATE jobs SET state='blocked' WHERE id=?").bind(r.id).run();
      await db.prepare("INSERT OR REPLACE INTO reviews(id,job_id,task_id,verdict,round,max_rounds,notes,ts) VALUES(?,?,?,?,?,?,?,?)").bind(r.id+"-rw",r.id,r.id+"-mgr","STOP",2,2,"المراجع ما طلّعش تعليقات على مخرج بالطول ده، فمش هيتسلّم من غير مراجعة حقيقية.",Date.now()).run();
      out.push({id:r.id,result:"blocked_no_comments"});
      continue;
    }
    const list=cms.map((c,i)=>(i+1)+") «"+c.quote.slice(0,160)+"» — "+c.issue.slice(0,200)).join("\n");
    const ansSys="أنت المكتب اللي كتب المخرج. لكل تعليق رد مختصر، ولو المخرج محتاج تعديل اعد كتابته كامل. أعد JSON فقط: {\"answers\":[{\"n\":1,\"reply\":\"...\"}],\"revised\":\"المخرج كامل\"}. "+NO_INVENT;
    const ansr=await aiSimple(env,ansSys,"التعليقات:\n"+list+"\n\nالمخرج:\n"+body.slice(0,7000),3000);
    let aj={};try{const x=String(ansr||"");aj=JSON.parse(x.slice(x.indexOf("{"),x.lastIndexOf("}")+1))||{}}catch(e){}
    let answers=Array.isArray(aj.answers)?aj.answers:[];
    let jv=await judgeReplies(env,cms,answers,body,body);
    let openV=jv.filter(v=>v.closed===false);
    if(openV.length){
      const oList=cms.filter((c,i)=>openV.some(v=>v.n===i+1)).map((c,i)=>{const v=openV[i]||{};return (c.n||(i+1))+") «"+c.quote.slice(0,160)+"» — المراجع لسه مش مقتنع: "+String(v.why||"الرد مش بيقفل التعليق")}).join("\n");
      const r2=await aiSimple(env,ansSys,"التعليقات دي لسه مفتوحة، وردك السابق ما اقنعش المراجع:\n"+oList+"\n\nالمخرج:\n"+body.slice(0,6000),3000);
      let aj2={};try{const x=String(r2||"");aj2=JSON.parse(x.slice(x.indexOf("{"),x.lastIndexOf("}")+1))||{}}catch(e){}
      const a2=Array.isArray(aj2.answers)?aj2.answers:[];
      if(a2.length){answers=answers.map((a,i)=>a2.find(y=>Number(y&&y.n)===Number(a&&a.n))||a);a2.forEach(y=>{if(!answers.some(a=>Number(a&&a.n)===Number(y&&y.n)))answers.push(y)})}
      if(String(aj2.revised||"").trim().length>200)aj.revised=aj2.revised;
      jv=await judgeReplies(env,cms,answers,body,body);
      openV=jv.filter(v=>v.closed===false);
    }
    const open=openV.length;
    const fab=openV.filter(v=>v.fab).length;
    const noReply=openV.filter(v=>v.why==="مفيش رد").length;
    if(cms.length&&noReply===cms.length){
      await db.prepare("INSERT OR REPLACE INTO reviews(id,job_id,task_id,verdict,round,max_rounds,notes,ts) VALUES(?,?,?,?,?,?,?,?)").bind(r.id+"-rw",r.id,r.id+"-mgr","WAIT",2,2,"المراجعة مستنية كوتة — المكتب مستني الموديل يرد على تعليقات المراجع. مفيش حكم على الشغل لسه.",Date.now()).run();
      out.push({id:r.id,result:"still_waiting_answer"});
      continue;
    }
    for(let i=0;i<cms.length;i++){
      const a=answers.find(x=>Number(x&&x.n)===i+1)||answers[i]||{};
      const reply=String((a&&a.reply)||"").trim().slice(0,400);
      const v=jv[i]||{};
      const st=(v.closed===false)?"open":(reply?"answered":"open");
      await db.prepare("INSERT OR REPLACE INTO comments(id,job_id,quote,issue,kind,reply,state,ts) VALUES(?,?,?,?,?,?,?,?)").bind(r.id+"-c"+(i+1),r.id,cms[i].quote,cms[i].issue,cms[i].kind,reply,st,Date.now()).run();
    }
    if(open){
      const first=openV[0]||{};
      const q=(cms[first.n-1]||{}).quote||"";
      await db.prepare("UPDATE jobs SET state='blocked' WHERE id=?").bind(r.id).run();
      await db.prepare("INSERT OR REPLACE INTO reviews(id,job_id,task_id,verdict,round,max_rounds,notes,ts) VALUES(?,?,?,?,?,?,?,?)").bind(r.id+"-rw",r.id,r.id+"-mgr","STOP",2,2,((fab?"رد المكتب اخترع مصدر مش في المادة: ":"المراجع لسه مش مقتنع بخصوص: ")+"«"+String(q).slice(0,90)+"» — "+String(first.why||"").slice(0,70)).slice(0,180),Date.now()).run();
      out.push({id:r.id,result:"blocked_open_comment",open:open,fab:fab});
      continue;
    }
    const revised=String(aj.revised||"").trim();
    let finalBody=revised.length>200?revised:body;
    const wantD=wantedCount(r.brief);
    if(wantD){
      let haveD=countItems(finalBody);
      if(haveD<wantD){
        const addD=await aiSimple(env,"أنت المكتب. المخرج لازم يكون فيه "+wantD+" نقطة، وفيه "+haveD+" بس. ضيف "+(wantD-haveD)+" نقطة جديدة مش مكررة وبنفس الأسلوب. أعد المخرج كامل بس، وممنوع تخترع مصدر.","المخرج:\n"+finalBody.slice(0,6000),2500);
        const nbD=String(addD||"").trim();
        if(nbD.length>=40)finalBody=nbD;
        haveD=countItems(finalBody);
        if(haveD<wantD){
          await db.prepare("UPDATE jobs SET state='blocked' WHERE id=?").bind(r.id).run();
          await db.prepare("INSERT OR REPLACE INTO reviews(id,job_id,task_id,verdict,round,max_rounds,notes,ts) VALUES(?,?,?,?,?,?,?,?)").bind(r.id+"-rw",r.id,r.id+"-mgr","STOP",2,2,("المخرج ناقص: الطلب "+wantD+" نقطة والمخرج فيه "+haveD+". المهمة واقفة بدل ما يتسلّم ناقص.").slice(0,180),Date.now()).run();
          out.push({id:r.id,result:"blocked_short"});
          continue;
        }
      }
    }
    try{const ds=await loadSrcs(db,r.id);finalBody=await decorateSupport(env,finalBody,ds)}catch(e){}
    const mid="dl-"+r.id;
    const b64=btoa(unescape(encodeURIComponent(finalBody)));
    const ch=Math.ceil(b64.length/900000)||1;
    await db.prepare("INSERT OR REPLACE INTO media(id,mime,bytes,chunks,created_at) VALUES(?,?,?,?,?)").bind(mid,"text/plain",finalBody.length,ch,Date.now()).run();
    await db.prepare("DELETE FROM media_chunks WHERE id=?").bind(mid).run();
    for(let i=0;i<ch;i++)await db.prepare("INSERT INTO media_chunks(id,seq,data) VALUES(?,?,?)").bind(mid,i,b64.slice(i*900000,(i+1)*900000)).run();
    const fname="deliverable-"+String(r.id).replace(/[^a-z0-9]+/gi,"-").slice(-12)+".md";
    await db.prepare("INSERT OR REPLACE INTO artifacts(id,job_id,name,mime,bytes,media_id,state,created_at) VALUES(?,?,?,?,?,?,?,?)").bind("art-"+r.id,r.id,fname,"text/plain",finalBody.length,mid,"live",Date.now()).run();
    await db.prepare("DELETE FROM artifacts WHERE job_id=? AND state='review_draft'").bind(r.id).run();
    const note=(open?("تسليم بملاحظات مفتوحة · تعليقات: "+cms.length+" · مفتوح: "+open):("تعليقات: "+cms.length+" · اتجاوب: "+(cms.length-open))).slice(0,140);
    await db.prepare("INSERT OR REPLACE INTO reviews(id,job_id,task_id,verdict,round,max_rounds,notes,ts) VALUES(?,?,?,?,?,?,?,?)").bind(r.id+"-rw",r.id,r.id+"-mgr","CONTINUE",2,2,note,Date.now()).run();
    await db.prepare("UPDATE jobs SET state='done' WHERE id=?").bind(r.id).run();
    out.push({id:r.id,result:"delivered",comments:cms.length,open:open});
  }
  return out;
};
const intakeRun=async(env,db,brief,briefRaw,planSteps)=>{
  const t0=Date.now();
  const AI_ATTEMPT_MS=25000, JOB_MAX_MS=150000;
  const timedOut=()=>Date.now()-t0>JOB_MAX_MS;
  const jid="job-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,6);
  const cls=classifyBrief(briefRaw||brief);
  let title=cleanTxt(brief).replace(/\s+/g," ");
  if(title.length>72){title=title.slice(0,72);const sp=title.lastIndexOf(" ");if(sp>30)title=title.slice(0,sp);title+="…"}
  await db.prepare("INSERT INTO jobs(id,title,brief,state,created_at,lane) VALUES(?,?,?,?,?,?)").bind(jid,title,brief,"running",Date.now(),"local").run();
  const ev=async(kind,text,desk)=>db.prepare("INSERT INTO events(id,job_id,desk_id,ts,kind,text) VALUES(?,?,?,?,?,?)")
    .bind("ev-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7),jid,desk||null,Date.now(),kind,String(text).slice(0,400)).run();
  await db.prepare("INSERT INTO desks(id,job_id,name,role,step,step_no,steps_total,state,started_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?)")
    .bind(jid+"-mgr",jid,"المدير","يوزّع المهمة على المكاتب","بيوزّع المهمة",0,3,"running",Date.now(),Date.now()).run();
  await ev("intake","وصلت مهمة جديدة: "+title);
  const logUse=async(provider,ok,ms,cin,cout,err)=>db.prepare("INSERT INTO llm_usage(id,ts,model,ok,latency_ms,chars_in,chars_out,client,err) VALUES(?,?,?,?,?,?,?,?,?)")
    .bind("llm-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7),Date.now(),provider,ok?1:0,ms,cin,cout,"intake",err||"").run().catch(()=>{});
  const sleepMs=(ms)=>new Promise(r=>setTimeout(r,ms));
  const aiCallOnce=async(p,k,system,user,maxTokens)=>{
    const st=Date.now(); let ac=null,tid=null;
    try{
      ac=new AbortController(); tid=setTimeout(()=>ac.abort(),AI_ATTEMPT_MS);
      const r=await fetch(p.url(p.model),{method:"POST",headers:p.headers(k),body:JSON.stringify(p.body(system,user,maxTokens)),signal:ac.signal});
      const txt=await r.text();
      if(!r.ok){await logUse(p.id,0,Date.now()-st,system.length+user.length,0,txt.slice(0,120));return{text:"",retry:(r.status===429||r.status>=500)}}
      let j={};try{j=JSON.parse(txt)}catch(e){}
      const out=String(p.pick(j)||"").trim();
      await logUse(p.id,out?1:0,Date.now()-st,system.length+user.length,out.length,out?"":"empty");
      return{text:out,retry:!out};
    }catch(e){
      await logUse(p.id,0,Date.now()-st,system.length+user.length,0,String(e).slice(0,120));
      return{text:"",retry:true};
    }finally{if(tid)clearTimeout(tid)}
  };
  const aiText=async(system,user,maxTokens)=>{
    const errors=[];
    for(let pass=1;pass<=2;pass++){
      if(timedOut()){errors.push("job_deadline");break}
      for(const pid of PROVIDER_ORDER){
        if(timedOut())break;
        const p=PROVIDERS.find(x=>x.id===pid); if(!p)continue;
        const k=env[p.key]; if(!k){errors.push(p.id+":no-key");continue}
        for(let att=1;att<=2;att++){
          if(timedOut())break;
          const r=await aiCallOnce(p,k,system,user,maxTokens);
          if(r.text)return{text:r.text,provider:p.id};
          errors.push(p.id+":"+(r.retry?"busy":"empty"));
          if(!r.retry)break;
          if(att===1)await sleepMs(500);
        }
      }
      if(pass===1&&!timedOut())await sleepMs(1200);
    }
    if(!timedOut()){
      try{
        const st=Date.now();
        const r=await Promise.race([env.AI.run("@cf/meta/llama-3.3-70b-instruct-fp8-fast",{messages:[{role:"system",content:system},{role:"user",content:user}],max_tokens:maxTokens}),new Promise((_,rj)=>setTimeout(()=>rj(new Error("timeout")),AI_ATTEMPT_MS))]);
        const out=String((r&&r.response)||"").trim();
        await logUse("workers-ai",out?1:0,Date.now()-st,system.length+user.length,out.length,out?"":errors.join(","));
        if(out)return{text:out,provider:"workers-ai"};
      }catch(e){errors.push("workers-ai:err")}
    }
    return{text:"",provider:null,errors,exhausted:true};
  };
  const aiImage=async(prompt)=>{
    try{
      const r=await env.AI.run("@cf/black-forest-labs/flux-1-schnell",{prompt,steps:4});
      const b64=r&&(r.image||r.result&&r.result.image);
      if(b64)return{b64:String(b64)};
    }catch(e){}
    return{b64:null};
  };
  const storeArtifact=async(bytesB64,mime,ext)=>{
    const mid="dl-"+jid, chunks=Math.ceil(bytesB64.length/900000)||1;
    await db.prepare("INSERT OR REPLACE INTO media(id,mime,bytes,chunks,created_at) VALUES(?,?,?,?,?)").bind(mid,mime,Math.floor(bytesB64.length*3/4),chunks,Date.now()).run();
    await db.prepare("DELETE FROM media_chunks WHERE id=?").bind(mid).run();
    for(let i=0;i<chunks;i++){await db.prepare("INSERT INTO media_chunks(id,seq,data) VALUES(?,?,?)").bind(mid,i,bytesB64.slice(i*900000,(i+1)*900000)).run()}
    const fname="deliverable-"+jid.replace(/[^a-z0-9]+/gi,"-").slice(-12)+"."+ext;
    await db.prepare("INSERT OR REPLACE INTO artifacts(id,job_id,name,mime,bytes,media_id,state,created_at) VALUES(?,?,?,?,?,?,?,?)")
      .bind("art-"+jid,jid,fname,mime,Math.floor(bytesB64.length*3/4),mid,"live",Date.now()).run();
    return{mid,fname,file:"/media/"+mid};
  };
  // machine-only work: say so plainly, do not fake it
  if(cls.kind==="machine"){
    const note="دي محتاجة جهاز: "+cls.why+". اتسجّلت لتيم "+(/فيديو|مونتاج|رندر|موشن/.test(brief)?"المونتاج":(/صوت|فويس|موسيقى|تعليق/.test(brief)?"الصوت":"المونتاج"))+"، مش هتتنفّذ على الموديل المجاني.";
    await db.prepare("UPDATE jobs SET state=? WHERE id=?").bind("blocked",jid).run();
    await db.prepare("UPDATE desks SET state=?,step=?,updated_at=? WHERE id=?").bind("failed",note,Date.now(),jid+"-mgr").run();
    await db.prepare("INSERT INTO reviews(id,job_id,task_id,verdict,round,max_rounds,notes,ts) VALUES(?,?,?,?,?,?,?,?)").bind(jid+"-r1",jid,jid+"-mgr","STOP",1,2,note,Date.now()).run();
    await ev("review","المراجع: STOP — "+note,jid+"-mgr");
    return{ok:true,job_id:jid,state:"blocked",title,desk:"المدير",desk_id:"manager",task:brief,verdict:"STOP",notes:note,file:null,kind:cls.kind,ms:Date.now()-t0};
  }
  const planDesk=(Array.isArray(planSteps)&&planSteps.length&&DESK_LABEL[String(planSteps[0].desk||"")])?String(planSteps[0].desk):"";
  const mgr=planDesk?{text:"",provider:"plan"}:(await aiText("أنت مدير مكتب تنفيذي. المكاتب المتاحة: desk-web (صفحات ومواقع), dev-site (فحص موقع), desk-auto (أتمتة), desk-design (تصميم وهوية), desk-image (صور), desk-write (كتابة وبحث), desk-ops (تشغيل). أعد JSON فقط: {\"desk\":\"معرّف المكتب\",\"task\":\"جملة واحدة بالعربي\",\"title\":\"عنوان قصير\"}",brief,200));
  if(timedOut()&&String(body||"").trim().length>=120){
    const note="المهمة خدت وقت أطول من المسموح، والمخرج اتحفظ كمسودة. المراجعة هتتم لوحدها أول ما الموديل يرد.";
    await db.prepare("UPDATE jobs SET state='review_wait' WHERE id=?").bind(jid).run();
    try{await saveSrcs(db,jid,sources)}catch(e){}
    try{await storeReviewDraft(db,jid,body)}catch(e){}
    await db.prepare("INSERT OR REPLACE INTO reviews(id,job_id,task_id,verdict,round,max_rounds,notes,ts) VALUES(?,?,?,?,?,?,?,?)").bind(jid+"-r1",jid,jid+"-mgr","WAIT",1,2,note,Date.now()).run();
    await ev("review","المراجع: WAIT — "+note,jid+"-mgr");
    return{ok:true,job_id:jid,state:"review_wait",title,desk:"المدير",desk_id:"manager",task:brief,verdict:"WAIT",notes:note,file:null,kind:cls.kind,ms:Date.now()-t0};
  }
  if(timedOut()){const note="المهمة خدت وقت أطول من المسموح، فوقفتها بدل ما تفضل معلّقة من غير نتيجة. جرّب تبعتها تاني.";
    await db.prepare("UPDATE jobs SET state=?").bind("blocked",jid).run();
    await db.prepare("UPDATE desks SET state=?,step=?,updated_at=? WHERE id=?").bind("failed",note,Date.now(),jid+"-mgr").run();
    await db.prepare("INSERT INTO reviews(id,job_id,task_id,verdict,round,max_rounds,notes,ts) VALUES(?,?,?,?,?,?,?,?)").bind(jid+"-r1",jid,jid+"-mgr","STOP",1,2,note,Date.now()).run();
    await ev("review","المراجع: STOP — "+note,jid+"-mgr");
    return{ok:true,job_id:jid,state:"blocked",title,desk:"المدير",desk_id:"manager",task:brief,verdict:"STOP",notes:note,file:null,kind:cls.kind,ms:Date.now()-t0}}
  let mj={};try{mj=jparse(mgr.text)||{}}catch(e){}
  const deskId=planDesk||(DESK_LABEL[mj.desk]?mj.desk:(cls.kind==="image"?"desk-image":(cls.kind==="csv"?"desk-auto":(cls.kind==="html"?"desk-web":"desk-write"))));
  const task=(planDesk?String((planSteps[0]&&planSteps[0].deliver)||""):(cleanTxt(mj.task)||"نفّذ الطلب كما هو مكتوب")).slice(0,300);
  const mtitle=(cleanTxt(mj.title)||"").slice(0,80);
  if(mtitle){title=mtitle;await db.prepare("UPDATE jobs SET title=? WHERE id=?").bind(title,jid).run()}
  await db.prepare("UPDATE desks SET state=?,step=?,updated_at=? WHERE id=?").bind("done","وزّع المهمة على: "+DESK_LABEL[deskId],Date.now(),jid+"-mgr").run();
  const org=(await db.prepare("SELECT * FROM org WHERE id=?").bind(deskId).first())||{};
  const did=jid+"-"+deskId;
  await db.prepare("INSERT INTO desks(id,job_id,name,role,step,step_no,steps_total,state,provider,started_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?)")
    .bind(did,jid,org.name||DESK_LABEL[deskId],org.role||"",task,1,3,"running",mgr.provider||"workers-ai",Date.now(),Date.now()).run();
  await ev("assign","اتوزّعت على "+DESK_LABEL[deskId]+": "+task,did);
  let art=null,verdict="CONTINUE",notes="",body="",sources=[],srcTrace="",pickText="",roundTwo=false,strictRaw="",strictOk=false,specNote="",revSupport=null;
  if(cls.kind==="image"){
    const tr=await aiText("أنت تكتب وصف بصري لمولّد صور إنجليزي. حوّل الطلب لوصف واحد بالإنجليزي، ٣٠ كلمة كحد أقصى: الموضوع، المكان، الضوء، الزاوية، والمزاج. أعد الوصف فقط بلا شرح وبلا عنوان.","الطلب: "+brief,140);
    const vis=String(tr.text||"").replace(/\s+/g," ").trim().slice(0,300);
    const visEn=/[a-zA-Z]{4}/.test(vis)?vis:"architectural visualisation, "+brief;
    const img=await aiImage(visEn);
    if(!img.b64){
      notes="موديل الصور ما رجّعش صورة. المهمة اتسجّلت ومحتاجة إعادة.";
      verdict="STOP";
    }else{
      const raw64=String(img.b64).replace(/^data:[^;]+;base64,/,"");
      const isJpg=raw64.startsWith("/9j/");
      art=await storeArtifact(raw64,isJpg?"image/jpeg":"image/png",isJpg?"jpg":"png");
      notes=("اتولّدت من الوصف الإنجليزي: «"+visEn.slice(0,70)+"». مفيش مراجعة بصرية، شوفها قبل الاستخدام.").slice(0,180);
    }
  } else {
    const spec=cls.kind==="html"?"صفحة HTML كاملة في ملف واحد، عربي RTL، CSS داخلي، بلا أي مكتبات خارجية، جاهزة تفتح في المتصفح. اكتب HTML فقط بلا شرح."
      :(cls.kind==="csv"?"أعد CSV فقط: سطر العناوين ثم الصفوف، فاصلة بين الأعمدة، بلا شرح وبلا أي كلام قبله أو بعده."
      :"أعد نص ماركداون منظّم بعناوين في سطور منفصلة.");
    const GEN_TOK=cls.kind==="html"?2600:3400;
    const gsys="النهاردة "+new Date().toISOString().slice(0,10)+". أنت "+(org.name||DESK_LABEL[deskId])+" في المكتب، مكتب تصميم معماري في الإسكندرية. نفّذ المهمة بالعربي المصري زي ما صاحب المكتب بيكتب. "+(SCRIPT_RX.test(String(briefRaw||"")+" "+String(brief||""))?SCRIPT_RULES:"")+(cls.kind==="md"?"كل نقطة لازم تقول حاجة محددة: فين بتظهر بالظبط (نوع المكان أو المساحة أو المبنى) وإيه اللي بيتغير للإنسان اللي جوه المكان. ممنوع جملة تنفع في أي مشروع تاني زي «بيدي إحساس بالراحة» أو «يعزز الهوية» من غير مكان ونتيجة. لو عايز تبقى محدد اتكلم عن نوع المكان (مدخل مدرسة، فناء مسجد، بهو مستشفى، ساحة سكن)، وممنوع تذكر مبنى أو مشروع بالاسم إلا لو موجود في المادة اللي معاك. ":"")+spec+" لو الطلب مش عن التصميم المعماري، نفّذه زي ما هو. ممنوع تكتب placeholders زي «اسم المكتب» أو «اسم الشركة» أو «العميل»: اسم المكتب «المكتب». ممنوع تخترع أرقام تليفون أو عناوين أو إيميلات أو أسعار أو أسماء عملاء مش موجودة في الطلب. ممنوع تخترع لينكات أو روابط تحميل أو مصادر: استخدم بس اللينكات اللي في الطلب، ولو الطلب طالب مصادر: استخدم بس اللينكات اللي في «مصادر متحققة» في آخر الرسالة، ومتخترعش لينكات ومتستخدمش لينكات من معرفتك. لو فيه مصادر متحققة، اعرضها في قسم الروابط واكتب جنب كل مصدر هو إيه بالظبط (جهة حكومية، موقع إخباري، مدونة، فيديو) ومتسميهوش «رسمي» لو مش رسمي، ولو خانة لينك جهة معينة مش متحققة اكتب «مش متحقق» مش «يُحدد». لو مفيش مصادر متحققة خالص، اكتب اسم الجهة من غير لينك.";
    sources=[];
    if(cls.kind==="md"){
      try{
        const q=(String(title||"")+" "+String(task||"")).replace(/\s+/g," ").trim().slice(0,150);
        const hits=await searchWeb(env,q,5);
        const cands=[];
        for(const h of hits){if(h&&h.url&&!/duckduckgo\.com/i.test(h.url)&&!cands.includes(h.url))cands.push(h.url)}
        const ver=await verifyLinks(cands);
        for(const v of ver){if(v.ok){const hit=hits.find(h=>h.url===v.url)||{};sources.push({url:v.url,status:v.status,title:v.title||hit.title||"",snippet:hit.snippet||""})}}
        const STOPW=new Set(["في","من","على","عن","إلى","الى","مع","ده","دي","كل","بعد","قبل","عشان","زي","ايه","هو","هي","اللي","التي","الذي","او","أو","ثم","بس","مش","فيه","فيها","كمان","the","and","for","with","from","this","that","what","how","are","was","you","your","our","its","not","but","can","about","into","than","then","also","more","some","any"]);
        const relTok=(t)=>String(t||"").toLowerCase().replace(/[^\p{L}\p{N}]+/gu," ").split(/\s+/).filter(w=>w.length>=3&&!STOPW.has(w));
        const bt=relTok(brief+" "+task);
        const tokGate=()=>{
          if(!sources.length||!bt.length)return;
          sources=sources.filter(x=>{const ht=new Set(relTok((x.title||"")+" "+(x.snippet||"")+" "+x.url));let n=0;for(const w of bt){if(ht.has(w))n++}x.rel=n;return n>=2});
          sources=sources.filter(x=>{const h=String(x.url||"").toLowerCase();if(/youtube\.com|youtu\.be|tiktok\.com|instagram\.com|facebook\.com/.test(h))return (x.rel||0)>=3;return true});
        };
        if(sources.length){
          const lst=sources.map((x,i)=>(i+1)+") "+String(x.title||"").slice(0,80)+" — "+x.url).join("\n");
          const pick=await aiText("أنت بتفلتر مصادر. عندك طلب صاحب مكتب وليستة لينكات. اختار بس اللينكات اللي ليها علاقة مباشرة بموضوع الطلب نفسه: نفس المكان أو نفس المبنى أو نفس التخصص. اللينك العام أو اللي موضوعه مختلف (تعريفات، دروس، صفحات شخصية، محتوى ديني، خدمات كتابة) مالوش لازمة. أعد أرقام اللينكات المفيدة بس مفصولة بفاصلة، أو «لا شيء» لو مفيش ولا واحد. ممنوع تكتب أي كلام تاني.","الطلب: "+String(brief||"").slice(0,900)+"\n\nاللينكات:\n"+lst,80);
          const ptxt=String((pick&&pick.text)||"");pickText=ptxt;
          const keep=new Set((ptxt.match(/\d+/g)||[]).map(Number));
          if(keep.size)sources=sources.filter((x,i)=>keep.has(i+1));
          else if(!ptxt.trim())tokGate();
          else sources=[];
        }
        if(!sources.length)sources=[];
        try{srcTrace="مرشحة "+(cands.length||0)+"، مقبولة "+sources.length}catch(e){}
      }catch(e){}
    }
    const srcBlock=sources.length?("\n\nمصادر متحققة (لينكات اتأكدنا إنها بتفتح؛ استخدم دي بس):\n"+sources.map((x,i)=>(i+1)+". "+(x.title||x.url)+" — "+x.url+(x.snippet?("\n   مقتطف: "+String(x.snippet).slice(0,260).replace(/\s+/g," ")):"")).join("\n")+"\n\nفيه لينكات متحققة، فمتحطش سطر «لينكات المصادر مش من الطلب» في آخر المخرج. ولو الطلب طالب لينكات رسمية من جهات حكومية ومفيش ولا مصدر حكومي متحقق، اقفل المخرج بسطر: «> اللينكات الرسمية للجهات الحكومية مش متحققة عندنا. اللي فوق مصادر متحققة بس، ولو معاك اللينك الرسمي ابعته ونضيفه.»"):"\n\nمفيش مصادر متحققة ولا لينكات موثوقة. ممنوع تعمل قسم لينكات أو مصادر في المخرج، وممنوع تحط أي لينك. لو الطلب بيطلب لينكات صريح، اقفل المخرج بسطر واحد: «> اللينكات مش متحققة عندنا، فمتضافتش. لو معاك اللينك ابعته ونضيفه.»";
    const guser="المهمة: "+task+"\n\nطلب صاحب المكتب: "+brief+srcBlock;
    let genErrors="";
    let gen=await aiText(gsys,guser,GEN_TOK);
    let raw=stripFence(gen.text);
    body=cleanCode(raw)||"";
    if(!body&&!timedOut()){
      const lean=("المهمة: "+task+"\n\nالطلب: "+brief+"\n\nاكتب المخرج كامل ومختصر، وابدأ بالعنوان على طول بلا مقدمات.").slice(0,9000);
      const g2=await aiText(gsys,lean,Math.min(7000,GEN_TOK*2));
      body=cleanCode(stripFence(g2.text))||"";
      if(!body)genErrors=((g2.errors||[]).concat(gen.errors||[])).join(",");
    }
    if(cls.kind==="html"&&body&&!/<\/html>\s*$/i.test(body)){
      const gen2=await aiText(gsys,guser+"\n\nالمخرج السابق اتقطع قبل آخره. اكتب الصفحة كاملة من الأول للآخر وخلّيها أقصر: أقل CSS وأقل كلام، ولازم تنتهي بـ </html>.",GEN_TOK);
      const body2=cleanCode(stripFence(gen2.text))||"";
      if(body2.length>body.length)body=body2;
    }
    if(body&&body.length>=200&&cls.kind==="md"){
      try{
        const th=thinLines(body);
        if(th.n>=Math.max(2,Math.ceil(th.total*2/3))){
          const rw=await aiText(gsys+"\n\nالنقاط اللي كتبتها عامة. أعد كتابة المخرج كامل، وكل نقطة تقول فين بتظهر بالظبط (نوع المكان أو المساحة أو المبنى) وإيه اللي بيتغير للإنسان اللي جوه المكان. خد التفاصيل من المادة اللي في آخر الرسالة بس: ممنوع تذكر مبنى أو مشروع أو رقم بالاسم لو مش موجود فيها، ولو المادة مش فيها تفصيلة لمكان معين سيب النقطة عن نوع المكان من غير اختراع. أعد المخرج كامل بس، من غير أي كلام قبله أو بعده.","المهمة: "+task+"\n\nطلب صاحب المكتب: "+brief+"\n\nالمادة:\n"+String(srcBlock||"").slice(0,2500)+"\n\nالمخرج الحالي:\n"+body.slice(0,6000),GEN_TOK);
          const rb=cleanCode(stripFence(rw.text))||"";
          if(rb.length>=Math.max(120,body.length*0.6)){body=rb;specNote="تخصيص: "+(th.total-th.n)+" من "+th.total}
        }
      }catch(e){}
    }
    if(!body||body.length<40){verdict="STOP";notes=(timedOut()?"المهمة خدت وقت أطول من المسموح، فوقفتها بدل ما تفضل معلّقة من غير نتيجة. جرّب تبعتها تاني.":(genErrors?("الموديلات ما رجّعتش نص: "+genErrors).slice(0,150):"المخرج ما وصلش كامل."))}
    else if(cls.kind==="html"&&!/<\/html>\s*$/i.test(body)){verdict="STOP";notes="الصفحة اتقطعت قبل آخرها، فمش هتتسلّم ناقصة. جرّب تبعتها تاني."}
    else{
      const rview=body.length>8000?(body.slice(0,5000)+"\n\n…[وسط المخرج، ده اختصار مننا مش قطع]…\n\n"+body.slice(-2500)):body;
      const rev=await aiText("أنت مراجع مستقل، مش كاتب المخرج. STOP لو المخرج فاضي، أو مقطوع في آخره (صفحة HTML لازم تنتهي بـ </html>، ونص أو جدول بيقف في نص سطر أو نص كلمة ده مقطوع)، أو ناقص بند صريح في الطلب، أو فيه placeholder زي «اسم المكتب». لو شفت «…[وسط المخرج، ده اختصار مننا مش قطع]…» ده اختصار مننا مش قطع في المخرج، فمتعتبرهوش سبب STOP. غير كده CONTINUE. لو الطلب طالب لينكات: المخرج اللي فيه لينكات متحققة مع وصف إنها مش رسمية = CONTINUE، والمخرج اللي مفيهوش لينكات بس فيه سطر بيقول إن اللينكات مش متحققة أو مش من الطلب = CONTINUE، لأن المكتب مش بيدوّر على المواقع الحكومية بنفسه وممنوع يخترع لينكات. متمنعش التسليم بسبب اللينكات وحدها. أعد JSON فقط: {\"verdict\":\"CONTINUE\" أو \"STOP\",\"comments\":[{\"quote\":\"جملة حرفية من المخرج\",\"issue\":\"المشكلة فيها في سطر\",\"kind\":\"unsupported أو repeat أو off-brief أو thin\"}],\"notes\":\"سطر واحد بالعربي\",\"support\":[{\"n\":1,\"src\":2,\"quote\":\"جملة حرفية من مقتطف مصدر\"}]}. لو فيه مصادر بمقتطفات في آخر الرسالة، حدد لكل نقطة جملة حرفية من المقتطف بتدعمها، ولو مفيش سيب support فاضية. دورك تعلّق مش توقّع. لو المخرج أطول من ٤٠٠ حرف لازم تطلع ٢ لـ ٤ تعليقات على الأقل، كل تعليق على جزء محدد: تكرار لنفس المعنى، أو سطر مش بيجاوب على الطلب، أو كلام عام فاضي من غير تفصيل، أو رقم أو ادعاء وقائعي من غير مصدر. وفرّق بين حاجة حقيقية لمصدر وحاجة مش حقيقية: الأرقام والإحصاءات والدراسات والادعاءات الوقائعية عن العالم (سعر، تاريخ، نسبة، «أثبتت دراسة») لازم مصدر أو تتشال. أما الوصف والتفسير المعماري (الفراغ بيدي إحساس، ينظم الحركة، يعزز الهوية) فمش محتاج مصدر، لكن لازم يكون محدد ومش مكرر ومش عام فاضي. ممنوع تطلب مصدر على جملة وصفية. وممنوع تقبل «مستند إلى …» على جملة المصدر مش بيقولها. وكل تعليق لازم يقول إيه الناقص بالظبط: النقطة مفيهاش مكان، ولا مساحة، ولا نوع مبنى، ولا أثر على اللي جوه المكان. ومتقولش «جملة عامة» وخلاص: سمّي الناقص. واختبار التخصيص: لو السطر ينفع يتحط في أي مشروع تاني زي ما هو، يبقى فاضي ويستحق تعليق حتى لو مش غلط. الاقتباس لازم يكون جملة موجودة حرفيًا في المخرج. لو المخرج قصير جدًا (أقل من ٤٠٠ حرف) سيب comments فاضية. ودوّر على الخمسة دول قبل أي حاجة: (١) معنى متكرر في سطرين، (٢) سطر عام لدرجة إنه مش بيقول حاجة جديدة، (٣) سطر مش بيجاوب على اللي الطلب طلبه، (٤) رقم أو ادعاء وقائعي من غير سند، (٥) حشو هيكلي زي عنوان خطوة من خطة المكتب ظاهر جوه المخرج (مثال: «مسودة أولية للـ ٨ نقاط»)، (٦) نقطة مفيهاش مكان ولا مساحة ولا نوع مبنى ولا أثر على اللي جوه المكان، (٧) لو ده سكريبت: هوك ممكن يفتح أي فيديو عن أي موضوع، أو سطر مش بيضيف خطوة للحجة، أو سطر بيناقض موقف السكريبت. لو المخرج أطول من ٤٠٠ حرف لازم ترجّع تعليقين على الأقل من دول؛ ومتقولش إن مفيش مشاكل قبل ما تدوّر عليهم. لو مش لاقي مشكلة حقيقية، أعد بدل comments: {\"verdict\":\"CLEAN\",\"checked\":[{\"quote\":\"سطر من المخرج\",\"note\":\"ليه سليم\"}]} وسطر لكل نقطة، وممنوع تكتب CLEAN قبل ما تراجع كل سطر.","الطلب: "+brief+srcBlock+"\n\nالمخرج:\n"+rview,600);
      let rj={};try{rj=jparse(rev.text)||{}}catch(e){}
      const revOk=!!String(rev&&rev.text||"").trim();
      try{if(Array.isArray(rj.support))revSupport=rj.support}catch(e){}
      verdict=(String(rj.verdict||"").toUpperCase()==="STOP")?"STOP":"CONTINUE";
      notes=(cleanTxt(rj.notes)||"المخرج مطابق للطلب").slice(0,120);
      try{
        const SUBSTANCE={"unsupported":1,"repeat":1,"off-brief":1,"thin":1,"contradicts":1};
      const pickCms=(o)=>{const a=Array.isArray(o&&o.comments)?o.comments:[];return a.filter(x=>x&&String(x.quote||"").trim()&&String(x.issue||"").trim()).map(x=>({quote:String(x.quote||"").slice(0,300),issue:String(x.issue||"").slice(0,300),kind:SUBSTANCE[String(x.kind||"")]?String(x.kind):"thin"})).slice(0,4)};
      const STRICT="أنت مراجع صارم لمخرج مكتب معماري. دورك تلاقي مشاكل في المضمون مش في الأسلوب: جملة مش مدعومة بمصدر أو دليل، تكرار لنفس المعنى، سطر مش بيجاوب على الطلب، كلام عام من غير رقم أو مثال، أو تناقض داخل المخرج. ممنوع تعلّق على اختيار الكلمات أو التنسيق أو النبرة. وفرّق بين حاجة حقيقية لمصدر وحاجة مش حقيقية: الأرقام والإحصاءات والدراسات والادعاءات الوقائعية عن العالم (سعر، تاريخ، نسبة، «أثبتت دراسة») لازم مصدر أو تتشال. أما الوصف والتفسير المعماري (الفراغ بيدي إحساس، ينظم الحركة، يعزز الهوية) فمش محتاج مصدر، لكن لازم يكون محدد ومش مكرر ومش عام فاضي. ممنوع تطلب مصدر على جملة وصفية. وممنوع تقبل «مستند إلى …» على جملة المصدر مش بيقولها. وكل تعليق لازم يقول إيه الناقص بالظبط: النقطة مفيهاش مكان، ولا مساحة، ولا نوع مبنى، ولا أثر على اللي جوه المكان. ومتقولش «جملة عامة» وخلاص: سمّي الناقص. واختبار التخصيص: لو السطر ينفع يتحط في أي مشروع تاني زي ما هو، يبقى فاضي ويستحق تعليق حتى لو مش غلط. أعد JSON فقط: {\"comments\":[{\"quote\":\"جملة حرفية من المخرج\",\"issue\":\"المشكلة فيها بالظبط\",\"kind\":\"unsupported أو repeat أو off-brief أو thin أو contradicts\"}]}. الاقتباس لازم يكون موجود حرفيًا في المخرج. لازم ترجّع تعليقين على الأقل لو المخرج أطول من ٤٠٠ حرف. ودوّر على الخمسة دول قبل أي حاجة: (١) معنى متكرر في سطرين، (٢) سطر عام لدرجة إنه مش بيقول حاجة جديدة، (٣) سطر مش بيجاوب على اللي الطلب طلبه، (٤) رقم أو ادعاء وقائعي من غير سند، (٥) حشو هيكلي زي عنوان خطوة من خطة المكتب ظاهر جوه المخرج (مثال: «مسودة أولية للـ ٨ نقاط»)، (٦) نقطة مفيهاش مكان ولا مساحة ولا نوع مبنى ولا أثر على اللي جوه المكان، (٧) لو ده سكريبت: هوك ممكن يفتح أي فيديو عن أي موضوع، أو سطر مش بيضيف خطوة للحجة، أو سطر بيناقض موقف السكريبت. لو المخرج أطول من ٤٠٠ حرف لازم ترجّع تعليقين على الأقل من دول؛ ومتقولش إن مفيش مشاكل قبل ما تدوّر عليهم. لو مش لاقي مشكلة حقيقية، أعد بدل comments: {\"verdict\":\"CLEAN\",\"checked\":[{\"quote\":\"سطر من المخرج\",\"note\":\"ليه سليم\"}]} وسطر لكل نقطة، وممنوع تكتب CLEAN قبل ما تراجع كل سطر. ممنوع أي كلام بره الـJSON.";
      const runComments=async(current)=>{
        let cms=pickCms(rj);
        const need=current.length>400;
        if(need&&cms.length<2){
          const r2=await aiText(STRICT,"المخرج:\n"+current.slice(0,6000),700);
          strictRaw=String(r2.text||"").slice(0,120);
          strictOk=!!String(r2.text||"").trim();
          const rj2p=jparse(r2.text)||{};
          const c2=pickCms(rj2p);
          if(c2.length>cms.length)cms=c2;
          if(!cms.length&&String(rj2p.verdict||"").toUpperCase()==="CLEAN"&&Array.isArray(rj2p.checked)&&rj2p.checked.length>=Math.max(2,bodyPoints(current).length))return {cms:[],openCount:0,revised:"",clean:true,checked:rj2p.checked.length};
        }
        if(!cms.length){
          const cands=[rj,((typeof rj2!=="undefined")?rj2:{})];
          for(const o of cands){
            if(String((o&&o.verdict)||"").toUpperCase()==="CLEAN"&&Array.isArray(o.checked)&&o.checked.length>=Math.max(2,bodyPoints(current).length)){
              return {cms:[],openCount:0,revised:"",clean:true,checked:o.checked.length};
            }
          }
          return {cms:[],openCount:0,revised:""};
        }
        const list=cms.map((c,i)=>(i+1)+") «"+c.quote.slice(0,160)+"» — "+c.issue.slice(0,200)).join("\n");
        const material=String(srcBlock||"")+"\n"+String(current||"");
        const ansSys="أنت "+String((org&&org.name)||"المكتب")+"، وبترد على تعليقات المراجع. لكل تعليق رد مختصر يقول عملت إيه بالظبط. ولو المخرج محتاج تعديل، اعد كتابة المخرج كامل بعد التعديل. أعد JSON فقط: {\"answers\":[{\"n\":1,\"reply\":\"...\"}],\"revised\":\"المخرج كامل بعد التعديل\"}. "+NO_INVENT;
        const ansr=await aiText(ansSys,"تعليقات المراجع:\n"+list+"\n\nالمخرج الحالي:\n"+current.slice(0,7000),GEN_TOK);
        let aj=jparse(ansr.text)||{};
        let answers=Array.isArray(aj.answers)?aj.answers:[];
        if(!answers.filter(x=>String((x&&x.reply)||"").trim()).length){
          const ansr2=await aiText(ansSys+" ارد على تعليقات المراجع واحدة واحدة.","التعليقات:\n"+list+"\n\nالمخرج:\n"+current.slice(0,3000),600);
          const aj2=jparse(ansr2.text)||{};
          if(Array.isArray(aj2.answers)&&aj2.answers.length)answers=aj2.answers;
        }
        let jv=await judgeReplies(env,cms,answers,material,String(aj.revised||"").trim().length>200?aj.revised:current);
        let openV=jv.filter(v=>v.closed===false);
        if(openV.length){
          const oList=openV.map(v=>{const c=cms[v.n-1]||{};return v.n+") «"+String(c.quote||"").slice(0,160)+"» — المراجع لسه مش مقتنع: "+String(v.why||"الرد مش بيقفل التعليق")}).join("\n");
          const r2=await aiText(ansSys,"التعليقات دي لسه مفتوحة، وردك السابق ما اقنعش المراجع. ممنوع تخترع مصدر. يا تشيل الادعاء يا تلطّفه يا تستشهد بمصدر موجود في المادة المرفقة:\n"+oList+"\n\nالمادة المرفقة:\n"+String(material||"").slice(0,3000)+"\n\nالمخرج الحالي:\n"+current.slice(0,5000),GEN_TOK);
          const aj2=jparse(r2.text)||{};
          const a2=Array.isArray(aj2.answers)?aj2.answers:[];
          if(a2.length){answers=answers.map(a=>a2.find(y=>Number(y&&y.n)===Number(a&&a.n))||a);a2.forEach(y=>{if(!answers.some(a=>Number(a&&a.n)===Number(y&&y.n)))answers.push(y)})}
          if(String(aj2.revised||"").trim().length>200)aj.revised=aj2.revised;
          jv=await judgeReplies(env,cms,answers,material,String(aj.revised||"").trim().length>200?aj.revised:current);
          openV=jv.filter(v=>v.closed===false);
        }
        const openCount=openV.length;
        const fabCount=openV.filter(v=>v.fab).length;
        for(let i=0;i<cms.length;i++){
          const a=answers.find(x=>Number(x&&x.n)===i+1)||answers[i]||{};
          const reply=String((a&&a.reply)||"").trim().slice(0,400);
          const v=jv[i]||{};
          const st=(v.closed===false)?"open":(reply?"answered":"open");
          await db.prepare("INSERT OR REPLACE INTO comments(id,job_id,quote,issue,kind,reply,state,ts) VALUES(?,?,?,?,?,?,?,?)").bind(jid+"-c"+(i+1),jid,cms[i].quote,cms[i].issue,cms[i].kind,reply,st,Date.now()).run();
        }
        const firstOpen=openV[0]||null;
        const noReply=openV.filter(v=>v.why==="مفيش رد").length;
        return {cms:cms,openCount:openCount,fabCount:fabCount,noReply:noReply,firstOpen:firstOpen?{quote:String((cms[firstOpen.n-1]||{}).quote||""),why:String(firstOpen.why||"")}:null,revised:String(aj.revised||"").trim()};
      };
      if(verdict==="STOP"){
        const fix=await aiText(gsys,guser+"\n\nالمخرج اللي كتبته:\n"+body.slice(0,3000)+"\n\nالمراجع رفضه بالسبب ده: "+notes+"\nاكتب المخرج كامل من جديد بعد ما تصلّح السبب. لو معلومة ناقصة في الطلب نفسه (سعر، رقم، عنوان، اسم)، حطّها صريحة «يُحدد» في مكانها ومتخترعش حاجة.",GEN_TOK);
        const body3=cleanCode(stripFence(fix.text))||"";
        if(body3.length>=40&&(cls.kind!=="html"||/<\/html>\s*$/i.test(body3))){
          const v3=body3.length>8000?(body3.slice(0,5000)+"\n\n…[وسط المخرج، ده اختصار مننا مش قطع]…\n\n"+body3.slice(-2500)):body3;
          const rev2=await aiText("أنت مراجع مستقل، مش كاتب المخرج. STOP لو المخرج فاضي، أو مقطوع في آخره، أو ناقص بند صريح في الطلب، أو فيه placeholder زي «اسم المكتب». غير كده CONTINUE. أعد JSON فقط: {\"verdict\":\"CONTINUE\" أو \"STOP\",\"notes\":\"سطر واحد بالعربي\"}","الطلب: "+brief+"\n\nالمخرج:\n"+v3,500);
          const r2=jparse(rev2.text)||{};
          if(String(r2.verdict||"").toUpperCase()!=="STOP"){body=body3;verdict="CONTINUE";notes=(cleanTxt(r2.notes)||"المخرج مطابق للطلب").slice(0,120);roundTwo=true}
        }
      }
      if(verdict==="CONTINUE"){
        try{
          const rc=await runComments(body);
          if(rc.revised.length>200)body=rc.revised;
          const need=body.length>400;
          if(rc.clean){
            notes=("المراجع راجع كل سطر ("+rc.checked+" سطر) ومفيش عنده حاجة تمنع التسليم.").slice(0,140);
          }else if(need&&rc.cms.length<2){
            if(!revOk||!strictOk){
              verdict="WAIT";
              notes=("المراجعة مستنية كوتة · آخر محاولة "+new Date().toLocaleTimeString("ar-EG",{hour:"2-digit",minute:"2-digit"})+" — المخرج جاهز ومحفوظ كمسودة، والمراجعة هتتم أول ما الموديل يرد. مفيش حكم على الشغل لسه.").slice(0,200);
            }else{
              verdict="STOP";
              notes="المراجع ما طلّعش تعليقات على مخرج بالطول ده، فمش هيتسلّم من غير مراجعة حقيقية. جرّب تبعتها تاني.";
            }
          }else if(rc.cms.length){
            if(rc.fabCount>0&&rc.firstOpen){
              verdict="STOP";
              notes=("رد المكتب اخترع مصدر مش في المادة: «"+String(rc.firstOpen.quote).slice(0,80)+"» — "+String(rc.firstOpen.why).slice(0,50)+". المهمة واقفة.").slice(0,180);
            }else if(rc.openCount>0&&roundTwo){
              notes=("تسليم بملاحظات مفتوحة · تعليقات: "+rc.cms.length+" · مفتوح: "+rc.openCount).slice(0,140);
            }else if(rc.openCount>0&&rc.noReply===rc.cms.length){
              verdict="WAIT";
              notes=("المراجعة مستنية كوتة — تعليقات المراجع جاهزة والمكتب مستني الموديل يرد عليها. المخرج محفوظ كمسودة، والمراجعة هتتم أول ما الموديل يرد. مفيش حكم على الشغل لسه.").slice(0,200);
            }else if(rc.openCount>0){
              verdict="STOP";
              notes=((DESK_LABEL[deskId]||"المكتب")+" رد على "+rc.cms.length+" تعليق، والمراجع لسه مش مقتنع بخصوص «"+String((rc.firstOpen||{}).quote||"").slice(0,70)+"». المهمة واقفة.").slice(0,180);
            }else{
              notes=("تعليقات: "+rc.cms.length+" · اتجاوب: "+(rc.cms.length-rc.openCount)).slice(0,120);
            }
          }
        }catch(e){}
        if(verdict==="CONTINUE"){
          try{body=stripScaffold(body,planSteps)}catch(e){}
      try{if(cls.kind==="md")body=await decorateSupport(env,body,sources,revSupport)}catch(e){}
          const want=wantedCount(brief);
          if(want){
            let have=countItems(body);
            if(have<want){
              const add=await aiText("أنت المكتب. المخرج لازم يكون فيه "+want+" نقطة، وفيه "+have+" بس. ضيف "+(want-have)+" نقطة جديدة، كل واحدة مختلفة عن اللي موجود ومش مكررة، وبنفس الأسلوب. أعد المخرج كامل بعد الإضافة بس، ممنوع أي كلام بره المخرج، وممنوع تخترع مصدر.","المخرج:\n"+body.slice(0,6000),GEN_TOK);
              const nb=cleanCode(stripFence(add.text))||"";
              if(nb.length>=40)body=nb;
              have=countItems(body);
              if(have<want){verdict="STOP";notes=("المخرج ناقص: الطلب "+want+" نقطة والمخرج فيه "+have+". المهمة واقفة بدل ما يتسلّم ناقص.").slice(0,170)}
            }
          }
        }
      }
      }catch(e){}
      if(specNote)notes=(specNote+". "+notes).slice(0,170);
      if(srcTrace)notes=(notes+" · "+srcTrace).slice(0,170);
      if(verdict==="CONTINUE"&&sources.length)notes=("مصادر متحققة: "+sources.length+". "+notes).slice(0,150);
      if(verdict==="CONTINUE"&&/يُحدد|يحدد/.test(body))notes=("تسليم بملاحظات مفتوحة: "+notes).slice(0,120);
      if(verdict==="CONTINUE"&&cls.kind==="md"){
        const lc=stripForeignLinks(body,brief+"\n"+sources.map(x=>x.url).join("\n"));
        if(lc.cut){body=lc.body+"\n\n> لينكات المصادر مش من الطلب، فاتشالت. لو محتاجها ابعت الطلب ومعاه اللينك.";notes=("اتشالت "+lc.cut+" لينكات مش من الطلب. "+notes).slice(0,120)}
      }
      if(verdict==="CONTINUE") art=await storeArtifact(btoa(unescape(encodeURIComponent(body))),ART_KINDS[cls.kind].mime,ART_KINDS[cls.kind].ext);
      if(verdict!=="CONTINUE"&&verdict!=="WAIT"&&body&&body.length>=40){
        try{
          art=await storeArtifact(btoa(unescape(encodeURIComponent(body))),ART_KINDS[cls.kind].mime,ART_KINDS[cls.kind].ext);
          try{await db.prepare("UPDATE artifacts SET name=? WHERE id=?").bind("draft-"+jid.replace(/[^a-z0-9]+/gi,"-").slice(-12)+"."+ART_KINDS[cls.kind].ext,"art-"+jid).run()}catch(e){}
          notes=("مسودة محفوظة — "+notes).slice(0,170);
        }catch(e){}
      }
    }
  }
  if(verdict==="WAIT"&&body&&body.length>=40){try{await saveSrcs(db,jid,sources)}catch(e){}
    try{if(cls.kind==="md")body=await decorateSupport(env,body,sources,revSupport)}catch(e){}
    try{await storeReviewDraft(db,jid,body)}catch(e){}}
  await db.prepare("INSERT INTO reviews(id,job_id,task_id,verdict,round,max_rounds,notes,ts) VALUES(?,?,?,?,?,?,?,?)").bind(jid+"-r1",jid,did,verdict,1,2,notes,Date.now()).run();
  const finalState=(verdict==="CONTINUE"&&art)?"done":(verdict==="WAIT"?"review_wait":"blocked");
  await db.prepare("UPDATE jobs SET state=? WHERE id=?").bind(finalState,jid).run();
  await db.prepare("UPDATE desks SET state=?,step=?,artifact_url=?,artifact_name=?,updated_at=? WHERE id=?")
    .bind((verdict==="CONTINUE"&&art)?"done":(verdict==="WAIT"?"waiting":"failed"),(verdict==="CONTINUE"&&art)?"المخرج جاهز ومرّ":(verdict==="WAIT"?"المخرج جاهز، ومستني المراجعة لما الكوتة ترجع":(art?"مسودة محفوظة والمراجع رفضها: "+notes:notes)),art?art.file:null,art?art.fname:null,Date.now(),did).run();
  await db.prepare("INSERT INTO desks(id,job_id,name,role,step,step_no,steps_total,state,started_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?)")
    .bind(jid+"-rev",jid,"المراجعة","مراجعة مستقلة، مش كاتب","مراجعة المخرج",2,3,verdict==="STOP"?"failed":"done",Date.now(),Date.now()).run();
  await ev("review","المراجع: "+verdict+" — "+notes,jid+"-rev");
  if(art)await ev("delivery","اتسلّم المخرج: "+title,did);
  return{ok:true,job_id:jid,state:finalState,title,desk:DESK_LABEL[deskId],desk_id:deskId,task,verdict,notes,file:art?art.file:null,kind:cls.kind,sources:sources,ms:Date.now()-t0};
};
const STALE_MS=240000;
const sweepStale=async(db)=>{
  try{
    const cut=Date.now()-STALE_MS;
    const rows=(await db.prepare("SELECT id FROM jobs WHERE state='running' AND created_at<?").bind(cut).all()).results||[];
    for(const r of rows){
      const note="المهمة اتقطعت قبل ما تخلص، فوقفتها بدل ما تفضل معلّقة. جرّب تبعتها تاني.";
      await db.prepare("UPDATE jobs SET state='blocked' WHERE id=?").bind(r.id).run();
      await db.prepare("UPDATE desks SET state='failed',step=?,updated_at=? WHERE job_id=? AND state='running'").bind(note,Date.now(),r.id).run();
      await db.prepare("INSERT OR REPLACE INTO reviews(id,job_id,task_id,verdict,round,max_rounds,notes,ts) VALUES(?,?,?,?,?,?,?,?)").bind(r.id+"-r1",r.id,r.id+"-mgr","STOP",1,2,note,Date.now()).run();
    }
    return rows.length;
  }catch(e){ return 0 }
};
const INTAKE_CSS=`<style>
.intake{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:16px;background:#1B1A16;margin-top:16px}
.intake .ghost{background:transparent;border:1px solid #2F5D50;color:#5FD08A}
.intake h2{margin:0 0 10px;font-size:15px;color:#F4EFE8}
.intake .row{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-start}
.intake input[type=password],.intake textarea{background:#14130F;border:1px solid rgba(255,255,255,.09);border-radius:10px;color:#F4EFE8;font:14px/1.7 inherit;padding:11px}
.intake input[type=password]{width:150px;letter-spacing:2px}
.intake input::placeholder,.intake textarea::placeholder{color:#6f6a62}
.intake textarea{flex:1 1 320px;min-height:86px;resize:vertical}
.intake button{background:#2F5D50;color:#F4EFE8;border:0;border-radius:10px;padding:12px 18px;font:700 14px/1 inherit;cursor:pointer}
.intake button:hover{background:#376e5e}
.intake button:disabled{opacity:.55;cursor:default}
.intake .hint{color:#8B857C;font-size:12px;margin-top:9px;line-height:1.75}
.intake .out{margin-top:10px;font-size:13px}
.intake .step{color:#8B857C;font-size:12.5px;margin-top:4px}
.intake .good{color:#5FD08A}.intake .bad{color:#E0A29A}
.intake .file a{color:#DA9952}
.intake .acts{margin-top:10px;display:flex;justify-content:flex-start}
.intake .frow{display:flex;align-items:center;gap:10px;margin-top:10px;flex-wrap:wrap}
.intake .fbtn{background:transparent;border:1px solid rgba(255,255,255,.14);color:#F4EFE8;border-radius:10px;padding:9px 13px;font:12.5px/1 inherit;cursor:pointer}
.intake .fbtn:hover{border-color:#DA9952;color:#DA9952}
.intake .fchip{color:#8B857C;font-size:12px}
.intake input[type=file]{display:none}
.intake input[type=url]{flex:1 1 280px;background:#14130F;border:1px solid rgba(255,255,255,.09);border-radius:10px;color:#F4EFE8;font:14px/1.7 inherit;padding:11px}
.intake input[type=url]::placeholder{color:#6f6a62}
.intake .dlrow{margin-top:10px}
.intake .fchip a{color:#DA9952}
.intake .planask,.intake .plancard{border:1px solid rgba(255,255,255,.10);border-radius:12px;padding:12px;margin-top:12px;background:#15140F}
.intake .planask textarea,.intake .plancard textarea{width:100%;flex:none;min-height:46px;background:#14130F;border:1px solid rgba(255,255,255,.09);border-radius:10px;color:#F4EFE8;font:13px/1.6 inherit;padding:9px;resize:vertical;margin-top:6px}
.intake .plancard ol{color:#F4EFE8}
</style>`;
const INTAKE_HTML=`<div class="intake" id="intake">
<h2>مهمة جديدة</h2>
<div class="row">
  <input id="code" type="password" placeholder="كود المكتب" autocomplete="off">
  <textarea id="brief" placeholder="اكتب المطلوب: صفحة، أتمتة، تصميم، فحص موقع، صورة…"></textarea>
</div>
<div class="acts"><button id="go">ابعت المهمة</button></div>
<div class="frow"><label class="fbtn" for="filein">أرفق ملف</label><input id="filein" type="file" accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.md,.csv,.docx,.xlsx"><span class="fchip" id="filechip">مفيش ملف مرفق · لحد ٢ ميجا</span></div>
<div class="frow dlrow"><input id="dlurl" type="url" inputmode="url" placeholder="الصق رابط ملف أو فيديو…"><button id="dlgo" class="fbtn">نزّل من رابط</button><span class="fchip" id="dlchip">لحد ٢٥ ميجا</span></div>
<div class="hint" id="lockhint" style="display:none">المكتب محفوظ على الجهاز ده.<a href="#" id="unlock" style="display:block;margin-top:4px">امسح حفظ المكتب من الجهاز</a></div>
<div class="hint">المهمة بتتسجّل في المكتب، المدير بيقسّمها، مكتب متخصص بينفّذها، والمراجع بيوقّع قبل ما توصلك. الحد ١٠ مهام في اليوم، وكل مهمة من نداءين لأربع نداءات للموديل حسب المراجعة.</div>
<div class="out" id="out"></div>
<div id="planbox"></div>
</div>
<script>
(function(){
  const codeEl=document.getElementById("code"),briefEl=document.getElementById("brief"),go=document.getElementById("go"),out=document.getElementById("out");
  const qs=new URLSearchParams(location.search), qk=qs.get("k");
  if(qk){ try{ localStorage.setItem("office_key",qk) }catch(e){} qs.delete("k"); history.replaceState(null,"",location.pathname+(qs.toString()?"?"+qs.toString():"")) }
  const storedKey=()=>{ try{ return localStorage.getItem("office_key")||"" }catch(e){ return "" } };
  const fileEl=document.getElementById("filein"), fchip=document.getElementById("filechip");
  let chosen=null;
  if(fileEl)fileEl.addEventListener("change",function(){
    chosen=(fileEl.files&&fileEl.files[0])||null;
    if(!chosen){fchip.textContent="مفيش ملف مرفق · لحد ٢ ميجا";return}
    const kb=Math.round(chosen.size/1024);
    fchip.textContent=chosen.name+" · "+kb+" ك.ب"+(chosen.size>2097152?" · أكبر من ٢ ميجا":"");
  });
  const lockHint=document.getElementById("lockhint");
  const syncLock=()=>{ const k=storedKey(); if(k){ codeEl.style.display="none"; lockHint.style.display="block" } else { codeEl.style.display=""; lockHint.style.display="none" } };
  syncLock();
  const unlockEl=document.getElementById("unlock");
  if(unlockEl)unlockEl.addEventListener("click",(ev)=>{ ev.preventDefault(); try{ localStorage.removeItem("office_key") }catch(e){} syncLock(); });
  const say=(html,cls)=>{out.innerHTML='<div class="'+(cls||"")+'">'+html+'</div>'};
  const send=async(lane)=>{
    const code=(storedKey()||codeEl.value.trim()), brief=briefEl.value.trim();
    if(brief.length<10){say("اكتب المهمة في سطرين على الأقل.","bad");return}
    go.disabled=true;
    let fileRef=null;
    if(chosen){
      if(chosen.size>2097152){say("الملف أكبر من ٢ ميجا. صغّره وجرّب تاني.","bad");go.disabled=false;return}
      say('<div class="step">برفع الملف…</div>');
      try{
        const b64=await new Promise(function(res,rej){const rd=new FileReader();rd.onload=function(){res(String(rd.result||"").split(",")[1]||"")};rd.onerror=rej;rd.readAsDataURL(chosen)});
        const ur=await fetch("/api/intake/upload",{method:"POST",headers:{"content-type":"application/json","x-intake-key":code},body:JSON.stringify({name:chosen.name,type:chosen.type,b64:b64})});
        const uj=await ur.json();
        if(!uj.ok){say(uj.error==="too_big"?"الملف أكبر من ٢ ميجا. صغّره وجرّب.":(uj.error==="bad_type"?"نوع الملف مش مدعوم. المسموح: PDF وصور وtxt وmd وcsv وWord وExcel.":"ما رفعناش الملف، جرّب تاني."),"bad");go.disabled=false;return}
        fileRef={media_id:uj.media_id,name:uj.name};
      }catch(e){say("ما رفعناش الملف، جرّب تاني.","bad");go.disabled=false;return}
    }
    say(lane==="studio"?'<div class="step">بتتسجّل للاستوديو…</div>':'<div class="step">المدير بيقسّم المهمة…</div>');
    try{
      const r=await fetch("/api/intake",{method:"POST",headers:Object.assign({"content-type":"application/json"},code?{"x-intake-key":code}:{}),body:JSON.stringify({brief:brief,lane:lane,file:fileRef})});
      const j=await r.json();
      if(j&&j.ok){try{localStorage.setItem("office_hint_done","1");const hh=document.getElementById("hint");if(hh)hh.style.display="none"}catch(e){}}
      if(j&&j.ok&&(j.state==="asking"||j.state==="planned")){say('<div class="good">'+(j.state==="asking"?'المدير عنده أسئلة قبل ما يبدأ — تحت.':'الخطة جاهزة لموافقتك — تحت.')+'</div>');briefEl.value="";chosen=null;if(fileEl)fileEl.value="";if(fchip)fchip.textContent="مفيش ملف مرفق · لحد ٢ ميجا";if(window.renderPlan)window.renderPlan();go.disabled=false;return}
      if(!j.ok){
        const map={forbidden:"الكود غلط.",daily_limit:"وصلت لحد المهام النهاردة ("+(j.limit||10)+").",too_long:"الطلب طويل، اختصره.",rate:"جرّب بعد شوية."};
        say(map[j.error]||("ما نفّذتش: "+j.error),"bad");
      } else if(j.state==="done"&&j.file){
        say('<div class="good">خلصت واتوقّعت. '+j.desk+' نفّذها والمراجع وقّع.</div>'+
            '<div class="file">المخرج: <a href="'+j.file+'" target="_blank">افتح الملف</a> · <a href="'+j.file+'?download=1">نزّله</a> · <a href="/deliveries">كل التسليمات</a></div>'+
            '<div class="step">المراجع: '+j.notes+'</div>');
        briefEl.value="";chosen=null;if(fileEl)fileEl.value="";if(fchip)fchip.textContent="مفيش ملف مرفق · لحد ٢ ميجا";
      } else if(j.state==='blocked'&&j.notes){
        say('<div class="bad">'+j.notes+'</div><div class="step">المهمة اتسجّلت في سجل الشغل على الغرفة بحالتها، وتقدر تبعتها تاني.</div>');
      } else {
        say('<div class="good">استلمنا المهمة' + (j.desk ? ' ورايحة لمكتب ' + j.desk : '') + '.</div>'+
            '<div class="step">' + (j.state==="queued" ? 'مستنية المكتب يستلمها، وهتلاقيها في سجل الشغل على الغرفة.' : 'شغالة دلوقتي، والمراجع بيوقّع قبل التسليم.') + '</div>'+
            '<div class="step">لو حصل خطأ في التنفيذ، هتلاقي المهمة في سجل الشغل بحالتها الحقيقية، وتقدر تبعتها تاني.</div>');
      }
    }catch(e){ say("ما وصلتش للسيرفر، جرّب تاني.","bad") }
    go.disabled=false;
  };
  const dlUrl=document.getElementById("dlurl"),dlGo=document.getElementById("dlgo"),dlChip=document.getElementById("dlchip");
  const dlSay=(html,cls)=>{ if(!dlChip)return; dlChip.className="fchip"+(cls?" "+cls:""); dlChip.innerHTML=html };
  if(dlGo)dlGo.addEventListener("click",async()=>{
    const code=(storedKey()||codeEl.value.trim()), url=(dlUrl.value||"").trim();
    if(!/^https?:/i.test(url)){dlSay("الرابط لازم يبدأ بـ http أو https.","bad");return}
    dlGo.disabled=true; dlSay("بينزّل…");
    try{
      const r=await fetch("/api/media/fetch",{method:"POST",headers:Object.assign({"content-type":"application/json"},code?{"x-intake-key":code}:{}),body:JSON.stringify({url:url})});
      const j=await r.json();
      if(!j.ok){
        const m={forbidden:"الكود غلط.",too_big:"الملف أكبر من ٢٥ ميجا.",no_media_on_page:"الصفحة دي مفيهاش رابط ملف ظاهر — جرّب رابط الملف نفسه.",html_not_media:"الرابط ده صفحة مش ملف.",unreachable:"الموقع ماوصلناش أو رفض الطلب.",not_configured:"المكتب مش مضبوط."};
        dlSay(m[j.error]||("ما نزّلناش: "+(j.error||"خطأ")),"bad");
      }else{
        const kb=Math.max(1,Math.round((j.bytes||0)/1024));
        dlSay('اتنزّل <span class="good">'+j.name+'</span> · '+kb+' ك.ب · <a href="'+j.url+'" target="_blank">افتح</a> · <a href="'+j.download+'">نزّله</a>');
        dlUrl.value="";
      }
    }catch(e){ dlSay("ماوصلناش للسيرفر، جرّب تاني.","bad") }
    dlGo.disabled=false;
  });
  const pbox=document.getElementById("planbox");
  const NL=String.fromCharCode(10);
  const pesc=(x)=>String(x==null?"":x).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
  const pkey=()=>{try{return localStorage.getItem("office_key")||""}catch(e){return ""}};
  const pcall=async(path,body)=>{const kk=pkey();const r=await fetch(path,{method:body?"POST":"GET",headers:Object.assign({"content-type":"application/json"},kk?{"x-intake-key":kk}:{}),body:body?JSON.stringify(body):undefined});return await r.json()};
  const renderPlan=async()=>{
    if(!pbox)return;
    let d={};try{d=await pcall("/api/plan/pending")}catch(e){return}
    const p=d&&d.plan;
    if(!p){pbox.innerHTML="";return}
    if(p.state==="asking"){
      pbox.innerHTML='<div class="planask"><h3 style="font-size:14px;margin:0 0 8px">قبل ما أبدأ، محتاج أعرف:</h3>'+
        (p.questions||[]).map((q,i)=>'<div style="margin:8px 0"><div style="font-size:13px;margin-bottom:4px">'+pesc(q)+'</div><textarea class="pans" data-i="'+i+'" placeholder="اكتب إجابتك"></textarea></div>').join("")+
        '<div class="acts"><button id="pansgo">ابعت الأجوبة ووريني الخطة</button></div><div class="out" id="pansout"></div></div>';
      const b=document.getElementById("pansgo");
      if(b)b.addEventListener("click",async()=>{
        const ta=[].slice.call(document.querySelectorAll(".pans")).map(x=>x.value.trim());
        b.disabled=true;
        const r=await pcall("/api/plan/answers",{plan_id:p.id,answers:ta});
        b.disabled=false;
        if(r&&r.ok){renderPlan()}else{const o=document.getElementById("pansout");if(o)o.innerHTML='<div class="bad">ما اتبعتتش، جرّب تاني.</div>'}
      });
    }else{
      pbox.innerHTML='<div class="plancard"><h3 style="font-size:14px;margin:0 0 6px">الخطة قبل التنفيذ</h3><ol id="plist" style="margin:0;padding-inline-start:20px;font-size:13px">'+
        (p.steps||[]).map(x=>'<li><b>'+pesc(x.desk)+'</b> — '+pesc(x.deliver)+'</li>').join("")+'</ol>'+
        (p.result?'<div class="hint" id="presult">المخرج النهائي: '+pesc(p.result)+'</div>':'')+
        '<div class="acts"><button id="peditbtn" class="fbtn">تعديل</button><button id="pok">موافق، ابدأ</button></div><div class="out" id="pokout"></div></div>';
      const eb=document.getElementById("peditbtn");
      if(eb)eb.addEventListener("click",()=>{
        const list=document.getElementById("plist");
        if(!list)return;
        const ta=document.createElement("textarea");
        ta.id="pedit";
        ta.value=(p.steps||[]).map((x,i)=>(i+1)+'. '+x.desk+' — '+x.deliver).join(NL);
        list.replaceWith(ta);
        eb.style.display="none";
      });
      const ok=document.getElementById("pok");
      if(ok)ok.addEventListener("click",async()=>{
        const ed=document.getElementById("pedit");
        const t=ed?ed.value.trim():"";
        ok.disabled=true;
        const o=document.getElementById("pokout");
        if(o)o.innerHTML='<div class="step">المكاتب بدأت…</div>';
        const r=await pcall("/api/plan/approve",{plan_id:p.id,steps_text:t});
        ok.disabled=false;
        if(r&&r.ok&&r.job_id){
          if(o)o.innerHTML='<div class="good">الشغل بدأ على الخطة المعتمدة.</div>'+(r.file?'<div class="file"><a href="'+r.file+'" target="_blank">افتح المخرج</a> · <a href="'+r.file+'?download=1">نزّله</a></div>':'<div class="step">'+pesc(r.state||"")+' — المهمة على الغرفة.</div>');
        }else if(o){o.innerHTML='<div class="bad">'+pesc((r&&(r.notes||r.error))||"ما بدأتش، جرّب تاني.")+'</div>'}
        setTimeout(renderPlan,1500);
      });
    }
  };
  window.renderPlan=renderPlan;
  renderPlan();
  setInterval(renderPlan,20000);
  go.addEventListener("click",()=>send("local"));
})();
</script>`;

const OFFICE_NAMES={"cloudflare-workers-ai":"Workers AI","workers-ai":"Workers AI","workers-ai-llm":"Workers AI","openrouter":"OpenRouter","resend":"Resend","huggingface-zerogpu":"ZeroGPU","groq":"Groq","gemini":"Gemini"};
const AR_D="٠١٢٣٤٥٦٧٨٩";
const arNum=(n)=>String(n==null?"":n).replace(/[0-9]/g,d=>AR_D[Number(d)]);
const AR_MONTHS=["يناير","فبراير","مارس","أبريل","مايو","يونيو","يوليو","أغسطس","سبتمبر","أكتوبر","نوفمبر","ديسمبر"];
const offDate=(ts)=>{if(!ts)return "";const d=new Date(ts);return arNum(d.getUTCDate())+" "+AR_MONTHS[d.getUTCMonth()]+" "+arNum(d.getUTCFullYear())};
const offAgo=(ts)=>{
  if(!ts)return "";
  const mn=Math.round(Math.max(0,Date.now()-ts)/60000);
  if(mn<1)return "دلوقتي";
  if(mn<60)return "منذ "+arNum(mn)+" دقيقة";
  const h=Math.round(mn/60); if(h<24)return "منذ "+arNum(h)+" ساعة";
  return "منذ "+arNum(Math.round(h/24))+" يوم";
};
const offState=(s)=>{
  const m={idle:["مش شغال","st-idle"],running:["شغال","st-running"],waiting_quota:["مستني حصة","st-waiting_quota"],waiting_user:["مستني موافقتك","st-waiting_user"],blocked:["متوقف","st-blocked"],failed:["فشل","st-failed"],done:["خلص","st-done"],not_started:["لسه ما بدأ","st-idle"],queued:["في الطابور","st-idle"]};
  return m[s]||["خامل","st-idle"];
};
const isTest=(s)=>/test|j-tc|tc-|probe/i.test(String(s||""));
const MAP_RULES=[[/نشر|صفحة|موقع|ويب/,"desk-web"],[/إشعار|بريد/,"desk-auto"],[/حصص|عدّاد|حصة/,"desk-ops"],[/حالات|لوحة|بروفينانس/,"dev-site"],[/مراجعة/,"reviewer"],[/موافق/,"manager"],[/تسعير|سعر/,"desk-design"]];
const mapDesk=(d)=>{
  const s=String(d.name||"")+" "+String(d.role||"");
  for(const r of MAP_RULES){if(r[0].test(s))return r[1]}
  return null;
};
const QUOTA_LABEL={neurons:"المعرّفات المستخدمة",clips:"المقاطع المستخدمة",requests:"الطلبات المستخدمة",emails:"الإيميلات المستخدمة",images:"الصور المستخدمة",translations:"الترجمات المستخدمة",calls:"النداءات المستخدمة"};
const officePage=async(db)=>{
  const qq=async(sql)=>{try{return (await db.prepare(sql).all()).results||[]}catch(e){return []}};
  const org=await qq("SELECT * FROM org WHERE active=1");
  const desks=await qq("SELECT * FROM desks");
  const jobs=await qq("SELECT * FROM jobs ORDER BY created_at DESC LIMIT 40");
  const events=await qq("SELECT * FROM events ORDER BY ts DESC LIMIT 200");
  const reviews=await qq("SELECT * FROM reviews ORDER BY ts DESC LIMIT 40");
  const quotas=await qq("SELECT * FROM quotas ORDER BY provider");
  const realJobs=jobs.filter(j=>!isTest(j.id)&&!isTest(j.title));
  const realDesks=desks.filter(d=>!isTest(d.job_id)&&!isTest(d.id));
  const realRev=reviews.filter(r=>!isTest(r.job_id));
  const jobById={}; realJobs.forEach(j=>{jobById[j.id]=j});
  const activeJob=realJobs.find(j=>j.state==="running")||realJobs[0]||null;
  const mapped={};
  const unmapped=[];
  realDesks.forEach(d=>{const k=mapDesk(d); if(k){(mapped[k]=mapped[k]||[]).push(d)} else {unmapped.push(d)}});
  const evByJob={}; events.forEach(e=>{if(e.job_id){(evByJob[e.job_id]=evByJob[e.job_id]||[]).push(e)}});
  const card=(o)=>{
    const list=(mapped[o.id]||[]).slice().sort((a,b)=>(b.updated_at||0)-(a.updated_at||0));
    let state="idle", line="", extra="";
    if(list.length){
      const top=list[0], jb=jobById[top.job_id];
      state=top.state||"done";
      line=(top.step||offState(state)[0])+(jb?" · "+jb.title:"");
      if(top.steps_total)extra="خطوة "+arNum(top.step_no||0)+" من "+arNum(top.steps_total);
      extra+=(extra?" · ":"")+"اتحدثت "+offAgo(top.updated_at);
      if(list.length>1)extra+=" · "+arNum(list.length)+" خطوات مسجّلة";
    }
    const ACTIVE=(st)=>/running|waiting|blocked|failed/.test(String(st||""));
    if(o.id==="manager"&&activeJob&&(!list.length||!ACTIVE(state))){
      state=activeJob.state==="running"?"running":state;
      line="بيدير: "+activeJob.title;
    }
    if(o.id==="reviewer"){
      const r=realRev[0];
      if(r&&(!list.length||!ACTIVE(state))){state=r.verdict==="STOP"?"blocked":"done";line="آخر توقيع: "+(r.verdict==="STOP"?"رفض":"موافقة")+" · "+offAgo(r.ts)}
    }
    const lbl=offState(state)[0], cls=offState(state)[1];
    return `<div class="desk s-${esc(state)}" data-desk="${esc(o.id)}" data-state="${esc(state)}"><div class="dh"><span class="dot"></span><b>${esc(o.name)}</b></div><div class="role">${esc(o.role||"")}</div><div class="st ${cls}">${lbl}${line?" — "+esc(line):""}</div>${extra?`<div class="meta">${extra}</div>`:""}</div>`;
  };
  const room=(title,cls,list)=>{
    const cards=list.map(card).join("");
    const allIdle=list.every(o=>!(mapped[o.id]||[]).length)&&!(list.length===1&&list[0].id==="manager"&&activeJob)&&!(list.length===1&&list[0].id==="reviewer"&&realRev[0]);
    return `<div class="room ${cls}"><h2>${title}</h2>${cards}${allIdle?`<div class="meta">مفيش شغل مسجّل في الغرفة دي</div>`:""}</div>`;
  };
  const lv=(l)=>org.filter(o=>o.level===l);
  const flowDesks=(activeJob?(realDesks.filter(d=>d.job_id===activeJob.id)).slice().sort((a,b)=>(a.step_no||0)-(b.step_no||0)):[]);
  const cur=flowDesks.filter(s=>s.state==="running").pop()||flowDesks[flowDesks.length-1];
  const lastRev=realRev[0];
  const flow=activeJob?`<h2 style="font-size:15px;margin:22px 0 4px">الشغل الحالي: ${esc(activeJob.title)}</h2>
  <div class="jobbar"><span class="pill">${offState(activeJob.state)[0]}</span><span class="pill">${offDate(activeJob.created_at)}</span></div>
  <div class="flow">
   <div class="stage"><div class="sn">المدير</div><div class="sv">${esc(activeJob.title)}</div></div>
   ${flowDesks.map((s,i)=>`<div class="stage ${cur&&cur.id===s.id?"cur":""}"><div class="sn">${arNum(i+1)}. ${esc(s.name)}</div><div class="sv">${esc(s.step||offState(s.state)[0])}</div></div>`).join("")}
   <div class="stage gate"><div class="sn">بوابة المراجعة</div><div class="sv">${lastRev?(lastRev.verdict==="STOP"?"رفض":"موافقة")+" · "+offAgo(lastRev.ts):"لسه ما وقّعش"}</div></div>
   <div class="stage"><div class="sn">التسليم لصاحب المكتب</div><div class="sv">${activeJob.state==="done"?"اتسلّم":(lastRev&&lastRev.verdict!=="STOP"?"مستني موافقتك":"مستني التوقيع")}</div></div>
  </div>`:"";
  const hist=realJobs.slice(0,6).map(j=>{
    const ds=realDesks.filter(d=>d.job_id===j.id);
    const evs=(evByJob[j.id]||[]).slice(0,3);
    return `<details><summary>${esc(j.title)} — <span class="pill">${offState(j.state)[0]}</span> — <span class="date">${offDate(j.created_at)}</span></summary>
    <div class="meta" style="margin-top:8px">${ds.length?ds.map(d=>`• ${esc(d.name)}: ${esc(d.step||offState(d.state)[0])}${d.updated_at?" · "+offAgo(d.updated_at):""}`).join("<br>"):"مفيش مكاتب مسجّلة"}</div>
    ${evs.length?`<div class="meta" style="margin-top:6px">${evs.map(e=>`— ${esc(e.text)} · ${offAgo(e.ts)}`).join("<br>")}</div>`:""}</details>`;
  }).join("");
  const qrows=quotas.filter(q=>!isTest(q.provider)).map(q=>{
    const lbl=QUOTA_LABEL[q.unit]||"المستخدم";
    const brand=OFFICE_NAMES[q.provider]||"";
    const used=q.limit_today?arNum(q.used_today)+" من "+arNum(q.limit_today):arNum(q.used_today);
    const pct=q.limit_today?Math.min(100,Math.round(q.used_today/q.limit_today*100)):0;
    return `<div><div class="q"><span>${esc(lbl)}${brand?` <span class="meta">(${esc(brand)})</span>`:""}</span><span>${used}</span></div><div class="qbar"><i style="width:${pct}%"></i></div></div>`;
  }).join("");
  const html=`${shellHead("المكتب","/").replace('<div class="brand">استوديو</div>','<div class="brand">المكتب</div>')}
${OFFICE_CSS}
${INTAKE_CSS}
<main class="wrap"><div class="hero"><h1>المكتب</h1><p>الدور والمكاتب والمراجع، والحالة من سجلات المكتب نفسها. ${offDate(Date.now())}</p></div>
${INTAKE_HTML}
<div class="floor">
${room("المدير والاستقبال","r-mgr",lv("manager").concat(lv("intake")))}
${room("قادة الفرق","r-leads",lv("lead"))}
${room("المراجعة المستقلة","r-rev",lv("reviewer"))}
${room("المكاتب المتخصصة","r-desks",lv("desk"))}
<div class="room r-hist"><h2>سجل الشغل</h2>${hist||'<div class="meta">مفيش شغل مسجّل لسه</div>'}</div>
</div>
${flow}
<h2 style="font-size:15px;margin:22px 0 4px">حصص المزوّدين النهاردة</h2>
<div class="room">${qrows||'<div class="meta">مفيش عدّادات مسجّلة</div>'}</div>
<div class="note">بوابة المراجعة: مفيش حاجة بتوصلك قبل ما المراجع المستقل يوقّع. المكاتب المتخصصة بتتصل بخطوات الشغل المسجّلة حسب تخصص كل مكتب، والحالات كلها من صفوف المكتب في قاعدة البيانات.</div>
</main>

</html>`;
  return html;
};




const WA_NUM="16506401551";
const waitingPage=async(db)=>{
  const qq=async(sql)=>{try{return (await db.prepare(sql).all()).results||[]}catch(e){return []}};
  const jobs=(await qq("SELECT * FROM jobs ORDER BY created_at DESC LIMIT 60")).filter(j=>!isTest(j.id)&&!isTest(j.title));
  const revs=await qq("SELECT * FROM reviews ORDER BY ts DESC LIMIT 60");
  const cmsRows=await qq("SELECT job_id,quote,issue,reply,state FROM comments ORDER BY ts ASC LIMIT 400");
  const cmsBy={};for(const c of cmsRows){(cmsBy[c.job_id]=cmsBy[c.job_id]||[]).push(c)}
  const cmsHtml=(jid)=>{const cs=cmsBy[jid]||[];if(!cs.length)return "";return '<div style="margin-top:8px;font-size:12.5px;line-height:1.8">'+cs.map((c,i)=>'<div style="margin:5px 0"><b>'+(i+1)+'.</b> «'+esc(String(c.quote||"").slice(0,90))+'» — '+esc(c.issue||"")+'<div style="color:#8B857C;margin-inline-start:12px">رد المكتب: '+(c.reply?esc(c.reply):"لسه مفيش رد")+'</div></div>').join("")+'</div>'};
  const arts=await qq("SELECT job_id,media_id,name FROM artifacts WHERE state='live' ORDER BY created_at DESC LIMIT 200");
  const artOf=(jid)=>arts.filter(a=>a.job_id===jid)[0]||null;
  const items=[];
  jobs.filter(j=>j.state==="queued").forEach(j=>items.push({t:j.title,n:"اتسجّلت للاستوديو ومستنية الاستوديو يستلمها.",id:j.id,a:null}));
  jobs.filter(j=>j.state==="review_wait").forEach(j=>{const r=revs.filter(x=>x.job_id===j.id)[0];const mins=Math.max(0,Math.round((Date.now()-Number(j.created_at||0))/60000));items.push({t:j.title,n:((r&&r.notes)||"المراجعة مستنية كوتة، والمخرج محفوظ كمسودة.")+" · مستنية من "+mins+" دقيقة",id:j.id,a:null,c:cmsHtml(j.id)})});
  jobs.filter(j=>j.state==="blocked").forEach(j=>{const r=revs.filter(x=>x.job_id===j.id)[0];const a=artOf(j.id);items.push({t:j.title,n:r?((/^المهمة اتقطعت/.test(String(r.notes||""))?"المكتب وقفها: ":"المراجع المستقل وقفها: ")+r.notes):"المراجع المستقل وقفها.",id:j.id,a:a?a.media_id:null,c:cmsHtml(j.id)})});
  const body=items.length?items.map(x=>`<div class="card wait"><h3>${esc(x.t)}</h3><p>${esc(x.n)}</p>${x.c||""}<p style="margin-top:6px">${x.a?`<a href="/media/${esc(x.a)}" target="_blank">افتح المسودة</a> · <a href="/media/${esc(x.a)}?download=1">نزّلها</a> · `:""}<a href="/deliveries">التسليمات</a></p></div>`).join(""):'<div class="empty">مفيش حاجة مستنياك دلوقتي.</div>';
  return shellHead("مستني منك","/waiting")+FLOOR_CSS+`<main class="wraplist"><div class="card" style="background:transparent;border:0;padding:0 0 6px"><h3 style="font-size:17px">مستني منك</h3><p>كل حاجة محتاجة قرارك، في مكان واحد. مفيش حاجة هنا غير اللي سجل المكتب إنه واقف عليها فعلًا.</p></div>${body}</main></body></html>`;
};

const teamPage=async(db)=>{
  const qq=async(sql)=>{try{return (await db.prepare(sql).all()).results||[]}catch(e){return []}};
  const org=await qq("SELECT * FROM org WHERE active=1");
  const desks=(await qq("SELECT * FROM desks")).filter(d=>!isTest(d.job_id)&&!isTest(d.id));
  const jobs=(await qq("SELECT * FROM jobs ORDER BY created_at DESC LIMIT 60")).filter(j=>!isTest(j.id)&&!isTest(j.title));
  const mapped={};desks.forEach(d=>{const k=mapDesk(d);if(k){(mapped[k]=mapped[k]||[]).push(d)}});
  const byName={};org.forEach(o=>{byName[o.name]=o});
  const st=(o)=>{const l=(mapped[o.id]||[]).slice().sort((a,b)=>(b.updated_at||0)-(a.updated_at||0))[0];if(!l)return["فاضي","d-idle"];const s=l.state||"done";if(/running|working|waiting/.test(s))return["مشغول","d-busy"];if(/blocked|failed/.test(s))return["محتاج موافقة","d-perm"];return["فاضي","d-idle"]};
  const sq=jobs.filter(j=>j.lane==="studio"&&j.state==="queued")[0]||null;
  const sw=jobs.filter(j=>j.lane==="studio"&&j.state==="working")[0]||null;
  const studioChip=`<div class="card studio"><h3>الاستوديو</h3><p>عضو في التيم، بيعمل الجزء اللي محتاج جهاز أو ملف</p><p style="margin-top:6px"><span class="dot ${(sw||sq)?"d-busy":"d-idle"}"></span> ${sw?"بيشتغل على: "+esc(sw.title).slice(0,40):(sq?"مستني شغل":"فاضي")}</p></div>`;
  const emp=(o)=>`<div class="card"><h3>${esc(o.name)}</h3><p>${esc(o.role||"")}</p><p style="margin-top:6px"><span class="dot ${st(o)[1]}"></span> ${st(o)[0]}</p></div>`;
  const team=(t)=>{
    const list=t.desks.map(n=>byName[n]).filter(Boolean);
    return `<section class="grp"><div class="gh">${t.name}</div><div class="org">${list.map(emp).join("")}${studioChip}</div></section>`;
  };
  const grp=(name,list)=>`<section class="grp"><div class="gh">${name}</div><div class="org">${list.map(emp).join("")}</div></section>`;
  const ceo=`<div class="card ceo"><h3>صاحب المكتب</h3><p>صاحب المكتب</p></div>`;
  const vacant=(t)=>`<div class="card vacant"><h3>${t}</h3><p>مقعد فاضي</p><p style="margin-top:8px"><a href="/quotes" style="display:inline-block;background:#DA9952;color:#241C0C;font-weight:700;border-radius:8px;padding:6px 10px;text-decoration:none">وظّف</a></p></div>`;
  return shellHead("الفريق","/team")+FLOOR_CSS+`<main class="wraplist">
  <div class="hero" style="padding:22px 0 4px"><h1>الفريق</h1><p>مين شغّال في المكتب النهاردة، ومين فاضي، ومين مستني قرارك.</p></div>
  ${ceo}
  <div style="width:1px;height:14px;background:rgba(255,255,255,.12);margin:0 auto"></div>
  ${grp("الإدارة والاستقبال",org.filter(o=>o.level==="manager"||o.level==="intake"))}
  ${grp("قادة الفرق",org.filter(o=>o.level==="lead"))}
  ${grp("المراجعة المستقلة",org.filter(o=>o.level==="reviewer"))}
  ${TEAMS.map(team).join("")}
  <section class="grp"><div class="gh">مكاتب مطلوبة</div><div class="org">${vacant("مكتب المونتاج")}${vacant("مكتب الصوت")}</div></section>
  </main></body></html>`;
};


const roomPage=async(db)=>{
  const qq=async(sql)=>{try{return (await db.prepare(sql).all()).results||[]}catch(e){return []}};
  const org=await qq("SELECT * FROM org WHERE active=1");
  const desks=await qq("SELECT * FROM desks");
  const jobs=await qq("SELECT * FROM jobs ORDER BY created_at DESC LIMIT 60");
  const reviews=await qq("SELECT * FROM reviews ORDER BY ts DESC LIMIT 40");
  const realJobs=jobs.filter(j=>!isTest(j.id)&&!isTest(j.title));
  const realDesks=desks.filter(d=>!isTest(d.job_id)&&!isTest(d.id));
  const realRev=reviews.filter(r=>!isTest(r.job_id));
  const jobById={}; realJobs.forEach(j=>{jobById[j.id]=j});
  const activeJob=realJobs.find(j=>j.state==="running"||j.state==="working")||null;
  const mapped={};
  realDesks.forEach(d=>{const k=mapDesk(d); if(k){(mapped[k]=mapped[k]||[]).push(d)}});
  const mk=(o)=>{
    const list=(mapped[o.id]||[]).slice().sort((a,b)=>(b.updated_at||0)-(a.updated_at||0));
    let state="idle",task=null;
    if(list.length){const top=list[0],jb=jobById[top.job_id];state=top.state||"done";task=jb?jb.title:(top.step||null)}
    if(o.id==="manager"&&activeJob&&!/running|waiting|blocked|failed/.test(state)){state=activeJob.state;task=activeJob.title}
    if(o.id==="reviewer"&&realRev[0]&&!/running|waiting|blocked|failed/.test(state)){state=realRev[0].verdict==="STOP"?"blocked":"done";task="آخر توقيع: "+(realRev[0].verdict==="STOP"?"رفض":"موافقة")}
    return {id:o.id,name:o.name,role:o.role||"",level:o.level,state,busy:/running|working|waiting/.test(state),perm:/blocked|failed/.test(state),task};
  };
  const byName={}; org.forEach(o=>{byName[o.name]=o});
  const teamAgents=(t)=>{const out=[];t.desks.forEach(n=>{const o=byName[n];if(o)out.push(mk(o))});return out};
  const groups=[
    {k:"admin",t:"المدير والاستقبال",c:"#B39B7E",agents:org.filter(o=>o.level==="manager"||o.level==="intake").map(mk)},
    {k:"leads",t:"قادة الفرق",c:"#7E8F6B",agents:org.filter(o=>o.level==="lead").map(mk)},
    {k:"rev",t:"المراجعة المستقلة",c:"#557EA9",agents:org.filter(o=>o.level==="reviewer").map(mk)},
    {k:"tw",t:"تيم الكتابة والبحث",c:"#B08A5C",agents:teamAgents(TEAMS[4])},
    {k:"td",t:"تيم التصميم والرندر",c:"#A4614B",agents:teamAgents(TEAMS[0])},
    {k:"ta",t:"تيم الأتمتة",c:"#509E91",agents:teamAgents(TEAMS[1])},
    {k:"te",t:"تيم المونتاج",c:"#8A6FA8",agents:teamAgents(TEAMS[2])},
    {k:"tv",t:"تيم الصوت",c:"#6F8AA4",agents:teamAgents(TEAMS[3])}
  ];
  const waiting=[];
  const queueN=realJobs.filter(j=>j.state==="queued").length;
  const blockedN=realJobs.filter(j=>j.state==="blocked").length;
  realJobs.filter(j=>j.state==="queued").forEach(j=>waiting.push({id:j.id,title:j.title}));
  realJobs.filter(j=>j.state==="blocked").forEach(j=>waiting.push({id:j.id,title:j.title}));
  return "<!doctype html><html lang=\"ar\" dir=\"rtl\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"robots\" content=\"noindex,nofollow\"><title>الغرفة | المكتب</title>"+ROOM_CSS+`
<div id="stage">
  <div id="labels"></div>
  <div id="card" hidden></div>
  <div id="loading">بجهّز الغرفة…</div>
  <div id="who"><b>المكتب</b><span class="hint" id="hint">اكتب مهمة والمكاتب بتنفّذها</span></div>
  <div id="chrome">
    <button class="cam on" data-cam="persp">الغرفة</button>
    <button class="cam" data-cam="top">من فوق</button>
    <a class="back" href="/plan">المخطط</a>
    <button class="cam" id="newjob">مهمة جديدة</button>
    ${blockedN?`<a class="count" href="/waiting">${arNum(blockedN)} محتاج قرارك</a>`:""}
    ${queueN?`<a class="count" href="/waiting">${arNum(queueN)} في الطابور</a>`:""}
    <span class="cnt" id="cnt"></span>
  </div>
  <script>(function(){try{if(localStorage.getItem("office_hint_done")){var h=document.getElementById("hint");if(h)h.style.display="none"}}catch(e){}})();</script>
  <div id="fallback" hidden>المتصفح ما شغّلش العرض ثلاثي الأبعاد. <a href="/plan">افتح المخطط</a></div>
  ${INTAKE_CSS}
  <div id="intakePanel" hidden><div class="ipanel"><button class="iclose" id="iclose">×</button>${INTAKE_HTML}</div></div>
  <style>
  #intakePanel{position:fixed;inset:0;background:rgba(20,19,15,.55);display:flex;align-items:center;justify-content:center;z-index:60;padding:18px;font-family:inherit}
  #intakePanel[hidden]{display:none}
  #intakePanel .ipanel{position:relative;max-width:600px;width:100%;max-height:86vh;overflow:auto;background:#1B1A16;border:1px solid rgba(255,255,255,.08);border-radius:18px;box-shadow:0 24px 60px rgba(0,0,0,.55);border-top:3px solid #2F5D50}
  #intakePanel .iclose{position:absolute;top:8px;left:10px;background:transparent;border:0;color:#8B857C;font-size:22px;line-height:1;cursor:pointer}
  #intakePanel .intake{padding:20px 20px 16px;color:#F4EFE8;background:transparent;border:0;margin:0}
  #intakePanel .intake h2{margin:0 0 14px;font-size:16px;font-weight:700;color:#F4EFE8}
  #intakePanel .intake .row{display:flex;gap:10px;flex-wrap:wrap;align-items:flex-start}
  #intakePanel .intake input[type=password],#intakePanel .intake textarea{background:#14130F;border:1px solid rgba(255,255,255,.09);border-radius:10px;color:#F4EFE8;font:14px/1.7 inherit;padding:11px}
  #intakePanel .intake input[type=password]{width:150px;letter-spacing:2px}
  #intakePanel .intake textarea{flex:1 1 320px;min-height:96px;resize:vertical}
  #intakePanel .intake textarea::placeholder,#intakePanel .intake input::placeholder{color:#6f6a62}
  #intakePanel .intake button{background:#2F5D50;color:#F4EFE8;border:0;border-radius:10px;padding:12px 20px;font:700 14px/1 inherit;cursor:pointer}
  #intakePanel .intake button:hover{background:#376e5e}
  #intakePanel .intake button:disabled{opacity:.55;cursor:default}
  #intakePanel .intake .hint{color:#8B857C;font-size:12.5px;margin-top:10px;line-height:1.9;display:block;clear:both}
  #intakePanel .intake .hint a{display:inline-block}
  #intakePanel .intake .hint a{color:#DA9952}
  #intakePanel .intake a{color:#DA9952;text-decoration:underline}
  #intakePanel .intake .out{margin-top:12px;font-size:13.5px;color:#F4EFE8}
  #intakePanel .intake .out .good{color:#5FD08A;font-weight:600}
  #intakePanel .intake .out .bad{color:#E0A29A;font-weight:600}
  #intakePanel .intake .out .step{color:#8B857C;font-size:12.5px;margin-top:5px}
  #intakePanel .intake .file a{color:#DA9952}
  #intakePanel .intake .acts{margin-top:10px;display:flex;justify-content:flex-start}
  #intakePanel .intake .frow{display:flex;align-items:center;gap:10px;margin-top:10px;flex-wrap:wrap}
  #intakePanel .intake .fbtn{background:transparent;border:1px solid rgba(255,255,255,.14);color:#F4EFE8;border-radius:10px;padding:9px 13px;font:12.5px/1 inherit;cursor:pointer}
  #intakePanel .intake .fchip{color:#8B857C;font-size:12px}
  #intakePanel .intake input[type=file]{display:none}
  </style>
</div>
<script>
(function(){
  var p=document.getElementById("intakePanel"),b=document.getElementById("newjob"),c=document.getElementById("iclose");
  var open=function(){p.hidden=false;var t=document.getElementById("brief");if(t)try{t.focus()}catch(e){}};
  if(b)b.addEventListener("click",open);
  if(c)c.addEventListener("click",function(){p.hidden=true});
  if(p)p.addEventListener("click",function(e){if(e.target===p)p.hidden=true});
  try{if(new URLSearchParams(location.search).get("new"))open()}catch(e){}
})();
</script>
<script type="module" src="/media/roomjs?v=94"></script>
<script>window.OFFICE=${JSON.stringify({groups}).replace(/</g,"\\u003c")};</script>
</body></html>`;
};

const ROOM_CSS=`<style>
html,body{height:100%;background:#14130F;overflow:hidden}
#stage{position:fixed;inset:0}
#stage canvas{display:block;width:100%;height:100%}
#labels{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.lab{position:absolute;left:0;top:0;transform:translate(-50%,-100%);pointer-events:none;cursor:pointer;text-align:center;will-change:transform;opacity:0;transition:opacity .12s}
.lab.show{opacity:1}
.lab .tag{display:inline-flex;align-items:center;gap:5px;height:19px;padding:0 7px;border-radius:6px;background:#26221F;color:#F4EFE8;font-size:10px;line-height:1;white-space:nowrap;box-shadow:0 2px 6px rgba(0,0,0,.5)}
.lab .tag b{font-weight:600}
.lab .tag i{color:#8B857C;font-style:normal}
.lab .sub{display:inline-flex;align-items:center;height:17px;padding:0 7px;border-radius:6px;background:#26221F;color:#F4EFE8;font-size:10px;line-height:1;margin-top:3px;box-shadow:0 2px 6px rgba(0,0,0,.5)}
.dot{width:6px;height:6px;border-radius:50%;display:inline-block}
.d-idle{background:#6E6A62}.d-busy{background:#E7A933}.d-perm{background:#B4544A}
#chrome{position:absolute;top:10px;right:12px;display:flex;gap:6px;align-items:center;z-index:5}
#chrome button,#chrome a{height:24px;display:inline-flex;align-items:center;padding:0 10px;border-radius:6px;background:#26221F;color:#8B857C;border:0;font:12px/1 inherit;text-decoration:none;cursor:pointer}
#chrome button.on{background:#2A2A26;color:#F4EFE8}
#chrome .count{background:#E7A933;color:#241C0C;font-weight:700;margin-inline-start:6px}
#chrome #newjob{background:#2F5D50;color:#F4EFE8;font-weight:700;height:26px;padding:0 13px;font-size:12.5px}
#who{position:absolute;top:12px;left:14px;z-index:5;text-align:left;pointer-events:none;font:12px/1.5 system-ui,sans-serif;color:#7b756a}
#who b{display:block;font-weight:600;font-size:12.5px;color:#4a453d}
#who .hint{display:block;font-size:11.5px;color:#6b675f;margin-top:1px}
@media(max-width:560px){
 #chrome{top:8px;right:8px;left:8px;gap:5px;flex-wrap:wrap;justify-content:flex-end}
 #chrome button,#chrome a{height:26px;padding:0 9px;font-size:11.5px}
 #chrome #newjob{height:28px;padding:0 11px;font-size:12px}
 #who{top:42px;right:10px;left:auto;text-align:right}
 #who b{font-size:12px}
 #who .hint{font-size:11px}
 #chrome .cnt{display:none!important}
 #chrome .count{height:26px;padding:0 9px;font-size:11.5px;margin-inline-start:0}
 .wcard{max-width:170px;padding:6px 8px 7px;font-size:12px}
 .wcard .ws{font-size:10px}
 .lab .tag{font-size:10.5px}
}
#fallback[hidden]{display:none}
#loading{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#6b6459;font-size:13px;background:#d8d2c8}
#loading[hidden]{display:none}
#card{position:absolute;inset-inline-start:14px;bottom:16px;max-width:300px;background:#1B1A16;border:1px solid rgba(255,255,255,.1);border-radius:12px;padding:13px 15px;box-shadow:0 10px 30px rgba(0,0,0,.45);font-size:12px;color:#F4EFE8}
#card[hidden]{display:none}
#card .cn{font-size:15px;font-weight:700;margin-bottom:2px}
#card .cr{color:#7a736a;margin-bottom:6px}
#card .cs{display:inline-block;padding:1px 8px;border-radius:20px;background:#eee9e0;color:#5d564c;font-size:11px}
#card .cs.busy{background:#f7e6c4;color:#8a5a12}
#card .cs.bad{background:#f6dedb;color:#9c3a30}
#card .ct{margin-top:7px;color:#4a453d;line-height:1.6}
#chrome .cnt{height:24px;display:inline-flex;align-items:center;padding:0 10px;border-radius:6px;background:#f0ece4;color:#4a453d;font-size:12px}
#fallback{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#8B857C;font-size:13px;background:#14130F}
#fallback a{color:#DA9952}
</style>`;

const ROOM_JS=`
import * as THREE from "/media/three160";
const D=window.OFFICE||{groups:[]};
const stage=document.getElementById("stage"),labWrap=document.getElementById("labels");
let renderer;
try{
  renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});
}catch(e){
  document.getElementById("fallback").hidden=false;throw e;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
renderer.setSize(window.innerWidth,window.innerHeight);
renderer.setClearColor(0x14130F,1);
stage.insertBefore(renderer.domElement,labWrap);
const scene=new THREE.Scene();
const hidables=[];
scene.fog=new THREE.Fog(0x14130F,48,105);
const persp=new THREE.PerspectiveCamera(46,window.innerWidth/window.innerHeight,0.1,120);
persp.position.set(0,7.9,19.4);persp.lookAt(0,0.4,-1.4);
const ortho=new THREE.OrthographicCamera(-9,9,7,-7,0.1,120);
ortho.position.set(0,22,0.5);ortho.up.set(0,0,-1);ortho.lookAt(0,0,0.5);
let cam=persp;
// lights
scene.add(new THREE.HemisphereLight(0xF4EFE8,0x2A2420,0.75));
const sun=new THREE.DirectionalLight(0xFFE7C8,1.1);sun.position.set(-8,12,8);scene.add(sun);
const win=new THREE.DirectionalLight(0x9FB6D8,0.35);win.position.set(0,6,-12);scene.add(win);
// floor
const floor=new THREE.Mesh(new THREE.PlaneGeometry(70,50),new THREE.MeshStandardMaterial({color:0xAD7D5A,roughness:0.85}));
floor.rotation.x=-Math.PI/2;scene.add(floor);
// walls
const wallMat=new THREE.MeshStandardMaterial({color:0xC2BFBA,roughness:0.95});
const back=new THREE.Mesh(new THREE.BoxGeometry(30,7,0.3),wallMat);back.position.set(0,3.5,-9);scene.add(back);hidables.push(back);
const left=new THREE.Mesh(new THREE.BoxGeometry(0.3,7,20),wallMat);left.position.set(-13,3.5,0);scene.add(left);hidables.push(left);
// window band with city silhouette
const glass=new THREE.Mesh(new THREE.PlaneGeometry(24,3.2),new THREE.MeshStandardMaterial({color:0x58698E,roughness:0.35,metalness:0.1,emissive:0x1A2436,emissiveIntensity:0.6}));
glass.position.set(0,3.4,-8.8);scene.add(glass);hidables.push(glass);
const cityMat=new THREE.MeshStandardMaterial({color:0x2A3346});
for(let i=0;i<26;i++){
  const w=0.5+Math.random()*0.8,h=0.5+Math.random()*2.2;
  const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,0.2),cityMat);
  b.position.set(-11.5+i*0.92,1.8+h/2,-8.6);scene.add(b);hidables.push(b);
}
// pendant globes
const globeMat=new THREE.MeshStandardMaterial({color:0xF4EFE8,emissive:0xFFE2B8,emissiveIntensity:1.2});
for(const x of [-7,0,7]){
  const g=new THREE.Mesh(new THREE.SphereGeometry(0.42,16,12),globeMat);g.position.set(x,5.2,0);scene.add(g);hidables.push(g);
  const l=new THREE.PointLight(0xFFD9A8,0.55,22);l.position.set(x,5.0,0);scene.add(l);
  const cord=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,1.6),new THREE.MeshStandardMaterial({color:0x2A2A26}));
  cord.position.set(x,6.1,0);scene.add(cord);hidables.push(cord);
}
// zone + desk layout
const zoneW=9.4,zoneD=5.2,gapX=0.8,gapZ=1.0;
const zoneMat=(c)=>new THREE.MeshStandardMaterial({color:c,roughness:1});
const deskTop=new THREE.MeshStandardMaterial({color:0xE8E4E2,roughness:0.7});
const darkMat=new THREE.MeshStandardMaterial({color:0x23231F,roughness:0.6});
const copper=new THREE.MeshStandardMaterial({color:0xD2743A,roughness:0.45,metalness:0.5});
const plantMat=new THREE.MeshStandardMaterial({color:0x4E7A52,roughness:0.9});
const potMat=new THREE.MeshStandardMaterial({color:0x7A5B43,roughness:0.9});
const skin=new THREE.MeshStandardMaterial({color:0xC9A27E,roughness:0.9});
const chairMat=new THREE.MeshStandardMaterial({color:0x1B1A16,roughness:0.8});
const legs=new THREE.MeshStandardMaterial({color:0x2F3A44,roughness:0.9});
const labels=[];
const deskGroup=(a,color)=>{
  const g=new THREE.Group();
  const top=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.07,0.75),deskTop);top.position.y=0.74;g.add(top);
  for(const dx of [-0.65,0.65])for(const dz of [-0.28,0.28]){
    const leg=new THREE.Mesh(new THREE.BoxGeometry(0.06,0.72,0.06),darkMat);leg.position.set(dx,0.36,dz);g.add(leg);
  }
  const mon=new THREE.Mesh(new THREE.BoxGeometry(0.56,0.34,0.05),darkMat);mon.position.set(0,0.98,-0.18);mon.rotation.x=-0.12;g.add(mon);
  const scr=new THREE.Mesh(new THREE.PlaneGeometry(0.5,0.28),new THREE.MeshStandardMaterial({color:0x5C7E8E,emissive:0x24404E,emissiveIntensity:0.5}));
  scr.position.set(0,0.98,-0.15);scr.rotation.x=-0.12;g.add(scr);
  const stand=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.12),darkMat);stand.position.set(0,0.82,-0.18);g.add(stand);
  const pole=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,0.5),copper);pole.position.set(0.55,1.0,0.1);g.add(pole);
  const arm=new THREE.Mesh(new THREE.CylinderGeometry(0.02,0.02,0.34),copper);arm.position.set(0.42,1.24,0.1);arm.rotation.z=1.1;g.add(arm);
  const shade=new THREE.Mesh(new THREE.ConeGeometry(0.11,0.14,12),copper);shade.position.set(0.28,1.2,0.1);shade.rotation.z=0.5;g.add(shade);
  const pot=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.07,0.12,10),potMat);pot.position.set(-0.55,0.82,0.16);g.add(pot);
  const leaf=new THREE.Mesh(new THREE.IcosahedronGeometry(0.13,0),plantMat);leaf.position.set(-0.55,0.96,0.16);g.add(leaf);
  // chair
  const seat=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.07,0.5),chairMat);seat.position.set(0,0.46,0.62);g.add(seat);
  const backr=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.55,0.07),chairMat);backr.position.set(0,0.74,0.86);g.add(backr);
  const base=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.44),darkMat);base.position.set(0,0.22,0.62);g.add(base);
  // seated figure
  const torso=new THREE.Mesh(new THREE.BoxGeometry(0.36,0.46,0.24),new THREE.MeshStandardMaterial({color:color,roughness:0.9}));
  torso.position.set(0,0.86,0.62);g.add(torso);
  const head=new THREE.Mesh(new THREE.SphereGeometry(0.12,14,10),skin);head.position.set(0,1.18,0.62);g.add(head);
  const armL=new THREE.Mesh(new THREE.BoxGeometry(0.09,0.34,0.09),new THREE.MeshStandardMaterial({color:color,roughness:0.9}));
  armL.position.set(-0.21,0.86,0.5);armL.rotation.x=-0.7;g.add(armL);
  const armR=armL.clone();armR.position.x=0.21;g.add(armR);
  const thigh=new THREE.Mesh(new THREE.BoxGeometry(0.32,0.12,0.36),legs);thigh.position.set(0,0.56,0.44);g.add(thigh);
  const shin=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.36,0.12),legs);shin.position.set(0,0.3,0.28);g.add(shin);
  return g;
};
const cols=2;
D.groups.forEach((grp,gi)=>{
  const col=gi%cols,row=Math.floor(gi/cols);
  const zx=(col===0?1:-1)*(zoneW/2+gapX/2);
  const zz=(row-1.5)*(zoneD+gapZ);
  const zone=new THREE.Mesh(new THREE.BoxGeometry(zoneW,0.04,zoneD),zoneMat(new THREE.Color(grp.c).getHex()));
  zone.position.set(zx,0.02,zz);scene.add(zone);
  const n=Math.max(1,grp.agents.length),perRow=Math.min(3,n);
  grp.agents.forEach((a,i)=>{
    const r=Math.floor(i/perRow),c=i%perRow;
    const dx=zx+((c-(perRow-1)/2)*2.1);
    const dz=zz+((r-((Math.ceil(n/perRow)-1)/2))*1.9);
    const d=deskGroup(a,grp.c);d.position.set(dx,0,dz);scene.add(d);
    const el=document.createElement("div");el.className="lab";
    el.innerHTML='<span class="tag"><span class="dot '+(a.perm?"d-perm":(a.busy?"d-busy":"d-idle"))+'"></span><b>'+a.name+'</b> <i>'+a.role+'</i></span>'+
      (a.busy&&a.task?'<div><span class="sub">بيشتغل على: '+String(a.task).slice(0,30)+'</span></div>':'');
    labWrap.appendChild(el);
    labels.push({el,pos:new THREE.Vector3(dx,1.42,dz),desk:a});
  });
});
const v=new THREE.Vector3();
function placeLabels(){
  const w=window.innerWidth,h=window.innerHeight;
  for(const L of labels){
    v.copy(L.pos).project(cam);
    const x=(v.x*0.5+0.5)*w, y=(-v.y*0.5+0.5)*h;
    const vis=v.z<1&&x>-120&&x<w+120&&y>-60&&y<h+60;
    L.el.style.display=vis?"block":"none";
    L.el.style.transform="translate(-50%,-100%) translate("+x.toFixed(1)+"px,"+y.toFixed(1)+"px)";
  }
}
document.querySelectorAll(".cam").forEach(b=>b.addEventListener("click",()=>{
  document.querySelectorAll(".cam").forEach(x=>x.className="cam");
  b.className="cam on";
  cam=b.getAttribute("data-cam")==="top"?ortho:persp;
  const isTop=cam===ortho;
  hidables.forEach(o=>o.visible=!isTop);
  if(isTop){const a=window.innerWidth/window.innerHeight;const s=13.4;ortho.left=-s*a;ortho.right=s*a;ortho.top=s;ortho.bottom=-s;ortho.updateProjectionMatrix();}
}));
function resize(){
  const w=window.innerWidth,h=window.innerHeight;
  renderer.setSize(w,h);
  persp.aspect=w/h;persp.updateProjectionMatrix();
  const a=w/h,s=13.4;ortho.left=-s*a;ortho.right=s*a;ortho.top=s;ortho.bottom=-s;ortho.updateProjectionMatrix();
}
window.addEventListener("resize",resize);
let frames=0,t0=performance.now(),fell=false;
function loop(){
  if(!fell&&frames<2&&performance.now()-t0>10000){fell=true;document.getElementById("fallback").hidden=false;}
  renderer.render(scene,cam);placeLabels();frames++;
  requestAnimationFrame(loop);
}
loop();
`;

const FLOOR_CSS=`<style>
body{background:#14130F}
.floorwrap{position:relative;margin:0;padding:0 0 0 0;background:#14130F}
.floorwrap svg{display:block;width:100%;height:auto;background:#14130F}
.tag{display:inline-flex;align-items:center;gap:5px;height:19px;padding:0 7px;border-radius:6px;background:#26221F;color:#F4EFE8;font-size:10px;line-height:1;white-space:nowrap;box-shadow:0 1px 3px rgba(0,0,0,.45);cursor:pointer}
.tag b{font-weight:600}
.tag i{color:#8B857C;font-style:normal}
.dot{width:6px;height:6px;border-radius:50%;display:inline-block}
.d-idle{background:#6E6A62}.d-busy{background:#E7A933}.d-perm{background:#B4544A}.d-off{background:transparent;border:1px solid #6E6A62}
.sub{display:inline-flex;align-items:center;height:17px;padding:0 7px;border-radius:6px;background:#26221F;color:#F4EFE8;font-size:10px;line-height:1;margin-top:3px;box-shadow:0 1px 3px rgba(0,0,0,.45)}
.counter{position:absolute;top:10px;left:12px;height:23px;display:inline-flex;align-items:center;gap:6px;padding:0 10px;border-radius:6px;background:#E7A933;color:#241C0C;font-weight:700;font-size:11px;text-decoration:none}
.zonelabel{font-size:11px;fill:rgba(244,239,232,.62)}
#dock{position:fixed;top:0;bottom:0;left:0;width:300px;background:#1B1A16;border-right:1px solid var(--line);transform:translateX(-100%);transition:transform .18s ease;z-index:20;display:flex;flex-direction:column}
#dock.open{transform:none}
.dhead{display:flex;align-items:flex-start;gap:8px;padding:12px 12px 8px}
.dname{font-size:17px;font-weight:600;color:#F4EFE8}
.dmeta{font-size:11px;color:#8B857C;margin-top:2px}
#dclose{margin-inline-start:auto;background:transparent;border:0;color:#8B857C;font-size:18px;cursor:pointer;line-height:1}
.dtabs{display:flex;gap:4px;padding:0 12px 8px;border-bottom:1px solid var(--line)}
.dtabs button{background:transparent;border:0;color:#9A948B;font-size:11px;padding:4px 8px;border-radius:6px;cursor:pointer;font-family:inherit}
.dtabs button.on{background:#2A2A26;color:#F4EFE8}
.dmsgs{flex:1;overflow:auto;padding:10px 12px;font-size:12px;line-height:1.65}
.blk{background:#D89953;color:#2A2118;border-radius:6px;padding:8px;margin:6px 0;white-space:pre-wrap}
.blk.me{background:#26221F;color:#F4EFE8}
.dnote{color:#8B857C;font-size:11px}
.dinput{display:flex;gap:6px;padding:10px 12px;border-top:1px solid var(--line)}
.dinput input{flex:1;background:#14130F;border:1px solid #DA9952;border-radius:999px;color:#F4EFE8;font-size:12px;padding:7px 12px;font-family:inherit}
.dinput button{background:#DA9952;border:0;border-radius:999px;color:#241C0C;font-weight:700;font-size:12px;padding:0 12px;cursor:pointer}
.intake{border:1px solid var(--line);border-radius:10px;padding:12px;background:#1B1A16;margin:12px 0}
.intake h2{margin:0 0 8px;font-size:15px;color:#F4EFE8}
.intake .row{display:flex;gap:6px;align-items:flex-start;flex-wrap:wrap}
.intake textarea{flex:1;min-width:220px;min-height:46px;background:#14130F;border:1px solid var(--line);border-radius:8px;color:#F4EFE8;font:12px/1.6 inherit;padding:8px 10px}
.intake input[type=password]{background:#14130F;border:1px solid var(--line);border-radius:8px;color:#F4EFE8;padding:8px 10px;font-size:12px;width:120px}
.intake button{background:#DA9952;border:0;border-radius:8px;color:#241C0C;font-weight:700;font-size:12px;padding:8px 12px;cursor:pointer;font-family:inherit}
.intake button.ghost{background:transparent;border:1px solid #DA9952;color:#DA9952}
.intake .hint{color:#8B857C;font-size:11px;margin-top:6px}
.intake .out{margin-top:8px;font-size:12px}
.intake .good{color:#F4EFE8}
.intake .bad{color:#E0A29A}
.intake .step{color:#8B857C;font-size:11px;margin-top:4px}
.intake .file a{color:#DA9952}
.intake .wa{display:inline-flex;align-items:center;gap:6px;margin-top:8px;background:#DA9952;color:#241C0C;font-weight:700;border-radius:8px;padding:8px 12px;text-decoration:none;font-size:12px}
.wraplist{max-width:900px;margin:0 auto;padding:16px}
.grp{margin-top:18px}
.gh{display:inline-flex;align-items:center;height:24px;padding:0 12px;border-radius:6px;background:#26221F;color:#F4EFE8;font-size:12px;line-height:1;margin-bottom:8px}
.org{display:flex;flex-wrap:wrap;gap:8px}
.org .card{flex:1 1 200px;min-width:0;max-width:340px;margin:0}
.card.ceo{background:#DA9952;border-color:#DA9952;text-align:center;max-width:460px;margin:0 auto}
.card.ceo h3{color:#241C0C;font-size:15px}.card.ceo p{color:#3A2A16}
.card.studio{border-color:#DA9952;background:#221B12}
.card.studio h3{color:#DA9952}
.card.vacant{border-style:dashed}
@media(max-width:560px){
 .wraplist{padding:12px}
 .org .card{flex:1 1 100%;max-width:100%}
 .gh{display:flex;justify-content:center;width:100%}
 .ceo{max-width:100%}
}
.card{background:#1B1A16;border:1px solid var(--line);border-radius:10px;padding:12px;margin:8px 0}
.card.wait{border-color:#7A4038}
.card h3{margin:0 0 4px;font-size:15px;color:#F4EFE8}
.card p{margin:0;color:#8B857C;font-size:12px}
.card a{color:#DA9952;font-size:12px;text-decoration:none}
.empty{color:#8B857C;font-size:12px;border:1px dashed var(--line);border-radius:10px;padding:14px;text-align:center}
</style>`;

const TEAMS=[
 {id:"t-design",name:"تيم التصميم والرندر",color:"#A4614B",desks:["مكتب التصميم","مكتب الصور","مكتب بناء المواقع","مطوّر الموقع"],strong:"مكتب التصميم"},
 {id:"t-auto",name:"تيم الأتمتة",color:"#509E91",desks:["مكتب الأتمتة","مكتب الخدمة"],strong:"مكتب الأتمتة"},
 {id:"t-edit",name:"تيم المونتاج",color:"#8A6FA8",desks:["مكتب المونتاج"],strong:"مكتب المونتاج"},
 {id:"t-voice",name:"تيم الصوت",color:"#6F8AA4",desks:["مكتب الصوت"],strong:"مكتب الصوت"},
 {id:"t-write",name:"تيم الكتابة والبحث",color:"#B08A5C",desks:["مكتب الكتابة"],strong:"مكتب الكتابة"}
];
const officeV3=async(db)=>{
  const qq=async(sql)=>{try{return (await db.prepare(sql).all()).results||[]}catch(e){return []}};
  const org=await qq("SELECT * FROM org WHERE active=1");
  const desks=await qq("SELECT * FROM desks");
  const jobs=await qq("SELECT * FROM jobs ORDER BY created_at DESC LIMIT 60");
  const reviews=await qq("SELECT * FROM reviews ORDER BY ts DESC LIMIT 40");
  const realJobs=jobs.filter(j=>!isTest(j.id)&&!isTest(j.title));
  const realDesks=desks.filter(d=>!isTest(d.job_id)&&!isTest(d.id));
  const realRev=reviews.filter(r=>!isTest(r.job_id));
  const jobById={}; realJobs.forEach(j=>{jobById[j.id]=j});
  const activeJob=realJobs.find(j=>j.state==="running"||j.state==="working")||null;
  const mapped={};
  realDesks.forEach(d=>{const k=mapDesk(d); if(k){(mapped[k]=mapped[k]||[]).push(d)}});
  const mk=(o)=>{
    const list=(mapped[o.id]||[]).slice().sort((a,b)=>(b.updated_at||0)-(a.updated_at||0));
    let state="idle",task=null,jid=null;
    if(list.length){const top=list[0],jb=jobById[top.job_id];state=top.state||"done";task=jb?jb.title:(top.step||null);jid=top.job_id||null}
    if(o.id==="manager"&&activeJob&&!/running|waiting|blocked|failed/.test(state)){state=activeJob.state;task=activeJob.title;jid=activeJob.id}
    if(o.id==="reviewer"&&realRev[0]&&!/running|waiting|blocked|failed/.test(state)){state=realRev[0].verdict==="STOP"?"blocked":"done";task="آخر توقيع: "+(realRev[0].verdict==="STOP"?"رفض":"موافقة")}
    return {id:o.id,name:o.name,role:o.role||"",level:o.level,state,busy:/running|working|waiting/.test(state),perm:/blocked|failed/.test(state),task,jid,model:"llama-3.3-70b"};
  };
  const byName={}; org.forEach(o=>{byName[o.name]=o});
  const sq=realJobs.filter(j=>j.lane==="studio"&&j.state==="queued")[0]||null;
  const sw=realJobs.filter(j=>j.lane==="studio"&&j.state==="working")[0]||null;
  const studioState=sw?"working":(sq?"queued":"idle");
  const studioTask=sw?sw.title:(sq?"مستني شغل":null);
  const admin=org.filter(o=>o.level==="manager"||o.level==="intake").map(mk);
  const leads=org.filter(o=>o.level==="lead").map(mk);
  const revw=org.filter(o=>o.level==="reviewer").map(mk);
  const teamAgents=(t)=>{const out=[];t.desks.forEach(n=>{const o=byName[n];if(o)out.push(mk(o))});return out};
  const zones=[
    {k:"admin",t:"المدير والاستقبال",c:"#B39B7E",x:24,y:46,w:568,h:220,cols:2,agents:admin},
    {k:"leads",t:"قادة الفرق",c:"#7E8F6B",x:24,y:282,w:568,h:220,cols:2,agents:leads},
    {k:"rev",t:"المراجعة المستقلة",c:"#557EA9",x:24,y:518,w:568,h:220,cols:1,agents:revw},
    {k:"tw",t:"تيم الكتابة والبحث",c:"#B08A5C",x:24,y:754,w:568,h:220,cols:1,agents:teamAgents(TEAMS[4])},
    {k:"td",t:"تيم التصميم والرندر",c:"#A4614B",x:608,y:46,w:568,h:300,cols:2,agents:teamAgents(TEAMS[0])},
    {k:"ta",t:"تيم الأتمتة",c:"#509E91",x:608,y:362,w:568,h:220,cols:2,agents:teamAgents(TEAMS[1])},
    {k:"te",t:"تيم المونتاج",c:"#8A6FA8",x:608,y:598,w:568,h:170,cols:1,agents:teamAgents(TEAMS[2])},
    {k:"tv",t:"تيم الصوت",c:"#6F8AA4",x:608,y:784,w:568,h:190,cols:1,agents:teamAgents(TEAMS[3])}
  ];
  zones.forEach(z=>{z.studio={state:studioState,task:studioTask,jid:(sw||sq||{}).id||null}});
  const waiting=[];
  realJobs.filter(j=>j.state==="queued").forEach(j=>waiting.push({kind:"studio",id:j.id,title:j.title,note:"اتسجّلت لفريق العمل ومستنية الفريق يستلمها"}));
  realJobs.filter(j=>j.state==="blocked").forEach(j=>{const r=realRev.find(x=>x.job_id===j.id);waiting.push({kind:"blocked",id:j.id,title:j.title,note:r?(/^المهمة اتقطعت/.test(String(r.notes||""))?"المكتب وقفها: ":"المراجع وقفها: ")+r.notes:"المراجع وقفها"})});
  const data={zones,waiting,counter:waiting.length};
  const dockTabs=["المحادثة","الملف","المهمة","المهام"];
  return shellHead("المكتب","/plan")+FLOOR_CSS+`
<div class="floorwrap">
  <a class="counter" href="/waiting">${arNum(waiting.length)} مستنيينك</a>
  <svg id="plan" viewBox="0 0 1200 1000" role="img" aria-label="مخطط المكتب من فوق"></svg>
</div>
<main class="wraplist">
  ${INTAKE_HTML}
</main>
<aside id="dock" aria-hidden="true">
  <div class="dhead"><div><div class="dname" id="dname"></div><div class="dmeta" id="dmeta"></div></div><button id="dclose" aria-label="اقفل">×</button></div>
  <div class="dtabs">${dockTabs.map((t,i)=>`<button data-tab="${i}"${i===0?' class="on"':''}>${t}</button>`).join("")}</div>
  <div class="dmsgs" id="dmsgs"></div>
  <div class="dinput"><input id="dmsg" placeholder="اكتب لهذا المكتب..."><button id="dsend">ابعت</button></div>
</aside>
<script>window.OFFICE=${JSON.stringify(data).replace(/</g,"\\u003c")};</script>
<script>${FLOOR_JS}</script>
</body></html>`;
};

const FLOOR_JS=`
(function(){
  const A=window.OFFICE||{agents:[],waiting:[],counter:0};
  const Z=A.zones||[];
  const NS="http://www.w3.org/2000/svg";
  const svg=document.getElementById("plan");
  const el=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return e};
  const dotCls=(a)=>a.perm?"d-perm":(a.busy?"d-busy":"d-idle");
  Z.forEach(z=>{
    const g=el("g",{});
    g.appendChild(el("rect",{x:z.x,y:z.y,width:z.w,height:z.h,rx:12,fill:z.c,"fill-opacity":"0.16",stroke:z.c,"stroke-opacity":"0.45"}));
    const lb=el("text",{x:z.x+z.w-14,y:z.y+20,"text-anchor":"start",class:"zonelabel"});lb.textContent=z.t;g.appendChild(lb);
    const list=z.agents||[];
    const rows=Math.max(1,Math.ceil(list.length/z.cols));
    const cw=(z.w-40)/z.cols, ch=(z.h-52)/rows;
    list.forEach((a,i)=>{
      const cx=z.x+z.w-20-cw*((i%z.cols)+0.5), cy=z.y+44+ch*(Math.floor(i/z.cols)+0.5);
      const d=el("g",{});
      d.appendChild(el("rect",{x:cx-58,y:cy+20,width:116,height:7,rx:4,fill:"#000000","fill-opacity":".22"}));
      d.appendChild(el("rect",{x:cx-56,y:cy-2,width:112,height:24,rx:3,fill:a.studio?"#DA9952":"#E8E4E2",stroke:a.studio?"#F0B879":"#B9B3AE"}));
      d.appendChild(el("rect",{x:cx-15,y:cy+6,width:30,height:6,rx:1.5,fill:a.studio?"#B57C3E":"#CFCAC5"}));
      d.appendChild(el("rect",{x:cx-4,y:cy-10,width:8,height:8,rx:1,fill:"#9A948B"}));
      d.appendChild(el("rect",{x:cx-22,y:cy-30,width:44,height:22,rx:2,fill:"#23231F"}));
      d.appendChild(el("rect",{x:cx-18,y:cy-27,width:36,height:16,rx:1,fill:"#5C7E8E"}));
      d.appendChild(el("rect",{x:cx-15,y:cy-24,width:18,height:2,rx:1,fill:"#8FB0BE","fill-opacity":".8"}));
      d.appendChild(el("circle",{cx:cx+43,cy:cy+1,r:3.5,fill:"#8A6B52"}));
      d.appendChild(el("rect",{x:cx+41.5,y:cy-22,width:3,height:23,rx:1.5,fill:"#8A6B52"}));
      d.appendChild(el("rect",{x:cx+41,y:cy-24,width:12,height:3,rx:1.5,fill:"#D2743A"}));
      d.appendChild(el("circle",{cx:cx+53,cy:cy-21,r:3.5,fill:"#D2743A"}));
      d.appendChild(el("rect",{x:cx+44,y:cy-12,width:9,height:7,rx:1,fill:"#7A5B43"}));
      d.appendChild(el("circle",{cx:cx+46,cy:cy-16,r:4,fill:"#4E7A52"}));
      d.appendChild(el("circle",{cx:cx+51,cy:cy-15,r:3.2,fill:"#5C8A60"}));
      d.appendChild(el("rect",{x:cx-14,y:cy+27,width:28,height:11,rx:3,fill:"#2A2A26",stroke:"#3A3A34"}));
      d.appendChild(el("rect",{x:cx-16,y:cy+37,width:32,height:5,rx:2.5,fill:"#1B1A16"}));
      d.appendChild(el("rect",{x:cx-15,y:cy+42,width:4,height:4,rx:1,fill:"#1B1A16"}));
      d.appendChild(el("rect",{x:cx+11,y:cy+42,width:4,height:4,rx:1,fill:"#1B1A16"}));
      g.appendChild(d);
      const fo=el("foreignObject",{x:cx-100,y:cy-78,width:200,height:46});
      const div=document.createElement("div");
      div.setAttribute("xmlns","http://www.w3.org/1999/xhtml");
      div.style.textAlign="center";
      div.innerHTML='<span class="tag" data-desk="'+a.id+'"><span class="dot '+dotCls(a)+'"></span><b>'+a.name+'</b> <i>'+a.role+'</i></span>'+
        (a.busy&&a.task?'<div><span class="sub">بيشتغل على: '+String(a.task).slice(0,34)+'</span></div>':'');
      fo.appendChild(div);g.appendChild(fo);
    });
    if(z.studio&&z.k.charAt(0)==="t"){
      const fo2=el("foreignObject",{x:z.x+12,y:z.y+8,width:250,height:24});
      const dv=document.createElement("div");dv.setAttribute("xmlns","http://www.w3.org/1999/xhtml");
      const st=z.studio.state, cls=st==="working"?"d-busy":(st==="queued"?"d-busy":"d-idle");
      dv.innerHTML='<span class="sub" style="background:#3A2C1C;border:1px solid #DA9952"><span class="dot '+cls+'"></span> الاستوديو · عضو في التيم'+(st==="working"?' — بيشتغل على: '+String(z.studio.task||"").slice(0,22):(st==="queued"?" — مستني شغل":""))+'</span>';
      fo2.appendChild(dv);g.appendChild(fo2);
    }
    svg.appendChild(g);
  });
  const dock=document.getElementById("dock"),dname=document.getElementById("dname"),dmeta=document.getElementById("dmeta"),
        dmsgs=document.getElementById("dmsgs"),dmsg=document.getElementById("dmsg"),dsend=document.getElementById("dsend");
  let cur=null,tab=0;
  const stTxt=(a)=>a.perm?"محتاج موافقة":(a.busy?"مشغول":"فاضي");
  const jobsOf=(a)=>a.jid?[a.jid]:[];
  function paint(){
    if(!cur)return;
    dname.textContent=cur.name;
    dmeta.textContent=(cur.role||"—")+" · "+stTxt(cur)+" · "+cur.model;
    if(tab===0){
      if(!dmsgs.dataset.loaded){dmsgs.innerHTML='<div class="dnote">مفيش رسايل لسه. اكتب تحتها وهو ينفّذ.</div>'}
    } else if(tab===1){
      dmsgs.innerHTML='<div class="dnote">الدور: '+(cur.role||"—")+'<br>الحالة: '+stTxt(cur)+'<br>الموديل: '+cur.model+'<br>المستوى: '+cur.level+'</div>';
    } else if(tab===2){
      dmsgs.innerHTML=cur.task?'<div class="blk">'+cur.task+'</div>':'<div class="dnote">مفيش مهمة شغالة على المكتب ده دلوقتي.</div>';
    } else {
      dmsgs.innerHTML=cur.jid?'<div class="dnote">آخر مهمة: '+cur.jid+'</div>':'<div class="dnote">مفيش مهام مسجّلة على المكتب ده.</div>';
    }
  }
  function open(a){
    cur=a;tab=0;dmsgs.dataset.loaded="";dmsgs.innerHTML='<div class="dnote">مفيش رسايل لسه. اكتب تحتها وهو ينفّذ.</div>';
    document.querySelectorAll(".dtabs button").forEach((b,i)=>b.className=i===0?"on":"");
    paint();dock.classList.add("open");dock.setAttribute("aria-hidden","false");
    if(a.jid)load(a.jid);
  }
  function close(){dock.classList.remove("open");dock.setAttribute("aria-hidden","true")}
  async function load(id){
    try{
      const r=await fetch("/api/job/view?id="+encodeURIComponent(id));const j=await r.json();
      if(j&&j.ok&&j.text){dmsgs.dataset.loaded="1";dmsgs.innerHTML='<div class="blk">'+esc(j.text).slice(0,1800)+'</div>'+(j.file?'<div class="dnote"><a style="color:#DA9952" href="'+j.file+'">افتح الملف</a></div>':'');}
    }catch(e){}
  }
  function esc(t){return String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")}
  svg.addEventListener("click",(ev)=>{
    const t=ev.target.closest?ev.target.closest(".tag"):null;
    if(!t)return;const id=t.getAttribute("data-desk");let a=null;Z.forEach(z=>(z.agents||[]).forEach(x=>{if(x.id===id)a=x}));if(a)open(a);
  });
  document.getElementById("dclose").addEventListener("click",close);
  document.querySelectorAll(".dtabs button").forEach(b=>b.addEventListener("click",()=>{
    tab=Number(b.getAttribute("data-tab"));document.querySelectorAll(".dtabs button").forEach((x,i)=>x.className=i===tab?"on":"");paint();
  }));
  dsend.addEventListener("click",async()=>{
    const txt=dmsg.value.trim();if(!cur||txt.length<6)return;
    const code=(function(){try{return localStorage.getItem("office_key")||""}catch(e){return ""}})();
    if(!code){dmsgs.innerHTML+='<div class="dnote">افتح رابط المكتب المسجّل الأول.</div>';return}
    dmsg.value="";dsend.disabled=true;
    const me=document.createElement("div");me.className="blk me";me.textContent=txt;dmsgs.appendChild(me);
    const wait=document.createElement("div");wait.className="dnote";wait.textContent="بيشتغل…";dmsgs.appendChild(wait);
    try{
      const r=await fetch("/api/intake",{method:"POST",headers:{"content-type":"application/json","x-intake-key":code},body:JSON.stringify({brief:txt,lane:"local"})});
      const j=await r.json();
      if(j&&j.ok){try{localStorage.setItem("office_hint_done","1");const hh=document.getElementById("hint");if(hh)hh.style.display="none"}catch(e){}}
      if(j&&j.ok&&(j.state==="asking"||j.state==="planned")){say('<div class="good">'+(j.state==="asking"?'المدير عنده أسئلة قبل ما يبدأ — تحت.':'الخطة جاهزة لموافقتك — تحت.')+'</div>');briefEl.value="";chosen=null;if(fileEl)fileEl.value="";if(fchip)fchip.textContent="مفيش ملف مرفق · لحد ٢ ميجا";if(window.renderPlan)window.renderPlan();go.disabled=false;return}
      if(!j.ok){wait.textContent="ما نفّذتش: "+(j.error==="forbidden"?"الكود غلط":j.error);dsend.disabled=false;return}
      wait.textContent=(j.state==="done"?"خلص. ":"اتسجّلت بس متوقفة. ")+(j.notes||"");
      if(j.file){const f=await fetch("/api/job/view?id="+encodeURIComponent(j.job_id));const v=await f.json();
        if(v&&v.ok&&v.text){const b=document.createElement("div");b.className="blk";b.textContent=v.text;dmsgs.appendChild(b)}
        const l=document.createElement("div");l.className="dnote";l.innerHTML='<a style="color:#DA9952" href="'+j.file+'">افتح الملف</a> · <a style="color:#DA9952" href="'+j.file+'?download=1">نزّله</a>';
        dmsgs.appendChild(l);
      }
      dmsgs.scrollTop=dmsgs.scrollHeight;
    }catch(e){wait.textContent="ما وصلتش للسيرفر."}
    dsend.disabled=false;
  });
})();
`;

const restyle=(html,current,title,leadOverride)=>{
  try{
  const t=title||(html.match(/<h1>([\s\S]*?)<\/h1>/)||[,""])[1];
  let lead=leadOverride!==undefined?leadOverride:(html.match(/<div class="lead">([\s\S]*?)<\/div>/)||[,""])[1];
  lead=lead.split(" · ")[0];
  let body=html.replace(/<style[\s\S]*?<\/style>/i,"").replace(/<header[\s\S]*?<\/header>/i,"");
  body=body.replace(/^[\s\S]*?<\/title>/i,"").replace(/<\/html>[\s\S]*$/i,"").replace(/<\/body>[\s\S]*$/i,"");
  if(/^\s*<h1>/i.test(body)){body=body.replace(/^\s*<h1>[\s\S]*?<\/h1>/i,"");body=body.replace(/^\s*<div class="lead">[\s\S]*?<\/div>/i,"");}
  return shellHead(t,current)+"<main class=\"wrap\"><div class=\"hero\"><h1>"+t+"</h1>"+(lead?"<p>"+lead+"</p>":"")+"</div>"+body+"</main></body></html>";
  }catch(e){ return html }
};
const SPEC_INTERNAL="<!doctype html><html lang=\"ar\" dir=\"rtl\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"robots\" content=\"noindex,nofollow\">\n<title>المواصفات الجامعة | استوديو</title>\n<style>\n:root{--bg:#0f1512;--card:#161f1a;--line:#26332b;--ink:#e8efe9;--dim:#93a89a;--acc:#5fd08a;--warn:#e3b341;--bad:#e06c6c}\n*{box-sizing:border-box}\nbody{margin:0;background:var(--bg);color:var(--ink);font:15.5px/1.8 system-ui,-apple-system,\"Segoe UI\",sans-serif}\nheader{padding:22px 18px 12px;border-bottom:1px solid var(--line)}\nh1{margin:0 0 6px;font-size:20px}\nh2{font-size:17px;margin:26px 0 10px;padding-top:14px;border-top:1px solid var(--line)}\nh3{font-size:14.5px;margin:16px 0 6px;color:var(--acc)}\n.wrap{padding:16px 18px 60px;max-width:820px}\n.lead{color:var(--dim);font-size:13.5px}\n.item{background:var(--card);border:1px solid var(--line);border-radius:12px;padding:12px 14px;margin:10px 0}\n.item .q{color:var(--ink);font-weight:600}\n.item .n{color:var(--dim);font-size:13px;margin-top:4px}\n.tag{display:inline-block;font-size:11.5px;padding:1px 8px;border-radius:20px;border:1px solid var(--line);color:var(--dim);margin-inline-start:6px}\n.ok{color:var(--acc);border-color:#2f6b48}.wip{color:var(--warn);border-color:#5c4a1f}.no{color:var(--dim)}\nul{margin:6px 0;padding-inline-start:20px}li{margin:4px 0}\ncode{background:#0b110e;border:1px solid var(--line);border-radius:5px;padding:1px 5px;font-size:12.5px;direction:ltr;display:inline-block}\na{color:var(--acc)}\ntable{width:100%;border-collapse:collapse;font-size:13px;margin-top:8px}\nth,td{text-align:right;padding:6px;border-bottom:1px solid var(--line);color:var(--dim);vertical-align:top}\nth{color:var(--ink);font-weight:600}\n.note{background:#121a15;border:1px solid var(--line);border-radius:10px;padding:10px 12px;color:var(--dim);font-size:13px}\n</style>\n<header><h1>المواصفات الجامعة</h1>\n<div class=\"lead\">كل اللي اتطلب، وكل نقد أخدناه، وكل مرحلة ووضعها، والدليل. محدّث ١٢ ديسمبر ٢٠٢٦ · <a href=\"/\">لوحة العمل</a></div></header>\n<div class=\"wrap\">\n\n<h2>١. المتطلبات بترتيبها</h2>\n<div class=\"note\">ملاحظة أمانة: الكلام المباشر المحفوظ من صاحب المكتب هو أمر النشر والتجربة والمسح. باقي البنود وصلتني كقرارات موثّقة من الوسيط، فهي مسجّلة هنا كقرارات لا كاقتباسات.</div>\n\n<div class=\"item\"><div class=\"q\">«انشره جربه و امسحه تاني» <span class=\"tag ok\">تم</span></div>\n<div class=\"n\">واتساب، ١٢ ديسمبر ١٨:٢٩. نشر صفحة تجريبية على رابط حقيقي، تجربتها، مسحها، وتأكيد المسح.</div></div>\n\n<div class=\"item\"><div class=\"q\">مكتب متعدد الأدوار بمكاتب متخصصة <span class=\"tag wip\">جزئي</span></div>\n<div class=\"n\">مدير يوزّع، مكتب استقبال يترجم العربي لمهام منظّمة، مكاتب ويب وأتمتة وتصميم وصور، مراجع مستقل.</div></div>\n\n<div class=\"item\"><div class=\"q\">إخفاقات المزوّدين بتتحوّل لتبديل فوري <span class=\"tag wip\">جزئي</span></div>\n<div class=\"n\">سلسلة نماذج مرتّبة لكل دور، تبديل تلقائي عند نفاد الحصة أو الخطأ، والحالة تُنقل مع التبديل، والتبديل ظاهر على اللوحة.</div></div>\n\n<div class=\"item\"><div class=\"q\">الشغل يكمل والباب مقفول والتليفون مقفول <span class=\"tag ok\">تم في الطبقة الأساسية</span></div>\n<div class=\"n\">كل خطوة صف بحالته ومحاولاته وإيجاره؛ التكّة المجدولة هي اللي بتحرّك الشغل، مش المتصفح.</div></div>\n\n<div class=\"item\"><div class=\"q\">ثلاث رسائل بريد فقط: خلص ومحتاج موافقتك، اتوقف بمشكلة، اكتمل تمامًا <span class=\"tag wip\">المسار مُثبت، البوابة ناقصة</span></div>\n<div class=\"n\">إيميل اختبار حقيقي وصل. المفتاح اتشال من قاعدة البيانات والمسارات المفتوحة اتقفلت في الكود؛ محتاج مفتاح جديد بإذن.</div></div>\n\n<div class=\"item\"><div class=\"q\">موافقة صاحب المكتب قبل أي نشر <span class=\"tag ok\">مبني ومُختبر</span></div>\n<div class=\"n\">النشر يحتاج صف موافقة مربوط ببصمة المحتوى والوجهة والإجراء. أي تغيير في المحتوى يحتاج موافقة جديدة.</div></div>\n\n<div class=\"item\"><div class=\"q\">اللوحة تقول الحقيقة: خمس حالات، بروفينانس، عدّاد حصص، سجل موافقات <span class=\"tag ok\">تم</span></div>\n<div class=\"n\">و«غير معروف» بتظهر لما المكتب ما يصرّحش بعدد الخطوات، بدل رقم مخترع.</div></div>\n\n<div class=\"item\"><div class=\"q\">ذاكرة تفضيلات وقرارات عبر المهام، تقييم مرقّم، أرشيف <span class=\"tag ok\">تم</span></div>\n<div class=\"n\">الذاكرة بنطاقين: عام لكل الشغل، ونطاق مهمة بيغلب العام لما يتعارضوا. التقييم من ١ لـ ٥ لكل معيار، ومتوسطه ظاهر على اللوحة. الأرشيف بيسجّل كل ملف ورابطه، والحذف بيسيب سطر بمين حذف وليه وإمتى.</div></div>\n\n<div class=\"item\"><div class=\"q\">مونتاج فيديو حقيقي، وصور، وتخزين R2 مع درايف كاحتياطي <span class=\"tag wip\">الإثبات تم</span></div>\n<div class=\"n\">الإثبات اتعمل فعلًا: مقطع ٩٫٣ ثانية اتبنى من صورتين مولّدتين ونص عربي بتجميع ffmpeg، ورابطه في القسم ٦. الأتمتة المستضافة والتخزين على طبقتين لسه في المرحلة ٦.</div></div>\n\n<div class=\"item\"><div class=\"q\">واجهة بريميوم تشبه كونسولات الوكلاء المشهورة <span class=\"tag no\">لم يبدأ</span></div>\n<div class=\"n\">النسخة الحالية صادقة وبسيطة، مش النسخة الجميلة. الفرق مقصود ومعلن.</div></div>\n\n<div class=\"item\"><div class=\"q\">مكاتب متوازية لمهمتين في نفس الوقت <span class=\"tag wip\">الأساس جاهز</span></div>\n<div class=\"n\">كل مهمة صفوفها ومكاتبها وأحداثها وموافقاتها المستقلة؛ اللوحة بتعرضهم جنب بعض.</div></div>\n\n<div class=\"item\"><div class=\"q\">تطوير ذاتي: مطوّر الموقع والتقرير اليومي <span class=\"tag no\">لم يبدأ</span></div>\n<div class=\"n\">مطوّر الموقع بيفحص المنشور ويقترح تحسين، والتقرير اليومي بيطلع تحسينين أو تلاتة بأدلتهم.</div></div>\n\n<div class=\"item\"><div class=\"q\">عشر حالات اختبار صعبة قبل التسليم <span class=\"tag no\">لم يبدأ</span></div>\n<div class=\"n\">القائمة محفوظة من نسخة سابقة، وهتُعاد على النسخة المستضافة ببوابة الموافقة شغالة.</div></div>\n\n<h2>٢. جولات النقد</h2>\n<h3>Pollinations (نموذج مجاني بلا مفتاح، عرّف نفسه باسم «openai»)</h3>\n<ul>\n<li>قال: الحصص المجانية بتوقف الشغل من غير نافذة استرجاع. <b>أخدناه:</b> حالة «مستني حصة» مع وقت استئناف وعدّاد لكل مزوّد.</li>\n<li>قال: التبديل ممكن ينقل حالة غلط. <b>أخدناه:</b> كل مكتب يعلن شكل مخرجه، والفحص قبل قبول مخرج مبدَّل.</li>\n<li>قال: الموافقة ممكن تبقى قديمة أو على أثر غلط. <b>أخدناه:</b> الموافقة بتربط البصمة والوجهة والإجراء.</li>\n<li>قال: اقطع سقف دورتي المراجعة. <b>رفضناه:</b> سقف مفتوح على ميزانية مجانية معناه شغل ما بيخلصش. بدلًا منه: الخروج صريح «تسليم بملاحظات مفتوحة»، ومفيش نشر بدون موافقته.</li>\n</ul>\n<h3>Gemini 3.5 Flash Lite</h3>\n<ul>\n<li>قال: نفس مشكلة الحصص. <b>اتأكد كإجماع نموذجين وأخدناه.</b></li>\n<li>قال: النزول لموديل سياقه أصغر وسط المهمة بيقص المخطط. <b>أخدناه:</b> فحص ميزانية السياق قبل اختيار التبديل.</li>\n<li>قال: محتاج عدّاد حصص وديّف قبل الموافقة وكشف حلقات مفرغة. <b>أخدناه:</b> العدّاد ظاهر على اللوحة، والديّف وكشف الحلقات في قائمة اللوحة.</li>\n<li>قال: البصمة على الموافقة «مسرح بارانويا» ويكفي Boolean. <b>رفضناه:</b> البصمة هي اللي بتمنع محتوى متغيّر يركب موافقة قديمة، وده بالظبط الخطأ الغالي هنا.</li>\n</ul>\n\n<h2>٣. قراءة كود GitHub</h2>\n<table>\n<tr><th>اتاخد</th><th>اترفض</th></tr>\n<tr><td>حقل مخرج متوقّع إلزامي على كل مهمة</td><td>مخازن نقاط تفتيش جاهزة</td></tr>\n<tr><td>التوزيع نداء بالاسم من المدير، مش سلسلة ثابتة</td><td>محرّكات أحداث عامة</td></tr>\n<tr><td>المراجعة بتطلع قرار CONTINUE أو STOP</td><td>كائنات سياسة إعادة محاولة لكل عقدة</td></tr>\n<tr><td>كل سقف في الكود، مش في البرومبت</td><td>سكوررز وموديل مدير منفصل</td></tr>\n<tr><td>إعادة المحاولة لكل خطوة مع سجل يرجع لنفس النقطة</td><td>استمرارية خيوط وتخزين تشغيل ثقيل</td></tr>\n</table>\n<div class=\"note\">السبب: صاحب واحد، مدير، شوية مكاتب، ومراجع. المطلوب قاموس حالة وعدّاد خطوات وإعادة محاولة واحدة لكل مكتب، مش بنية فرق متعددة.</div>\n\n<h2>٤. المراحل ووضعها</h2>\n<table>\n<tr><th>المرحلة</th><th>الوضع</th><th>الدليل</th></tr>\n<tr><td>١ مسار النشر الذاتي وقفل المسارات المفتوحة</td><td><span class=\"tag ok\">تم</span></td><td>نشر عبر الـAPI بدون محرّر: <code>15cd2f89…</code> · المساران بيرجعوا 403</td></tr>\n<tr><td>٢ حقيقة اللوحة: خمس حالات، بروفينانس، حصص، سجل موافقات</td><td><span class=\"tag ok\">تم</span></td><td><code>1b7291f2…</code> · <a href=\"/\">اللوحة</a> بلقطتين سطح مكتب وموبايل</td></tr>\n<tr><td>٣ الصمود: استئناف لكل خطوة، سقف إعادة محاولة، سقف مراجعة</td><td><span class=\"tag ok\">تم</span></td><td><code>6ee96f1a…</code> · استئناف ١ ثم ٢ ثم فشل عند ٣ · مراجعة STOP عند السقف</td></tr>\n<tr><td>راوتر المزوّدين بالتبديل</td><td><span class=\"tag wip\">ناقص</span></td><td>يحتاج مكاتب بتنادي الموديلات فعلًا</td></tr>\n<tr><td>إذن لكل مكتب</td><td><span class=\"tag wip\">عمود موجود</span></td><td>مفيش إجراء خطير لسه فمفيش سؤال</td></tr>\n<tr><td>٤ الهيكل: مدير، قائد فريق، مكاتب متخصصة، استقبال منفصل</td><td><span class=\"tag ok\">تم</span></td><td><code>5ba032f6…</code> · ١٣ دور في الهيكل، والاستقبال مفصول عن المدير على اللوحة</td></tr>\n<tr><td>توليد صور من داخل الاستوديو</td><td><span class=\"tag ok\">تم</span></td><td>ربط Workers AI على الـWorker نفسه، بلا مفاتيح ولا موافقات · الصورة بتتحفظ في مخزن الملفات وبتتسجّل في الأرشيف · عدّاد حصة يومي (٣ من ٥٥) · مثال: <a href=\"/media/img-desk3\">صورة مولّدة</a></td></tr>\n<tr><td>إثبات مونتاج حقيقي من صور</td><td><span class=\"tag ok\">تم</span></td><td>مقطع ٩٫٣ ثانية ١٢٨٠×٧٢٠، صورتان مولّدتان على Workers AI، نص عربي مرسوم، تجميع ffmpeg · <a href=\"/media/clip1\">شاهده</a></td></tr>\n<tr><td>٥ الذاكرة والتقييم والأرشيف</td><td><span class=\"tag ok\">تم</span></td><td>ذاكرة بنطاقين (عام/مهمة) · تقييم ١–٥ بمتوسطات · أرشيف بحذف مُسجَّل · <a href=\"/archive\">صفحة الأرشيف</a> · مُختبر على المنصة: مهمة جديدة استرجعت الذاكرة، تقييم ٩ اترفض، والحذف من غير سبب اترفض</td></tr>\n<tr><td>مكتب التسعير: عرض سعر وتقدير تسليم من وصف شغل العميل</td><td><span class=\"tag ok\">مبني ومُختبر</span></td><td>بيحوّل وصف شغل لعرض بعربي وإنجليزي، بيفهم الخدمة من الكلام، بيحسب الساعات والتسليم والمضاعفات · <a href=\"/quotes\">كل العروض</a> · <b>ناقص:</b> أسعاره الحقيقية (الحالية مبدئية ومعلَّمة كده)</td></tr>\n<tr><td>مكتب المتابعة: الوعود المفتوحة لحد ما تخلص</td><td><span class=\"tag ok\">مبني ومُختبر</span></td><td>كل وعد بمينه وموعده وعدد تذكيراتاته · «متأخر ٣ أيام» و«باقي يومين» من الحساب مش من التخمين · التذكير كل يومين وبيوقف لما يتقفل · <a href=\"/promises\">صفحة الوعود</a></td></tr>\n<tr><td>مخرجات إنجليزية لكل تسليم، جنب العربي</td><td><span class=\"tag ok\">مبني ومُختبر</span></td><td>كل مخرج بيتسجّل بنسختين في نفس الصف · الإنجليزية إما مكتوبة أو مترجمة جوّه الاستوديو بسلسلة موديلات (اللي رد: <code>llama-3.3-70b-instruct-fp8-fast</code>) · <a href=\"/deliverables\">صفحة المخرجات</a></td></tr>\n<tr><td>مكتب الميديا: توليد فيديو، صوت، موسيقى، تحريك شفايف</td><td><span class=\"tag wip\">التالي</span></td><td>البداية بـ Edge TTS (مجاني وبلا مفتاح) · المزوّدون والسقوف في القسم ٧ · أول ما يشتغل حاجة، بتتوثّق بمقطع حقيقي</td></tr>\n<tr><td>فيلم بينوكيو: سبع مشاهد، تعليق عربي، موسيقى، إند كارد</td><td><span class=\"tag wip\">التالي</span></td><td>الاختبار الحقيقي للاستوديو · المشاهد السبع اتولّدت كصور بالفعل (img-pin1…pin7) · الناقص: تحويلها لفيديو على ZeroGPU وتجميعها</td></tr>\n<tr><td>Remotion وBlender وتصدير التايم لاين (XML/FCPXML)</td><td><span class=\"tag no\">بعد الفيلم</span></td><td>حركة بكود + مشاهد 3D برندر بدون واجهة + تصدير يفتح في Resolve أو Premiere · التفاصيل في القسم ٨</td></tr>\n<tr><td>مكتب السوشيال: تحليل صفحة، تدقيق مرقّم، حملة، نشر بموافقته</td><td><span class=\"tag no\">بعد الفيلم والمونتاج</span></td><td>مكتب جوّه الهيكل · الحدود بين الممكن والمحتاج حسابه في القسم ٩</td></tr>\n<tr><td>٦ القدرة: مونتاج وصور وتخزين</td><td><span class=\"tag wip\">جزئي</span></td><td>الصور بتتولّد من داخل الاستوديو بلا أي مفتاح (ربط Workers AI)، والمونتاج بـ ffmpeg مُثبت · الناقص: أتمتة المونتاج من الاستوديو نفسه، وR2 ودرايف</td></tr>\n<tr><td>٧ الواجهة البريميوم</td><td><span class=\"tag no\">لم يبدأ</span></td><td>—</td></tr>\n<tr><td>٨ الإشعارات خلف بوابة</td><td><span class=\"tag wip\">المسار مُثبت</span></td><td>إيميل حقيقي وصل: <code>01a26b41…</code></td></tr>\n<tr><td>٩ مهام متوازية</td><td><span class=\"tag wip\">الأساس جاهز</span></td><td>صفوف مستقلة لكل مهمة</td></tr>\n<tr><td>١٠ التطوير الذاتي</td><td><span class=\"tag no\">لم يبدأ</span></td><td>—</td></tr>\n<tr><td>١١ عشر حالات اختبار</td><td><span class=\"tag no\">لم يبدأ</span></td><td>—</td></tr>\n</table>\n\n<h2>٥. كل عقبة وحلّها</h2>\n<div class=\"note\">دي مش قايمة حدود. كل بند من دول كان بيتقال عليه «ده مش ممكن»، وده اللي عملناه فيه.</div>\n<ul>\n<li><b>«الحصص المجانية بتوقف الشغل».</b> بقت مقيسة ومُدارة: عدّاد لكل مزوّد على اللوحة، وحالة «مستني حصة» مع وقت استئناف، وسلسلة نماذج مرتّبة بتبدّل تلقائيًا لما الحصة تخلص. الشغل ما بيضيعش، بيستنى ويستأنف من نفس الخطوة.</li>\n<li><b>«محتاج سيرفر دايم يخلّي الشغل يكمّل».</b> مفيش سيرفر نسيبه شغال، ومش محتاجينه: Cloudflare بتشغّل الاستوديو عند الطلب وعند الموعد، وكل خطوة محفوظة بحالتها في قاعدة البيانات، فأي مشغّل تاني بيكمّل من نفس النقطة.</li>\n<li><b>«الملفات ممكن تضيع».</b> التخزين على طبقتين: R2 للأرشيف، ودرايف نسخة تانية، ومفيش حاجة بتتمسح إلا من مكتب الصيانة وبسجل. ده وعد نقدر نحافظ عليه، والدليل إن مخرجات النهاردة موجودة على أكتر من مكان.</li>\n<li><b>«مفيش مونتاج حقيقي من غير فلوس».</b> المونتاج مش محتاج موديل فيديو: نص، ستوري بورد، صور، وتجميع بـ ffmpeg. أُثبت بمقطع حقيقي اتبنى النهاردة من صورتين مولّدتين ونص عربي، والرابط في القسم ٦.</li>\n<li><b>«الموافقة ممكن تبقى قديمة أو على أثر غلط».</b> الموافقة مربوطة ببصمة المحتوى والوجهة والإجراء، وأي تغيير بيبطّلها ويطلب موافقة جديدة. الاختبارات أثبتت الرفض.</li>\n<li><b>«اللوحة مش هتبان حقيقية».</b> كل رقم على اللوحة جاي من حدث مسجّل، والحالة اللي المكتب ما صرّحش بيها بتظهر «غير معروف» مش رقم مخترع. الواجهة الجميلة مرحلة ٧، والفرق بينها وبين الحالية معلن مش مخفي.</li>\n<li><b>«التبديل بين الموديلات ممكن ينقل حالة غلط».</b> كل مكتب بيعلن شكل مخرجه، والفحص بيحصل قبل قبول أي مخرج جاي من موديل مبدَّل.</li>\n<li><b>«المراجعة ممكن تلفّ في حلقة مفرغة».</b> سقف دورات في الكود، والخروج عند السقف صريح: «تسليم بملاحظات مفتوحة»، ومفيش نشر من غير موافقته.</li>\n</ul>\n<h3>الحدّان الحقيقيان الوحيدان</h3>\n<ul>\n<li><b>الصور المجانية ليها سقف يومي.</b> صورة ١٠٢٤ بتاكل ١٧٢٫٨ نيرون على Workers AI، يعني حوالي ٥٥ صورة في اليوم. الحل: عدّاد ظاهر، وتوزيع على أكتر من مزوّد، وسؤاله قبل ما نقرب من السقف.</li>\n<li><b>توليد الفيديو بالذكاء الاصطناعي بفلوس.</b> مش في الخطة ومش هنوعد بيه. اللي بنعمله بدلًا منه: مونتاج حقيقي من صور مجمّعة بـ ffmpeg، وده اللي أثبتناه بمقطع فعلي.</li>\n</ul>\n\n<h2>٦. إضافات دخلت قائمة البناء (بعد المرحلة ٥)</h2>\n<div class=\"note\">طلبها ووافق عليها، فهي شغل مخطط بيتنفّذ، مش أفكار مؤجّلة. بتيجي بعد المرحلة ٥ وبالعربي والإنجليزي في نفس الوقت.</div>\n<div class=\"item\"><div class=\"q\">مكتب التسعير <span class=\"tag ok\">مبني ومُختبر</span></div>\n<div class=\"n\">ياخد وصف شغل العميل ويرجّع سعر وتقدير وقت تسليم بعربي وإنجليزي، والحساب ظاهر سطر بسطر. ده الهدف الحقيقي من المكتب كله: دخل الشغل الحر. الأسعار الافتراضية مبدئية ومعلَّمة على اللوحة كده، ولحد ما يبعت أسعاره الحقيقية كل عرض بيقول إنه على أسعار مبدئية.</div></div>\n<div class=\"item\"><div class=\"q\">مكتب المتابعة <span class=\"tag ok\">مبني ومُختبر</span></div>\n<div class=\"n\">بيسجّل الوعد ومين وإمتى، ويحسب التأخير والتذكير من التاريخ نفسه. التذكير كل يومين وبيوقف لما الوعد يتقفل. التسليم على واتساب أو إيميل بييجي مع مرحلة الإشعارات، واللي شغال دلوقتي إن المكتب بيقولك إيه اللي محتاج تذكير النهاردة.</div></div>\n<div class=\"item\"><div class=\"q\">مخرجات إنجليزية لكل حاجة <span class=\"tag ok\">مبني ومُختبر</span></div>\n<div class=\"n\">كل مخرج بيتسجّل بنسختين في نفس الصف. لو الإنجليزية مش مكتوبة، بتتترجم بموديل جوّه الاستوديو (Workers AI، بلا مفاتيح)، ولو الأول فشل بيجرّب اللي بعده. مثال حقيقي: «العرض ده ساري لمدة أسبوع» طلعت «This offer is valid for a week».</div></div>\n<div class=\"item\"><div class=\"q\">دليل المونتاج <span class=\"tag ok\">مقطع حقيقي</span></div>\n<div class=\"n\">مقطع ٩٫٣ ثانية، ١٢٨٠×٧٢٠، من صورتين مولّدتين على Workers AI FLUX ونص عربي متشكّل صح، مجمّع بـ ffmpeg: <a href=\"/media/clip1\">شاهده هنا</a>. الصور مولّدة بالذكاء الاصطناعي، ومفيش توليد فيديو بالذكاء الاصطناعي.</div></div>\n\n<h2>٧. مكتب الميديا: إيه اللي بيشتغل وإيه اللي مرفوض</h2>\n<div class=\"note\">كل بند هنا اتفحص على مصدره: مين بيسمح بالاستخدام التجاري، ومين ببلاش، وإيه السقف الحقيقي. اللغة مش لازم عربي، وده وسّع خيارات الصوت.</div>\n<h3>توليد الفيديو</h3>\n<ul>\n<li><b>LTX-Video Fast على Hugging Face ZeroGPU</b> — الأول في الترتيب: نص لفيديو وصورة لفيديو، لحد حوالي ٨٫٥ ثانية بمقاس ٧٠٤×٥١٢، وبيتنادى من الـGradio API بتوكن HF مجاني.</li>\n<li><b>Wan 2.2 وCogVideoX</b> — بدائل لما الأول يقع أو تخلص حصته.</li>\n<li><b>السقف الحقيقي:</b> ٥ دقائق GPU في اليوم لكل حساب مجاني، يعني حوالي عشر مقاطع قصيرة. عشان كده بيتعامل كأصل نادر: عدّاد على اللوحة وحالة «مستني حصة» زي باقي المزوّدين.</li>\n</ul>\n<h3>الصوت</h3>\n<ul>\n<li><b>Edge TTS</b> — الأول: مجاني وبلا حد، وفيه أصوات مصرية.</li>\n<li><b>Chatterbox (MIT، مفتوح)</b> — لما يحب يسمع صوته هو: بياخد عيّنة قصيرة ويقلّدها.</li>\n<li><b>ElevenLabs المجاني</b> — آخر حل: ١٠ آلاف حرف في الشهر، بلا ترخيص تجاري وبلا تقليد صوت، فمش صالح لشغل العملاء.</li>\n</ul>\n<h3>الموسيقى</h3>\n<ul>\n<li><b>ACE-Step (Apache-2.0)</b> — الوحيد اللي ينفع قانونًا في شغل العملاء.</li>\n<li><b>Suno المجاني</b> — مرفوض: غير تجاري وبلا تنزيل.</li>\n</ul>\n<h3>تحريك الشفايف</h3>\n<ul>\n<li><b>LatentSync على Space مجاني</b> — بلا علامة مائية.</li>\n<li><b>HeyGen</b> — ٣ فيديوهات في الشهر بعلامة مائية. <b>D-ID</b> — بيطلب كارت، مرفوض.</li>\n</ul>\n<h3>قاعدتين في التصميم</h3>\n<ul>\n<li><b>مفيش موديل فيديو بيطلّع صوت.</b> فالصوت والموسيقى خطوة منفصلة دايمًا، وبعدها تحريك الشفايف.</li>\n<li><b>حصّة الـGPU ليها عدّادها وحالتها.</b> نفس منطق باقي الحصص: «مستني حصة» مع وقت استئناف، والشغل يستأنف من نفس الخطوة.</li>\n</ul>\n<div class=\"note\">اللي اتجرّب فعليًا لحد دلوقتي: المونتاج من صور بـ ffmpeg (المقطع في القسم ٦). التوليد والصوت والموسيقى والشفايف مسجّلين هنا كنطاق عمل، وهيتوثّقوا بنفس الطريقة لما يشتغلوا: مقطع حقيقي أو مفيش وعد.</div>\n\n<h2>٨. المونتاج والتصدير: إيه اللي بنستخدمه وإيه اللي مرفوض</h2>\n<div class=\"note\">ده الجزء اللي بيتحكم في شكل الفيلم النهائي. القاعدة: نعمل المونتاج عندنا، ونسلّمه بشكل يفتح عند أي حد.</div>\n<ul>\n<li><b>Remotion</b> — مجاني، بيشتغل على Node، وبيعمل حركة بكود حقيقي (تايتلات، انتقالات، رسوم متحركة) مش صور بتتحرك. ده اللي بياخد الفيلم من «سلايد شو» لـ«فيديو».</li>\n<li><b>ffmpeg</b> — المُجمِّع النهائي: قص، دمج، تراكب صوت، تسريع، ألوان. هو اللي بيطلّع الملف.</li>\n<li><b>Blender (Python API)</b> — مجاني، وسكربت بايثون، وبيشتغل بدون واجهة بـ <code>blender -b</code> فيعمل رندر على السيرفر. ده الطريق المجاني الوحيد لمشاهد ثلاثية الأبعاد حقيقية وحركة كاميرا جوّه المشهد، بدل صور مسطّحة بتتحرك.</li>\n<li><b>تصدير تايم لاين XML/FCPXML</b> — ده اللي هيفيده فعلًا: الاستوديو يبني المونتاج، ويصدّر تايم لاين يفتح في DaVinci Resolve أو Premiere، فيكمّل بإيده على جهازه.</li>\n</ul>\n<h3>اللي مرفوض وليه</h3>\n<ul>\n<li><b>CapCut</b> — مفيش API عام، فأي ربط هيبقى تخمين على واجهة بتتغير.</li>\n<li><b>Premiere</b> — الربط نفسه ممكن، بس البرنامج نفسه باشتراك Adobe، ومش هنطلب اشتراك.</li>\n<li><b>DaVinci Resolve</b> — عنده Python API حقيقي، بس محتاج التطبيق نفسه شغال على جهاز، مش على سيرفر. عشان كده التصدير بتايم لاين هو الحل الصح.</li>\n</ul>\n\n<h2>٩. مكتب السوشيال: تحليل صفحة، حملة، نشر بموافقته</h2>\n<div class=\"note\">ده مكتب جوّه المكتب، بنفس شكل باقي المكاتب، مش أداة برّه: بياخد رابط صفحة، بيدقّق، بيطلّع داشبورد، بيكتب الحملة والبوستات، وبينشر بعد موافقته بس. البناء بعده بعد الفيلم والمونتاج الآلي.</div>\n<h3>اللي المكتب بيعمله من غير حسابته</h3>\n<ul>\n<li><b>تحليل صفحة عامة</b> — المحتوى، وتيرة النشر، أوقات النشر، شكل الكلام، والتفاعل الظاهر للعامة.</li>\n<li><b>تدقيق مرقّم</b> — درجات لكل معيار (وضوح الهوية، اتساق الشكل، جرعة النشر، قوة أول سطر، نداء الحركة) بدل كلام عام.</li>\n<li><b>خطة حملة</b> — أعمدة محتوى، تقويم نشر، وأفكار سلاسل، مع الأسباب.</li>\n<li><b>نصوص جاهزة</b> — بوستات وسكربتات فيديو، بالعربي والإنجليزي، وبتتسجّل في الأرشيف زي أي مخرج.</li>\n<li><b>داشبورد</b> — من أي بيانات نقدر نجيبها بشكل مشروع، ومكتوب على كل رقم مصدره.</li>\n</ul>\n<h3>اللي محتاج حسابه وموافقته</h3>\n<ul>\n<li><b>النشر</b> — مفيش بوست يطلع من غير موافقته على النص والوجهة، بنفس بوابة الموافقة اللي في الاستوديو.</li>\n<li><b>أرقام ما بيشوفهاش غير صاحب الصفحة</b> — الوصول، ومصادر المتابعين، والتحويلات. دي بتظهر بس من حسابه، ومش هنجيبها من مكان تاني ولا نخمّنها.</li>\n</ul>\n<div class=\"note\">أول حاجة محتاجها منه: رابط صفحة حقيقية يبدأ بيها. من غير صفحة، أي تحليل هيبقى كلام عام. المكتب هيتضاف لمخطط المكتب على اللوحة لما يتبني.</div>\n\n<div class=\"note\" style=\"margin-top:20px\">الأرقام والمعرّفات هنا من استجابات حقيقية للمنصة، مش من تقديرات. اللي مش مبني مكتوب إنه مش مبني. الأرشيف والملفات على <a href=\"/archive\">صفحة الأرشيف</a>، واللوحة فيها الذاكرة والتقييم.</div>\n</div></html>\n";
const CSS=`<style>
:root{--bg:#0f1512;--card:#161f1a;--line:#26332b;--ink:#e8efe9;--dim:#93a89a;--acc:#5fd08a;--warn:#e3b341;--bad:#e06c6c}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.65 system-ui,-apple-system,"Segoe UI",sans-serif}
header{padding:26px 22px 10px;border-bottom:1px solid var(--line)}
h1{margin:0;font-size:21px}h2{font-size:15px;margin:0 0 10px}
.wrap{padding:18px 22px 40px;max-width:1180px}
.job{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:16px 16px 12px;margin-bottom:16px}
.meta{color:var(--dim);font-size:12.5px;margin-bottom:10px}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:12px}
.desk{border:1px solid var(--line);border-radius:11px;padding:12px;background:#121a15}
.name{font-weight:600}.sub{color:var(--dim);font-size:12.5px}
.bar{height:5px;background:#1e2a22;border-radius:3px;overflow:hidden;margin:8px 0}
.bar i{display:block;height:100%;background:var(--acc)}
.pill{display:inline-block;font-size:11.5px;padding:2px 8px;border-radius:20px;border:1px solid var(--line);color:var(--dim)}
.s-run{color:var(--acc);border-color:#2f6b48}.s-wait{color:var(--warn);border-color:#5c4a1f}
.s-bad{color:var(--bad);border-color:#5c2b2b}.s-idle{color:var(--dim)}
.prov{margin-top:8px;padding-top:8px;border-top:1px dashed var(--line);font-size:12px;color:var(--dim)}
.prov b{color:var(--ink);font-weight:500}
.unk{color:var(--warn)}
table{width:100%;border-collapse:collapse;font-size:12.5px;margin-top:8px}
th,td{text-align:right;padding:5px 6px;border-bottom:1px solid var(--line);color:var(--dim)}
th{color:var(--ink);font-weight:500}
.quota{display:flex;gap:10px;flex-wrap:wrap;margin:6px 0 18px}
.q{background:var(--card);border:1px solid var(--line);border-radius:10px;padding:8px 12px;font-size:12.5px;color:var(--dim)}
.q b{color:var(--ink)}
</style>`;
const L={done:"خلص",running:"شغال",not_started:"لم يبدأ",blocked:"متوقف",failed:"فشل",waiting_quota:"مستني حصة"};
const CLS={done:"s-run",running:"s-run",not_started:"s-idle",blocked:"s-bad",failed:"s-bad",waiting_quota:"s-wait"};
function esc(s){return String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function hhmm(t){return t?new Date(t).toISOString().slice(11,16)+" UTC":"—"}
function desk(d){
  const pct=(d.steps_total&&d.step_no!=null)?Math.round(d.step_no/d.steps_total*100):null;
  const rem=d.steps_total?(Math.max(d.steps_total-d.step_no,0)+" خطوة"):'<span class="unk">غير معروف</span>';
  const st=d.state||"not_started";
  return `<div class="desk">
  <div class="name">${esc(d.name)} <span class="pill ${CLS[st]||"s-idle"}">${L[st]||esc(st)}</span></div>
  <div class="sub">${esc(d.role)}</div>
  <div class="sub" style="margin-top:6px">الخطوة: ${esc(d.step||"—")}</div>
  <div class="bar"><i style="width:${pct===null?0:pct}%"></i></div>
  <div class="sub">${pct===null?'<span class="unk">التقدم: غير معروف (بدون عدد خطوات)</span>':pct+"٪"}</div>
  <div class="sub">المتبقي: ${rem}</div>
  ${d.resume_at?`<div class="sub">يُستأنف: ${hhmm(d.resume_at)}</div>`:""}
  ${d.note?`<div class="sub">${esc(d.note)}</div>`:""}
  <div class="prov">المزوّد: <b>${esc(d.provider||"—")}</b>${d.model?` · الموديل: <b>${esc(d.model)}</b>`:""}
  ${d.swap_note?`<div>تبديل: ${esc(d.swap_note)}</div>`:""}
  ${d.rate_error?`<div>حد المعدل: ${esc(d.rate_error)}</div>`:""}
  ${d.artifact_url?`<div>الملف: <a href="${esc(d.artifact_url)}" style="color:var(--acc)">${esc(d.artifact_name||"فتح")}</a></div>`:""}
  </div></div>`}
const RATE_SEED=[
 ["video","دقيقة مونتاج نهائية","finished minute of edited video",900,4],
 ["design","بوست/تصميم","social post / design",450,2],
 ["web","صفحة/لاندنج","page / landing page",1800,6],
 ["writing","١٠٠٠ كلمة","1000 words",600,2],
 ["voice","دقيقة تعليق صوتي","finished minute of voiceover",400,0.5]
];
function ardays(n){return n===1?"يوم واحد":(n===2?"يومين":(n<=10?n+" أيام":n+" يوم"))}
function arrounds(n){return n===1?"جولة واحدة":(n===2?"جولتين":(n<=10?n+" جولات":n+" جولة"))}
function pnum(v,d){const n=Number(v);return isFinite(n)&&n>0?n:d}
function pdetect(desc){
 const s=String(desc||"").toLowerCase();
 const hit=(...ks)=>ks.some(k=>s.includes(k));
 if(hit("فيديو","مونتاج","video","montage","reel"))return "video";
 if(hit("تصميم","بوست","design","post","social"))return "design";
 if(hit("موقع","صفحة","لاندنج","web","landing","site"))return "web";
 if(hit("مقال","محتوى","كتابة","article","copy","writing","نص"))return "writing";
 if(hit("صوت","فويس","voice","voiceover","تعليق صوتي"))return "voice";
 return null
}
function pcalc(o,card){
 const svc=o.service||pdetect(o.description);
 const row=card.find(r=>r.service===svc);
 if(!row)return {error:"service_not_detected",service:svc||null,known:card.map(r=>r.service)};
 const units=pnum(o.units,1);
 const hours=+(row.hours_per_unit*units).toFixed(2);
 const base=Math.round(row.egp*units);
 const mults=[];
 const urg=o.urgency||"normal";
 if(urg==="rush")mults.push({ar:"استعجال (تسليم يومين أو أقل)",en:"rush delivery (2 days or less)",f:1.5});
 else if(urg==="express")mults.push({ar:"تسليم سريع (٤ أيام أو أقل)",en:"fast delivery (4 days or less)",f:1.25});
 const ct=o.client_type||"local";
 if(ct==="international")mults.push({ar:"عميل خارج مصر (إنجليزي + تحويل)",en:"client outside Egypt (English + transfer)",f:1.8});
 const rev=pnum(o.revisions,2);
 if(rev>2)mults.push({ar:"جولات تعديل زيادة ("+(rev-2)+")",en:"extra revision rounds ("+(rev-2)+")",f:+(1+0.15*(rev-2)).toFixed(3)});
 const f=mults.reduce((a,m)=>a*m.f,1);
 const mid=Math.round(base*f);
 const lo=Math.round(mid*0.9), hi=Math.round(mid*1.15);
 const delivery=urg==="rush"?Math.max(1,Math.ceil(hours/8)):(urg==="express"?Math.max(1,Math.ceil(hours/6)):Math.max(1,Math.ceil(hours/5)+1));
 const place=Number(row.is_placeholder)===1;
 const uen=row.unit_en||row.unit;
 const ar="العرض: "+row.unit+" × "+units+" = "+base+" جنيه، وبعد المضاعفات "+mid+" جنيه (نطاق "+lo+"–"+hi+"). الوقت: حوالي "+ardays(delivery)+" ("+hours+" ساعة شغل). "+(mults.length?"المضاعفات: "+mults.map(m=>m.ar+" ×"+m.f).join("، ")+". ":"")+"التعديلات: "+arrounds(rev)+". "+(place?"الأسعار دي مبدئية لحد ما صاحب المكتب يبعتها.":"الأسعار من صاحب المكتب.");
 const en="Quote: "+uen+" x "+units+" = "+base+" EGP, "+mid+" EGP after multipliers (range "+lo+"-"+hi+"). Delivery: about "+delivery+" working day"+(delivery===1?"":"s")+" ("+hours+" hours of work). "+(mults.length?"Multipliers: "+mults.map(m=>m.en+" x"+m.f).join(", ")+". ":"")+"Revisions: "+rev+" round"+(rev===1?"":"s")+". "+(place?"These rates are placeholders until the owner supplies his own.":"Rates supplied by the owner.");
 return {service:svc,unit:row.unit,units,base,hours,multipliers:mults,price_mid:mid,price_min:lo,price_max:hi,delivery_days:delivery,revisions:rev,rates_are_placeholder:place,ar,en}
}
const TRANSLATE_CHAIN=["@cf/meta/llama-3.1-8b-instruct-fp8","@cf/meta/llama-3.3-70b-instruct-fp8-fast","@cf/qwen/qwen3-30b-a3b-fp8"];
function pstat(p,now){
 const due=Number(p.due_at||0);
 const overdue=now>due;
 const daysLate=overdue?Math.floor((now-due)/86400000):0;
 const dueIn=overdue?0:Math.ceil((due-now)/86400000);
 const last=Number(p.last_nudge_at||p.created_at||now);
 const nextNudge=last+2*86400000;
 const needsNudge=p.state==="open"&&(now>=nextNudge||(overdue&&!p.last_nudge_at));
 return {id:p.id,who:p.who,what:p.what,state:p.state,overdue,days_late:daysLate,due_in:dueIn,nudges:p.nudges||0,needs_nudge:needsNudge,next_nudge_at:nextNudge,due_at:due}
}
let __BOOT=null;
const SCHEMA_V="s166";
const schemaReady=async(db)=>{
 try{const r=await db.prepare("SELECT v FROM settings WHERE k='schema_v'").first(); if(r&&r.v===SCHEMA_V)return true}catch(e){}
 return false;
};
const resolveMedia=async(pageUrl,UA,traced)=>{
 const T=(o)=>{try{traced.push(o)}catch(e){}};
 const out=[];
 let target=null; try{target=new URL(pageUrl)}catch(e){return out}
 const host=String(target.hostname||"").replace(/^www\./,"").toLowerCase();
 const getJson=async(url)=>{const c=new AbortController();const t=setTimeout(()=>c.abort(),12000);try{const r=await fetch(url,{headers:{"user-agent":UA,"accept":"application/json"},signal:c.signal});const txt=await r.text();let j=null;try{j=JSON.parse(txt)}catch(e){}return{status:r.status,json:j,text:String(txt).slice(0,140)}}catch(e){return{status:0,error:String((e&&e.message)||e).slice(0,80)}}finally{clearTimeout(t)}};
 const postJson=async(url,body)=>{const c=new AbortController();const t=setTimeout(()=>c.abort(),15000);try{const r=await fetch(url,{method:"POST",headers:{"content-type":"application/json","accept":"application/json","user-agent":UA},body:JSON.stringify(body),signal:c.signal});const txt=await r.text();let j=null;try{j=JSON.parse(txt)}catch(e){}return{status:r.status,json:j,text:String(txt).slice(0,140)}}catch(e){return{status:0,error:String((e&&e.message)||e).slice(0,80)}}finally{clearTimeout(t)}};
 if(/tiktok\.com$/.test(host)){
  const g=await getJson("https://www.tikwm.com/api/?url="+encodeURIComponent(pageUrl)+"&hd=1");
  const d=g.json&&g.json.data;
  T({step:"tikwm",status:g.status,code:(g.json&&g.json.code)||null,msg:(g.json&&g.json.msg)||g.error||null,got:!!(d&&d.play)});
  if(d){ if(d.hdplay)out.push({via:"tikwm-hd",url:d.hdplay}); if(d.play)out.push({via:"tikwm",url:d.play}); if(d.music)out.push({via:"tikwm-audio",url:d.music}) }
 }
 if(/(youtube\.com|youtu\.be)$/.test(host)){
  let vid=""; try{vid=target.searchParams.get("v")||""}catch(e){}
  if(!vid){ const m=/^\/(?:shorts|embed|live|v)\/([\w-]{6,})/.exec(target.pathname); if(m)vid=m[1] }
  if(!vid&&/youtu\.be$/.test(host))vid=target.pathname.replace(/^\//,"").split("/")[0]||"";
  if(vid){
   const PIPED=["https://pipedapi.kavin.rocks","https://pipedapi.adminforge.de","https://api.piped.private.coffee"];
   for(const pi of PIPED){
    const g=await getJson(pi+"/streams/"+encodeURIComponent(vid));
    const jj=g.json;
    T({step:"piped",instance:pi,status:g.status,err:(jj&&jj.error)||g.error||null,nv:(jj&&(jj.videoStreams||[]).length)||0,na:(jj&&(jj.audioStreams||[]).length)||0});
    if(jj){
     const vs=(jj.videoStreams||[]).filter(x=>x&&x.url).sort((a,b)=>(b.bitrate||0)-(a.bitrate||0));
     const as=(jj.audioStreams||[]).filter(x=>x&&x.url).sort((a,b)=>(b.bitrate||0)-(a.bitrate||0));
     if(vs[0])out.push({via:"piped-video",url:vs[0].url});
     if(as[0])out.push({via:"piped-audio",url:as[0].url});
     if(out.length)break;
    }
   }
   if(!out.length){
    const INV=["https://inv.nadeko.net","https://invidious.nerdvpn.de","https://yewtu.be"];
    for(const iv of INV){
     const g=await getJson(iv+"/api/v1/videos/"+encodeURIComponent(vid)+"?fields=formatStreams,adaptiveFormats,title");
     const jj=g.json;
     T({step:"invidious",instance:iv,status:g.status,nf:(jj&&(jj.formatStreams||[]).length)||0});
     if(jj){
      const fs=(jj.formatStreams||[]).filter(x=>x&&x.url);
      if(fs.length){const pick=fs.find(x=>/mp4/.test(String(x.container||x.type||"")))||fs[0];out.push({via:"invidious",url:pick.url});break}
      const af=(jj.adaptiveFormats||[]).filter(x=>x&&x.url&&/audio/.test(String(x.type||"")));
      if(af.length){out.push({via:"invidious-audio",url:af[0].url});break}
     }
    }
   }
  }
 }
 if(/(youtube\.com|youtu\.be)$/.test(host)){
  const g=await postJson("https://www.clipto.com/api/youtube",{url:pageUrl});
  const jj=g.json;
  T({step:"clipto",status:g.status,ok:!!(jj&&jj.success),title:String((jj&&jj.title)||"").slice(0,50),n:((jj&&jj.medias)||[]).length,err:(jj&&jj.message)||g.error||null});
  if(jj&&jj.success&&Array.isArray(jj.medias)){
   const ms=jj.medias.filter(x=>x&&x.url);
   const size=x=>Number(x.contentLength||x.clen||0)||0;
   const muxed=ms.filter(x=>x.type==="video"&&x.audioQuality).sort((a,b)=>size(a)-size(b));
   const audio=ms.filter(x=>x.type==="audio"||x.is_audio).sort((a,b)=>size(a)-size(b));
   const video=ms.filter(x=>x.type==="video").filter(x=>!size(x)||size(x)<=20*1024*1024).sort((a,b)=>size(b)-size(a));
   for(const c of muxed)out.push({via:"clipto-muxed:"+(c.qualityLabel||c.itag),url:c.url,bytes:size(c)});
   for(const c of video)out.push({via:"clipto-video:"+(c.qualityLabel||c.itag),url:c.url,bytes:size(c)});
   for(const c of audio)out.push({via:"clipto-audio:"+(c.qualityLabel||c.itag),url:c.url,bytes:size(c)});
  }
 }
 if(/(^|\.)instagram\.com$/.test(host)){
  const m=/\/(reel|reels|p|tv)\/([A-Za-z0-9_-]{5,})/.exec(target.pathname);
  if(m){
   const emb="https://www.instagram.com/"+m[1]+"/"+m[2]+"/embed/captioned/";
   const g=await getJson(emb);
   const t=String(g.text||"");
   T({step:"ig-embed",status:g.status,len:t.length});
   let url="";
   const mm=/"video_url":"([^"]+)"/.exec(t)||/<video[^>]+src="([^"]+)"/.exec(t);
   if(mm){ url=mm[1].replace(/\\u0026/g,"&").replace(/\\\//g,"/"); }
   if(url)out.push({via:"ig-embed",url:url});
  }
 }
 if(/(^|\.)facebook\.com$|(^|\.)fb\.watch$/.test(host)){
  const emb="https://www.facebook.com/plugins/video.php?href="+encodeURIComponent(pageUrl)+"&show_text=false";
  const g=await getJson(emb);
  const t=String(g.text||"");
  T({step:"fb-embed",status:g.status,len:t.length});
  const pats=[/"hd_src":"([^"]+)"/,/"sd_src":"([^"]+)"/,/"playable_url_hd":"([^"]+)"/,/"playable_url":"([^"]+)"/,/<video[^>]+src="([^"]+)"/];
  for(const re of pats){ const mm=re.exec(t); if(mm&&mm[1]){ const u=mm[1].replace(/\\u0026/g,"&").replace(/\\\//g,"/"); if(!out.some(o=>o.url===u))out.push({via:"fb-embed",url:u}); } }
 }
 if(/(^|\.)(x|twitter)\.com$/.test(host)){
  const m=/\/status(?:es)?\/(\d{6,})/.exec(target.pathname);
  if(m){
   const g=await getJson("https://api.fxtwitter.com/status/"+m[1]);
   const jj=g.json;
   T({step:"fxtwitter",status:g.status,code:(jj&&jj.code)||null});
   const v=jj&&jj.tweet&&jj.tweet.media&&jj.tweet.media.videos;
   if(Array.isArray(v))for(const x of v){ if(x&&x.url)out.push({via:"fxtwitter",url:x.url,bytes:Number(x.size||0)||0}) }
   if(!out.length){
    const g2=await getJson("https://api.vxtwitter.com/status/"+m[1]);
    const t2=String(g2.text||""); T({step:"vxtwitter",status:g2.status});
    const mm=/"url":"([^"]+\.(?:mp4|m3u8)[^"]*)"/.exec(t2);
    if(mm)out.push({via:"vxtwitter",url:mm[1].replace(/\\\//g,"/")});
   }
  }
 }
 const COBALT=["https://api.cobalt.tools/","https://cobalt-api.kwiatekmiki.com/","https://cobalt-backend.canine.tools/","https://api.cobalt.best/","https://co.eepy.today/"];
 for(const base of COBALT){
  const r=await postJson(base,{url:pageUrl,videoQuality:"720",downloadMode:"auto",filenameStyle:"basic"});
  const j=r.json;
  T({step:"cobalt",instance:base,status:r.status,state:(j&&j.status)||null,err:(j&&j.error&&(j.error.code||JSON.stringify(j.error).slice(0,80)))||r.error||(r.text||"").slice(0,80)});
  if(j&&(j.status==="tunnel"||j.status==="redirect")&&j.url){out.push({via:"cobalt:"+base,url:j.url});break}
  if(j&&j.status==="picker"&&Array.isArray(j.picker)&&j.picker[0]&&j.picker[0].url){out.push({via:"cobalt-picker:"+base,url:j.picker[0].url});break}
 }
 return out;
};
export default{async fetch(req,env){
 const db=env.DB;
 if(!__BOOT){ __BOOT=(async()=>{
 if(await schemaReady(db))return;
 await db.batch([
  db.prepare("CREATE TABLE IF NOT EXISTS jobs(id TEXT PRIMARY KEY,title TEXT,brief TEXT,state TEXT,created_at INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS desks(id TEXT PRIMARY KEY,job_id TEXT,name TEXT,role TEXT,step TEXT,step_no INTEGER,steps_total INTEGER,provider TEXT,swap_note TEXT,fixing TEXT,started_at INTEGER,updated_at INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS events(id TEXT PRIMARY KEY,job_id TEXT,desk_id TEXT,ts INTEGER,kind TEXT,text TEXT)"),
  db.prepare("CREATE TABLE IF NOT EXISTS publish_approvals(id TEXT PRIMARY KEY,job_id TEXT,content_hash TEXT,destination TEXT,action TEXT,state TEXT,approver TEXT,note TEXT,deploy_result TEXT,deployed_version TEXT,ts INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS quotas(provider TEXT PRIMARY KEY,used_today INTEGER,limit_today INTEGER,unit TEXT,reset_at INTEGER,updated_at INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS tasks(id TEXT PRIMARY KEY,job_id TEXT,desk_id TEXT,role TEXT,description TEXT,expected_output TEXT NOT NULL,state TEXT,attempts INTEGER DEFAULT 0,max_attempts INTEGER DEFAULT 2,lease_until INTEGER,idempotency_key TEXT,permission TEXT DEFAULT 'read',updated_at INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS reviews(id TEXT PRIMARY KEY,job_id TEXT,task_id TEXT,verdict TEXT,round INTEGER,max_rounds INTEGER DEFAULT 2,notes TEXT,ts INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS org(id TEXT PRIMARY KEY,name TEXT,role TEXT,level TEXT,discipline TEXT,reports_to TEXT,model_chain TEXT,permission TEXT,active INTEGER DEFAULT 1)"),
  db.prepare("CREATE TABLE IF NOT EXISTS media(id TEXT PRIMARY KEY,mime TEXT,bytes INTEGER,chunks INTEGER,created_at INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS media_chunks(id TEXT,seq INTEGER,data TEXT,PRIMARY KEY(id,seq))"),
  db.prepare("CREATE TABLE IF NOT EXISTS facts(id TEXT PRIMARY KEY,fkey TEXT,scope TEXT,value TEXT,source TEXT,confidence TEXT,job_id TEXT,updated_at INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS evaluations(id TEXT PRIMARY KEY,job_id TEXT,desk TEXT,criterion TEXT,score INTEGER,notes TEXT,ts INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS settings(k TEXT PRIMARY KEY,v TEXT,updated_at INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS artifacts(id TEXT PRIMARY KEY,job_id TEXT,name TEXT,mime TEXT,bytes INTEGER,media_id TEXT,state TEXT,created_at INTEGER,deleted_at INTEGER,deleted_by TEXT,note TEXT)"),
  db.prepare("CREATE TABLE IF NOT EXISTS rates(service TEXT PRIMARY KEY,unit TEXT,egp INTEGER,hours_per_unit REAL,notes TEXT,is_placeholder INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS quotes(id TEXT PRIMARY KEY,job_id TEXT,client TEXT,service TEXT,units REAL,urgency TEXT,client_type TEXT,revisions REAL,currency TEXT,price_min INTEGER,price_max INTEGER,hours REAL,delivery_days INTEGER,ar TEXT,en TEXT,created_at INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS promises(id TEXT PRIMARY KEY,who TEXT,what TEXT,due_at INTEGER,state TEXT,created_at INTEGER,done_at INTEGER,nudges INTEGER DEFAULT 0,last_nudge_at INTEGER,job_id TEXT,channel TEXT,note TEXT)"),
  db.prepare("CREATE TABLE IF NOT EXISTS deliverables(id TEXT PRIMARY KEY,kind TEXT,ar TEXT,en TEXT,source TEXT,job_id TEXT,created_at INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS llm_usage(id TEXT PRIMARY KEY,ts INTEGER,model TEXT,ok INTEGER,latency_ms INTEGER,chars_in INTEGER,chars_out INTEGER,client TEXT,err TEXT)"),
  db.prepare("CREATE TABLE IF NOT EXISTS enrol_tokens(id TEXT PRIMARY KEY,hash TEXT,created_at INTEGER,expires_at INTEGER,used_at INTEGER,used_by TEXT,label TEXT)"),
  db.prepare("CREATE TABLE IF NOT EXISTS pub_accounts(id TEXT PRIMARY KEY,platform TEXT,label TEXT,status TEXT,created_at INTEGER,revoked_at INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS pub_tokens(account_id TEXT PRIMARY KEY,access_enc TEXT,refresh_enc TEXT,expires_at INTEGER,scopes TEXT,updated_at INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS pub_drafts(id TEXT PRIMARY KEY,title TEXT,body TEXT,media_id TEXT,created_at INTEGER,approved_at INTEGER,approved_by TEXT)"),
  db.prepare("CREATE TABLE IF NOT EXISTS pub_queue(id TEXT PRIMARY KEY,draft_id TEXT,account_id TEXT,scheduled_at INTEGER,state TEXT,attempts INTEGER DEFAULT 0,last_error TEXT,claimed_at INTEGER,published_at INTEGER,remote_id TEXT,idempotency_key TEXT,next_try_at INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS pub_audit(id TEXT PRIMARY KEY,queue_id TEXT,action TEXT,detail TEXT,ts INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS pub_oauth_state(state TEXT PRIMARY KEY,created_at INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY,hash TEXT,created_at INTEGER,expires_at INTEGER,last_seen INTEGER,label TEXT,revoked_at INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS plans(id TEXT PRIMARY KEY,job_id TEXT,brief TEXT,state TEXT,questions TEXT,answers TEXT,steps TEXT,result TEXT,file_media TEXT,created_at INTEGER,approved_at INTEGER)"),
  db.prepare("CREATE TABLE IF NOT EXISTS comments(id TEXT PRIMARY KEY,job_id TEXT,quote TEXT,issue TEXT,kind TEXT,reply TEXT,state TEXT,ts INTEGER)")
 ]);
 for(const f of [
   ["desk-design","يجهّز التخطيط والهوية"],
   ["desk-web","يولّد الصفحة ويجهّزها للنشر"],
   ["desk-image","يولّد الصور من وصف مكتوب"],
   ["intake","يترجم طلبك العربي لمهمة منظّمة، ومش بيوزّع"],
   ["lead-design","يراجع التصميم والتايبوغرافيا"]
 ]){ try{ await db.prepare("UPDATE org SET role=? WHERE id=?").bind(f[1],f[0]).run() }catch(e){} }
 for(const r of [
   ["desk-edit","مكتب المونتاج","يقص ويجمّع الفيديو ويجهّز التصدير","desk","video"],
   ["desk-voice","مكتب الصوت","يولّد التعليق الصوتي ويظبطه","desk","audio"],
   ["desk-write","مكتب الكتابة","يكتب النصوص والبحث والأبحاث","desk","writing"]
 ]){ try{ await db.prepare("INSERT OR IGNORE INTO org(id,name,role,level,discipline,active) VALUES(?,?,?,?,?,1)").bind(r[0],r[1],r[2],r[3],r[4]).run() }catch(e){} }
 for(const q of ["ALTER TABLE desks ADD COLUMN state TEXT","ALTER TABLE desks ADD COLUMN model TEXT","ALTER TABLE desks ADD COLUMN resume_at INTEGER","ALTER TABLE desks ADD COLUMN note TEXT","ALTER TABLE desks ADD COLUMN rate_error TEXT","ALTER TABLE desks ADD COLUMN artifact_url TEXT","ALTER TABLE desks ADD COLUMN artifact_name TEXT","ALTER TABLE rates ADD COLUMN unit_en TEXT","ALTER TABLE jobs ADD COLUMN lane TEXT","ALTER TABLE jobs ADD COLUMN claimed_at INTEGER","ALTER TABLE jobs ADD COLUMN claimed_by TEXT"]){
   try{await db.prepare(q).run()}catch(e){}
 }
 const rn=(await db.prepare("SELECT COUNT(*) AS n FROM rates").first()).n||0;
 if(!rn){for(const r of RATE_SEED)await db.prepare("INSERT OR IGNORE INTO rates(service,unit,egp,hours_per_unit,notes,is_placeholder,unit_en) VALUES(?,?,?,?,?,1,?)").bind(r[0],r[1],r[3],r[4],"seed",r[2]).run()}
 else{for(const r of RATE_SEED)await db.prepare("UPDATE rates SET unit_en=? WHERE service=? AND is_placeholder=1").bind(r[2],r[0]).run()}
 try{await db.prepare("INSERT OR REPLACE INTO settings(k,v) VALUES('schema_v',?)").bind(SCHEMA_V).run()}catch(e){}
 })(); __BOOT.catch(()=>{__BOOT=null}); }
 await __BOOT;
 const u=new URL(req.url);
 const randHex=(n)=>{const a=new Uint8Array(n);crypto.getRandomValues(a);let o="";for(const b of a)o+=b.toString(16).padStart(2,"0");return o};
 const setSetting=async(k,v)=>{try{await db.prepare("INSERT OR REPLACE INTO settings(k,v) VALUES(?,?)").bind(k,String(v)).run()}catch(e){}};
 const getSetting=async(k)=>{try{const r=await db.prepare("SELECT v FROM settings WHERE k=?").bind(k).first();return r?r.v:null}catch(e){return null}};
 const adminOk=async()=>{
   const sk=(req.headers.get("x-seed-key")||"").trim();
   if(env.SEED_KEY&&sk&&sk===env.SEED_KEY)return true;
   return false;
 };
 const noticePage=(title,body,status)=>{const h={"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow","cache-control":"no-store"};
   return new Response("<!doctype html><html lang=\"ar\" dir=\"rtl\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>"+title+"</title><style>body{margin:0;background:#F1EDE6;color:#22211E;font:16px/1.9 \"IBM Plex Sans Arabic\",system-ui,sans-serif;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:24px}div{max-width:420px;text-align:center;background:#fffdf8;border:1px solid #C99B6A;border-radius:14px;padding:26px 22px}h1{font-size:19px;margin:0 0 10px}p{color:#6b675f;margin:0}</style><div><h1>"+title+"</h1><p>"+body+"</p></div></div></html>",{status:status,headers:h})};
 // ---- one-use enrolment link: /e?t=<token> ----
 if(u.pathname==="/e"){
   const t=(u.searchParams.get("t")||"").trim();
   if(!t)return noticePage("الرابط ناقص","الرابط اللي معاك مش كامل. اطلب رابط جديد.",400);
   const row=await db.prepare("SELECT id,expires_at,used_at FROM enrol_tokens WHERE hash=?").bind(await sha256hex(t)).first();
   if(!row)return noticePage("الرابط مش معروف","الرابط ده مش من عندنا أو اتشال. اطلب رابط جديد.",404);
   if(row.used_at)return noticePage("الرابط اتستخدم","الرابط ده بيشتغل مرة واحدة بس، واتفتح قبل كده. اطلب رابط جديد.",410);
   if(Number(row.expires_at||0)<Date.now())return noticePage("الرابط انتهى","الرابط ده انتهت صلاحيته. اطلب رابط جديد.",410);
   const sid="ses-"+Date.now().toString(36)+"-"+randHex(4);
   const stok=randHex(24);
   await db.prepare("INSERT OR REPLACE INTO sessions(id,hash,created_at,expires_at,last_seen,label) VALUES(?,?,?,?,?,?)").bind(sid,await sha256hex(stok),Date.now(),Date.now()+15552000000,Date.now(),String(req.headers.get("user-agent")||"").slice(0,120)).run();
   await db.prepare("UPDATE enrol_tokens SET used_at=?,used_by=? WHERE id=?").bind(Date.now(),sid,row.id).run();
   return new Response(null,{status:302,headers:{location:"/","set-cookie":"office_key="+stok+"; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=15552000","cache-control":"no-store"}});
 }
 // ---- access gate: current key, previous key inside its window, a live session, or ?k= enrolment ----
 const OPEN=new Set(["/api/intake","/api/intake/upload","/api/media/fetch","/api/plan/pending","/api/plan/answers","/api/plan/approve"]);
 const isOpen=OPEN.has(u.pathname)||u.pathname.startsWith("/api/admin/")||u.pathname==="/api/intake/pass";
 if(!isOpen){
  const row=await db.prepare("SELECT v FROM settings WHERE k='intake_pass'").first();
  const prevV=await getSetting("intake_prev");
  const prevUntil=Number(await getSetting("intake_prev_until")||0);
  const qk=(u.searchParams.get("k")||"").trim();
  const ckRaw=(req.headers.get("cookie")||"");
  const ck=(ckRaw.split(/;\s*/).find(x=>x.startsWith("office_key="))||"").slice(11);
  let ckDec=""; try{ckDec=decodeURIComponent(ck)}catch(e){ckDec=ck}
  let okKey=false, viaQuery=false;
  if(qk&&row&&(await sha256hex(qk))===row.v){ okKey=true; viaQuery=true; }
  else if(ckDec&&row&&(await sha256hex(ckDec))===row.v){ okKey=true; }
  else if(ckDec&&prevV&&(await sha256hex(ckDec))===prevV&&Date.now()<prevUntil){ okKey=true; }
  else if(ckDec){
    const ses=await db.prepare("SELECT id,expires_at,revoked_at,last_seen FROM sessions WHERE hash=?").bind(await sha256hex(ckDec)).first();
    if(ses&&!ses.revoked_at&&Number(ses.expires_at||0)>Date.now()){
      okKey=true;
      if(Date.now()-Number(ses.last_seen||0)>3600000){try{await db.prepare("UPDATE sessions SET last_seen=? WHERE id=?").bind(Date.now(),ses.id).run()}catch(e){}}
    }
  }
  if(!okKey){
    const h={"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow","cache-control":"no-store"};
    if(req.method!=="GET")return Response.json({ok:false,error:"forbidden"},{status:403,headers:{"cache-control":"no-store"}});
    return new Response("<!doctype html><html lang=\"ar\" dir=\"rtl\"><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><title>محتاج الرابط</title><style>body{margin:0;background:#F1EDE6;color:#22211E;font:16px/1.9 'IBM Plex Sans Arabic',system-ui,sans-serif;display:flex;min-height:100vh;align-items:center;justify-content:center;padding:24px}div{max-width:430px;text-align:center;background:#fffdf8;border:1px solid #C99B6A;border-radius:16px;padding:30px 24px;box-shadow:0 12px 30px rgba(60,48,32,.10)}h1{font-size:19px;margin:0 0 10px;font-weight:600}p{color:#6b675f;margin:0}</style><div><h1>الصفحة دي محتاجة رابط المكتب</h1><p>افتح الرابط اللي معاك، وبعدها كل الصفحات هتفتح عادي على الجهاز ده.</p></div></div></html>",{status:403,headers:h});
  }
  if(viaQuery){
    const clean=new URL(u.toString()); clean.searchParams.delete("k");
    return new Response(null,{status:302,headers:{location:clean.pathname+(clean.search||""),"set-cookie":"office_key="+encodeURIComponent(qk)+"; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=2592000","cache-control":"no-store"}});
  }
 }
 // ---- admin: mint a one-use enrolment link, rotate the key, list/revoke sessions ----
 if(u.pathname==="/api/admin/enrol"&&req.method==="POST"){
   if(!(await adminOk()))return Response.json({ok:false,error:"forbidden"},{status:403});
   let j={}; try{j=await req.json()}catch(e){}
   const mins=Math.min(1440,Math.max(1,parseInt(j.minutes||30,10)||30));
   const tok=randHex(24);
   const id="enr-"+Date.now().toString(36)+"-"+randHex(3);
   const exp=Date.now()+mins*60000;
   await db.prepare("INSERT INTO enrol_tokens(id,hash,created_at,expires_at,label) VALUES(?,?,?,?,?)").bind(id,await sha256hex(tok),Date.now(),exp,String(j.label||"").slice(0,60)).run();
   return Response.json({ok:true,id:id,url:"/e?t="+tok,expires_at:exp,minutes:mins},{headers:{"cache-control":"no-store"}});
 }
 if(u.pathname==="/api/admin/rotate"&&req.method==="POST"){
   if(!(await adminOk()))return Response.json({ok:false,error:"forbidden"},{status:403});
   let j={}; try{j=await req.json()}catch(e){}
   const cur=await db.prepare("SELECT v FROM settings WHERE k='intake_pass'").first();
   if(!cur)return Response.json({ok:false,error:"no_key"},{status:400});
   const until=Date.now()+86400000;
   if(j.dry_run)return Response.json({ok:true,dry_run:true,would:{prev_until:until,note:"old key accepted until prev_until, then 403"}});
   await setSetting("intake_prev",cur.v);
   await setSetting("intake_prev_until",until);
   await setSetting("intake_pass",await sha256hex(randHex(24)));
   return Response.json({ok:true,rotated_at:Date.now(),prev_until:until,key_returned:false,sessions_kept:true},{headers:{"cache-control":"no-store"}});
 }
 if(u.pathname==="/api/admin/settings"&&req.method==="POST"){
   if(!(await adminOk()))return Response.json({ok:false,error:"forbidden"},{status:403});
   let j={}; try{j=await req.json()}catch(e){}
   const allow=new Set(["intake_prev","intake_prev_until"]);
   const k=String(j.k||"").trim();
   if(!allow.has(k))return Response.json({ok:false,error:"not_allowed"},{status:400});
   if(j.v===null||j.v===""){await db.prepare("DELETE FROM settings WHERE k=?").bind(k).run();return Response.json({ok:true,deleted:k},{headers:{"cache-control":"no-store"}})}
   await setSetting(k,String(j.v));
   return Response.json({ok:true,k:k,v:String(j.v)},{headers:{"cache-control":"no-store"}});
 }
 if(u.pathname==="/api/admin/sessions"&&req.method==="GET"){
   if(!(await adminOk()))return Response.json({ok:false,error:"forbidden"},{status:403});
   const rows=(await db.prepare("SELECT id,created_at,expires_at,last_seen,label,revoked_at FROM sessions ORDER BY created_at DESC LIMIT 50").all()).results||[];
   const tk=(await db.prepare("SELECT id,created_at,expires_at,used_at,label FROM enrol_tokens ORDER BY created_at DESC LIMIT 20").all()).results||[];
   return Response.json({ok:true,sessions:rows,tokens:tk},{headers:{"cache-control":"no-store"}});
 }
 if(u.pathname==="/api/admin/sessions/revoke"&&req.method==="POST"){
   if(!(await adminOk()))return Response.json({ok:false,error:"forbidden"},{status:403});
   let j={}; try{j=await req.json()}catch(e){}
   const id=String(j.id||"").trim(); if(!id)return Response.json({ok:false,error:"no_id"},{status:400});
   await db.prepare("UPDATE sessions SET revoked_at=? WHERE id=?").bind(Date.now(),id).run();
   return Response.json({ok:true,revoked:id},{headers:{"cache-control":"no-store"}});
 }

 if(u.pathname==="/api/admin/review"&&req.method==="POST"){
  {const eqc=(a,b)=>{const x=String(a||""),y=String(b||"");let d=x.length^y.length;const n=Math.max(x.length,y.length);for(let i=0;i<n;i++)d|=((x.charCodeAt(i)||0)^(y.charCodeAt(i)||0));return d===0};
   if(!env.SEED_KEY||!eqc(req.headers.get("x-seed-key"),env.SEED_KEY))return new Response(JSON.stringify({ok:false,error:"forbidden"}),{status:403,headers:{"content-type":"application/json","cache-control":"no-store"}});
   let j={}; try{j=await req.json()}catch(e){ return Response.json({ok:false,error:"bad_json"},{status:400}) }
   const prompt=String(j.prompt||"").slice(0,12000);
   const system=String(j.system||"").slice(0,4000);
   const maxTok=Math.min(Number(j.max_tokens||900),1600);
   if(!prompt&&!j.agree)return Response.json({ok:false,error:"no_prompt"},{status:400});
   const t0r=Date.now();
   const VMODEL="@cf/meta/llama-3.2-11b-vision-instruct";
   if(j.agree){
     try{
       const out=await env.AI.run(VMODEL,{prompt:"agree"});
       return Response.json({ok:true,model:VMODEL,accepted:true,ms:Date.now()-t0r,out:String(JSON.stringify(out||{})).slice(0,600)},{headers:{"cache-control":"no-store"}});
     }catch(e){ return Response.json({ok:false,model:VMODEL,error:String((e&&e.message)||e).slice(0,500),ms:Date.now()-t0r},{headers:{"cache-control":"no-store"}}) }
   }
   if(j.image_b64){
     const b64=String(j.image_b64).slice(0,4000000);
     const bin=atob(b64.replace(/^data:[^;]+;base64,/,""));
     const img=new Uint8Array(bin.length);
     for(let i=0;i<bin.length;i++)img[i]=bin.charCodeAt(i);
     try{
       const out=await env.AI.run(VMODEL,{image:Array.from(img),prompt:prompt,max_tokens:maxTok});
       return Response.json({ok:true,model:"llama-3.2-11b-vision",ms:Date.now()-t0r,text:String((out&&(out.response||out.description))||JSON.stringify(out)).slice(0,8000)},{headers:{"cache-control":"no-store"}});
     }catch(e){ return Response.json({ok:false,model:"llama-3.2-11b-vision",error:String((e&&e.message)||e).slice(0,500),ms:Date.now()-t0r},{headers:{"cache-control":"no-store"}}) }
   }
   const pid=String(j.provider||"groq").trim();
   const p=PROVIDERS.find(x=>x.id===pid);
   if(!p)return Response.json({ok:false,error:"unknown_provider"},{status:400});
   const k=env[p.key];
   if(!k)return Response.json({ok:false,error:"no_key",provider:pid},{status:400});
   const ac=new AbortController(); const tid=setTimeout(()=>ac.abort(),45000);
   try{
     const r=await fetch(p.url(p.model),{method:"POST",headers:p.headers(k),body:JSON.stringify(p.body(system||"أنت مراجع محترف.","الطلب:\n"+prompt,maxTok)),signal:ac.signal});
     const txt=await r.text(); let out="";
     try{out=String(p.pick(JSON.parse(txt))||"")}catch(e){out=String(txt).slice(0,2000)}
     return Response.json({ok:r.ok,provider:pid,model:p.model,status:r.status,ms:Date.now()-t0r,text:out.slice(0,30000)},{headers:{"cache-control":"no-store"}});
   }catch(e){
     return Response.json({ok:false,provider:pid,error:String((e&&e.message)||e),ms:Date.now()-t0r},{headers:{"cache-control":"no-store"}});
   }finally{clearTimeout(tid)}
  }
 }
 if(u.pathname==="/api/admin/artifact-delete"&&req.method==="POST"){
  {const eqc=(a,b)=>{const x=String(a||""),y=String(b||"");let d=x.length^y.length;const n=Math.max(x.length,y.length);for(let i=0;i<n;i++)d|=((x.charCodeAt(i)||0)^(y.charCodeAt(i)||0));return d===0};
   if(!env.SEED_KEY||!eqc(req.headers.get("x-seed-key"),env.SEED_KEY))return Response.json({ok:false,error:"forbidden"},{status:403});
   let j={};try{j=await req.json()}catch(e){}
   const mid=String(j.media_id||"").trim(); const note=String(j.note||"اتشال بطلب من صاحب المكتب").slice(0,160);
   if(!mid)return Response.json({ok:false,error:"no_media"},{status:400});
   const a=await db.prepare("SELECT id,name,state FROM artifacts WHERE media_id=?").bind(mid).first();
   if(!a)return Response.json({ok:false,error:"no_artifact"},{status:404});
   await db.prepare("UPDATE artifacts SET state='deleted',deleted_at=?,deleted_by=?,note=? WHERE media_id=?").bind(Date.now(),"agent",note,mid).run();
   try{await db.prepare("DELETE FROM media_chunks WHERE id=?").bind(mid).run()}catch(e){}
   try{await db.prepare("DELETE FROM media WHERE id=?").bind(mid).run()}catch(e){}
   return Response.json({ok:true,deleted:mid,name:a.name},{headers:{"cache-control":"no-store"}});
  }
 }
 if(u.pathname==="/api/admin/media-purge"&&req.method==="POST"){
  {const eqc=(a,b)=>{const x=String(a||""),y=String(b||"");let d=x.length^y.length;const n=Math.max(x.length,y.length);for(let i=0;i<n;i++)d|=((x.charCodeAt(i)||0)^(y.charCodeAt(i)||0));return d===0};
   if(!env.SEED_KEY||!eqc(req.headers.get("x-seed-key"),env.SEED_KEY))return Response.json({ok:false,error:"forbidden"},{status:403});
   let j={};try{j=await req.json()}catch(e){}
   const ids=Array.isArray(j.ids)?j.ids.map(x=>String(x||"").trim()).filter(Boolean).slice(0,60):[];
   if(!ids.length)return Response.json({ok:false,error:"no_ids"},{status:400});
   const done=[];
   for(const mid of ids){try{await db.prepare("DELETE FROM media_chunks WHERE id=?").bind(mid).run();await db.prepare("DELETE FROM media WHERE id=?").bind(mid).run();done.push(mid)}catch(e){}}
   return Response.json({ok:true,purged:done.length,ids:done},{headers:{"cache-control":"no-store"}});
  }
 }
 if(u.pathname==="/api/admin/plan-delete"&&req.method==="POST"){
  {const eqc=(a,b)=>{const x=String(a||""),y=String(b||"");let d=x.length^y.length;const n=Math.max(x.length,y.length);for(let i=0;i<n;i++)d|=((x.charCodeAt(i)||0)^(y.charCodeAt(i)||0));return d===0};
   if(!env.SEED_KEY||!eqc(req.headers.get("x-seed-key"),env.SEED_KEY))return Response.json({ok:false,error:"forbidden"},{status:403});
   let j={};try{j=await req.json()}catch(e){}
   const pid=String(j.id||"").trim();
   if(!pid)return Response.json({ok:false,error:"no_id"},{status:400});
   await db.prepare("DELETE FROM plans WHERE id=?").bind(pid).run();
   return Response.json({ok:true,deleted:pid},{headers:{"cache-control":"no-store"}});
  }
 }
 if(u.pathname==="/api/admin/resolve-probe"&&req.method==="POST"){
  {const eqc=(a,b)=>{const x=String(a||""),y=String(b||"");let d=x.length^y.length;const n=Math.max(x.length,y.length);for(let i=0;i<n;i++)d|=((x.charCodeAt(i)||0)^(y.charCodeAt(i)||0));return d===0};
   if(!env.SEED_KEY||!eqc(req.headers.get("x-seed-key"),env.SEED_KEY))return Response.json({ok:false,error:"forbidden"},{status:403});
   let j={};try{j=await req.json()}catch(e){}
   const tgt=String(j.url||"").trim();
   if(!/^https?:\/\//i.test(tgt))return Response.json({ok:false,error:"bad_url"},{status:400});
   const UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
   const traced=[];
   const rc=await resolveMedia(tgt,UA,traced);
   return Response.json({ok:true,url:tgt,candidates:rc,traced:traced},{headers:{"cache-control":"no-store"}});
  }
 }
 if(u.pathname==="/api/admin/extract"){
  {const eqc=(a,b)=>{const x=String(a||""),y=String(b||"");let d=x.length^y.length;const n=Math.max(x.length,y.length);for(let i=0;i<n;i++)d|=((x.charCodeAt(i)||0)^(y.charCodeAt(i)||0));return d===0};
   if(!env.SEED_KEY||!eqc(req.headers.get("x-seed-key"),env.SEED_KEY))return Response.json({ok:false,error:"forbidden"},{status:403});
   const mid=String(u.searchParams.get("media_id")||"").trim();
   const fm=await db.prepare("SELECT mime,bytes FROM media WHERE id=?").bind(mid).first();
   if(!fm)return Response.json({ok:false,error:"no_media"},{status:404});
   const cr=(await db.prepare("SELECT data FROM media_chunks WHERE id=? ORDER BY seq").bind(mid).all()).results||[];
   const b64=cr.map(x=>String(x.data||"")).join("");
   const bin=atob(b64); const arr=new Uint8Array(bin.length);
   for(let i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
   const t0=Date.now();
   const ex=await extractDocText(arr,fm.mime,"probe");
   return Response.json({ok:true,mime:fm.mime,bytes:arr.length,ms:Date.now()-t0,len:ex.text.length,q:Number(textQuality(ex.text).toFixed(2)),why:ex.why,head:ex.text.slice(0,300)},{headers:{"cache-control":"no-store"}});
  }
 }
 if(u.pathname==="/api/admin/search"){
  {const eqc=(a,b)=>{const x=String(a||""),y=String(b||"");let d=x.length^y.length;const n=Math.max(x.length,y.length);for(let i=0;i<n;i++)d|=((x.charCodeAt(i)||0)^(y.charCodeAt(i)||0));return d===0};
   if(!env.SEED_KEY||!eqc(req.headers.get("x-seed-key"),env.SEED_KEY))return new Response(JSON.stringify({ok:false,error:"forbidden"}),{status:403,headers:{"content-type":"application/json","cache-control":"no-store"}});
   const q=(u.searchParams.get("q")||"").trim().slice(0,160);
   if(!q)return Response.json({ok:false,error:"no_q"},{status:400});
   const t0=Date.now();
   const dbg=[];
   const skey=(u.searchParams.get("nokey")==="1")?Object.assign({},env,{TAVILY_KEY:""}):env;
   const hits=await searchWeb(skey,q,5,dbg);
   const ver=await verifyLinks(hits.map(h=>h.url).slice(0,3));
   return Response.json({ok:true,q:q,ms:Date.now()-t0,count:hits.length,hits:hits,verified:ver,dbg:dbg,key:{tavily:!!env.TAVILY_KEY}},{headers:{"cache-control":"no-store"}});
  }
 }
 if(u.pathname==="/api/admin/probe"&&req.method==="POST"){
  {const eqc=(a,b)=>{const x=String(a||""),y=String(b||"");let d=x.length^y.length;const n=Math.max(x.length,y.length);for(let i=0;i<n;i++)d|=((x.charCodeAt(i)||0)^(y.charCodeAt(i)||0));return d===0};
   if(!env.SEED_KEY||!eqc(req.headers.get("x-seed-key"),env.SEED_KEY))return new Response(JSON.stringify({ok:false,error:"forbidden"}),{status:403,headers:{"content-type":"application/json","cache-control":"no-store"}});
   let j={}; try{j=await req.json()}catch(e){ return Response.json({ok:false,error:"bad_json"},{status:400}) }
   const pid=String(j.provider||"").trim();
   const p=PROVIDERS.find(x=>x.id===pid);
   if(!p)return Response.json({ok:false,error:"unknown_provider"},{status:400});
   const k=env[p.key];
   if(!k)return Response.json({ok:false,error:"no_key",provider:pid},{status:400});
   const tp=Date.now();
   const ac=new AbortController(); const tid=setTimeout(()=>ac.abort(),25000);
   try{
     const r=await fetch(p.url(p.model),{method:"POST",headers:p.headers(k),body:JSON.stringify(p.body("أعد كلمة واحدة فقط: تم","اختبار",8)),signal:ac.signal});
     const txt=await r.text();
     return Response.json({ok:r.ok,provider:pid,model:p.model,status:r.status,ms:Date.now()-tp,body:String(txt).slice(0,300)},{headers:{"cache-control":"no-store"}});
   }catch(e){
     return Response.json({ok:false,provider:pid,model:p.model,error:String((e&&e.message)||e),aborted:ac.signal.aborted,ms:Date.now()-tp},{headers:{"cache-control":"no-store"}});
   }finally{clearTimeout(tid)}
  }
 }
 if(u.pathname==="/api/admin/media"&&req.method==="POST"){
  {const ALLOWED=new Set(["roomjs","site-studio","three160","gltfloader","skutils","bgutils","couch","ctable","plant1","plant3","plant5","char_m_suit","char_m_casual","char_m_casual2","char_w_formal","char_w_suit"]);
   const eqc=(a,b)=>{const x=String(a||""),y=String(b||"");let d=x.length^y.length;const n=Math.max(x.length,y.length);for(let i=0;i<n;i++)d|=((x.charCodeAt(i)||0)^(y.charCodeAt(i)||0));return d===0};
   const den=()=>new Response(JSON.stringify({ok:false,error:"forbidden"}),{status:403,headers:{"content-type":"application/json","cache-control":"no-store"}});
   if(!env.SEED_KEY)return den();
   if(!eqc(req.headers.get("x-seed-key"),env.SEED_KEY))return den();
   const cl=Number(req.headers.get("content-length")||0);
   if(cl>4000000)return Response.json({ok:false,error:"too_large"},{status:413});
   let j={}; try{j=await req.json()}catch(e){ return Response.json({ok:false,error:"bad_json"},{status:400}) }
   const id=String(j.id||"").trim();
   if(!ALLOWED.has(id))return Response.json({ok:false,error:"not_allowed"},{status:400});
   const b64=String(j.b64||"");
   if(!b64)return Response.json({ok:false,error:"empty"},{status:400});
   if(b64.length>4000000)return Response.json({ok:false,error:"too_large"},{status:413});
   const pad=b64.endsWith("==")?2:(b64.endsWith("=")?1:0);
   const nbytes=Math.floor(b64.length*3/4)-pad;
   const CH=900000, parts=[];
   for(let k=0;k<b64.length;k+=CH)parts.push(b64.slice(k,k+CH));
   const stmts=[db.prepare("INSERT OR REPLACE INTO media(id,mime,bytes,chunks,created_at) VALUES(?,?,?,?,?)").bind(id,String(j.mime||"application/octet-stream"),nbytes,parts.length,Date.now()),
                db.prepare("DELETE FROM media_chunks WHERE id=?").bind(id)];
   for(let k=0;k<parts.length;k++)stmts.push(db.prepare("INSERT INTO media_chunks(id,seq,data) VALUES(?,?,?)").bind(id,k,parts[k]));
   await db.batch(stmts);
   try{MEDIA_MEM.delete(id)}catch(e){}
   return Response.json({ok:true,id:id,bytes:nbytes,chunks:parts.length,sha:await sha256hex(b64)},{headers:{"cache-control":"no-store"}});
  }
 }
 if(u.pathname==="/api/board"){
  const now=Date.now(), week=now-7*86400000;
  const safe=async(fn,fb)=>{try{return await fn()}catch(e){return fb}};
  const pr=await safe(async()=>(await db.prepare("SELECT who,what,state,due_at FROM promises").all()).results||[],[ ]);
  const od=pr.filter(r=>r.state==="open"&&r.due_at&&r.due_at<now).map(r=>({who:r.who,what:r.what,days_late:Math.floor((now-r.due_at)/86400000)})).sort((a,b)=>b.days_late-a.days_late);
  return Response.json({
    promises_open:pr.filter(r=>r.state==="open").length,
    promises_overdue:od.length,
    promises_worst:od.slice(0,4),
    quotes_week:await safe(async()=>(await db.prepare("SELECT COUNT(*) AS n FROM quotes WHERE created_at>?").bind(week).first()).n||0,0),
    deliverables_week:await safe(async()=>(await db.prepare("SELECT COUNT(*) AS n FROM deliverables WHERE created_at>?").bind(week).first()).n||0,0),
    artifacts_live:await safe(async()=>(await db.prepare("SELECT COUNT(*) AS n FROM artifacts WHERE deleted_at IS NULL").first()).n||0,0),
    llm_calls_24h:await safe(async()=>(await db.prepare("SELECT COUNT(*) AS n FROM llm_usage WHERE ts>?").bind(now-86400000).first()).n||0,0),
    work_by_day:await safe(async()=>{const rows=(await db.prepare("SELECT CAST((?-ts)/86400000 AS INTEGER) AS d, COUNT(*) AS n FROM (SELECT created_at AS ts FROM quotes WHERE created_at>? UNION ALL SELECT created_at AS ts FROM deliverables WHERE created_at>?) GROUP BY d").bind(now,week,week).all()).results||[];const arr=[0,0,0,0,0,0,0];for(const r of rows){const i=6-Number(r.d);if(i>=0&&i<7)arr[i]=Number(r.n)}return arr},[0,0,0,0,0,0,0])
  })
 }
 if(u.pathname==="/api/llm"||u.pathname==="/api/llm/usage"){
  const CORS={"access-control-allow-origin":"*","access-control-allow-headers":"content-type,x-board-key","access-control-allow-methods":"POST,GET,OPTIONS","content-type":"application/json"};
  if(req.method==="OPTIONS")return new Response(null,{status:204,headers:CORS});
  const key=req.headers.get("x-board-key")||"";
  if(!env.BOARD_KEY||key!==env.BOARD_KEY)return new Response(JSON.stringify({ok:false,error:"forbidden"}),{status:403,headers:CORS});
  const WINDOW=3600, LIMIT=240, since=Date.now()-WINDOW*1000;
  const used=(await db.prepare("SELECT COUNT(*) AS n FROM llm_usage WHERE ts>?").bind(since).first()).n||0;
  if(u.pathname==="/api/llm/usage"||req.method==="GET"){
    const rows=(await db.prepare("SELECT ts,model,ok,latency_ms,chars_in,chars_out,client,err FROM llm_usage ORDER BY ts DESC LIMIT 50").all()).results||[];
    const day=await db.prepare("SELECT COUNT(*) AS n, SUM(CASE WHEN ok=1 THEN 1 ELSE 0 END) AS okn FROM llm_usage WHERE ts>?").bind(Date.now()-86400000).first();
    return Response.json({ok:true,window:{used,limit:LIMIT,window_s:WINDOW},last_24h:day,recent:rows},{headers:CORS})
  }
  if(used>=LIMIT)return new Response(JSON.stringify({ok:false,error:"rate_limited",retry_after_s:60,used,limit:LIMIT}),{status:429,headers:CORS});
  let j={}; try{ j=await req.json() }catch(e){ return new Response(JSON.stringify({ok:false,error:"bad_json"}),{status:400,headers:CORS}) }
  const DEFAULT_MODEL="@cf/meta/llama-3.3-70b-instruct-fp8-fast";
  const model=(typeof j.model==="string"&&j.model.startsWith("@cf/")&&j.model.length<120)?j.model:DEFAULT_MODEL;
  let messages=Array.isArray(j.messages)?j.messages.filter(m=>m&&typeof m.content==="string").slice(-20).map(m=>({role:(m.role==="assistant"?"assistant":(m.role==="system"?"system":"user")),content:String(m.content).slice(0,8000)})):[];
  if(!messages.length&&typeof j.prompt==="string")messages=[{role:"user",content:String(j.prompt).slice(0,8000)}];
  if(!messages.length)return new Response(JSON.stringify({ok:false,error:"no_prompt"}),{status:400,headers:CORS});
  const chars_in=messages.reduce((a,m)=>a+m.content.length,0);
  const t0=Date.now(); let out=null, err=null;
  try{ out=await env.AI.run(model,{messages,max_tokens:Math.min(Number(j.max_tokens||600),1600)}) }catch(e){ err=String(e).slice(0,300) }
  const ms=Date.now()-t0;
  let text="";
  if(out&&typeof out==="object"&&Array.isArray(out.choices)&&out.choices[0]&&out.choices[0].message)text=String(out.choices[0].message.content||"");
  else if(out&&typeof out==="object"&&out.response!==undefined)text=String(out.response);
  else if(typeof out==="string")text=out;
  else if(out)text=JSON.stringify(out);
  const id="llm-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,8);
  try{ await db.prepare("INSERT INTO llm_usage(id,ts,model,ok,latency_ms,chars_in,chars_out,client,err) VALUES(?,?,?,?,?,?,?,?,?)").bind(id,Date.now(),model,err?0:1,ms,chars_in,text.length,String(j.client||"").slice(0,60),err||"").run() }catch(e){}
  return Response.json({ok:!err,model,text,latency_ms:ms,usage:{chars_in,chars_out:text.length},rate:{used:used+1,limit:LIMIT,window_s:WINDOW},error:err||undefined},{headers:CORS})
 }

 if(u.pathname==="/api/quote"){
   const id=u.searchParams.get("id");
   const rows=id?(await db.prepare("SELECT * FROM quotes WHERE id=?").bind(id).all()).results||[]:(await db.prepare("SELECT client,service,units,revisions,urgency,client_type,currency,price_min,price_max,hours,delivery_days,ar,en,MAX(created_at) AS created_at,COUNT(*) AS dupes FROM quotes GROUP BY client,service,units,revisions,urgency,client_type,currency,price_min,price_max,hours,delivery_days,ar,en ORDER BY created_at DESC LIMIT 50").all()).results||[];
   return Response.json({count:rows.length,quotes:rows})
 }
 if(u.pathname==="/quotes"){
   const qs=(await db.prepare("SELECT client,service,units,revisions,urgency,client_type,currency,price_min,price_max,hours,delivery_days,ar,en,MAX(created_at) AS created_at,COUNT(*) AS dupes FROM quotes GROUP BY client,service,units,revisions,urgency,client_type,currency,price_min,price_max,hours,delivery_days,ar,en ORDER BY created_at DESC LIMIT 100").all()).results||[];
      const rowQ=(q)=>`<tr><td>${esc(q.client||"—")}</td><td>${esc(q.service)}</td><td>${q.units}</td><td>${q.price_min}–${q.price_max} ج.م</td><td>${q.delivery_days} يوم</td><td>${new Date(q.created_at).toISOString().slice(0,16).replace("T"," ")}${q.dupes>1?` <span class="tag">${q.dupes}×</span>`:""}</td></tr>`;
   const html=`<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>عروض السعر | استوديو</title>
<style>body{margin:0;background:#0f1512;color:#e8efe9;font:15px/1.7 system-ui,-apple-system,sans-serif}header{padding:20px 16px;border-bottom:1px solid #26332b}h1{margin:0;font-size:19px}.lead{color:#93a89a;font-size:13px;margin-top:4px}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:right;padding:8px 10px;border-bottom:1px solid #26332b}th{color:#e8efe9}td{color:#93a89a}a{color:#5fd08a}.warn{color:#e3b341;font-size:12.5px;margin:12px 16px}</style>
<header><h1>عروض الأسعار</h1><div class="lead">كل عرض سعر بيطلع من جدول أسعارك: الخدمة، الكمية، ومدة التسليم. النطاق بين أقل وأعلى سعر بعد الاستعجال والعميل الأجنبي والتعديلات والزيادة. · <a href="/">لوحة العمل</a> · <a href="/spec">المواصفات</a></div></header>
<table><tr><th>العميل</th><th>الخدمة</th><th>الكمية</th><th>النطاق</th><th>التسليم</th><th>وقت الإنشاء</th></tr>${qs.length?qs.map(rowQ).join(""):`<tr><td colspan="6">مفيش عروض لسه</td></tr>`}</table>
</html>`;
   return new Response(restyle(html,"/quotes"),{headers:{"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow"}})
 }
 if(u.pathname==="/api/promises"){
   const now=Date.now();
   const rows=(await db.prepare("SELECT * FROM promises ORDER BY due_at").all()).results||[];
   const all=rows.map(r=>pstat(r,now));
   return Response.json({count:all.length,open:all.filter(x=>x.state==="open").length,need_nudge:all.filter(x=>x.needs_nudge).length,promises:all})
 }
 if(u.pathname==="/promises"){
   const now=Date.now();
   const rows=(await db.prepare("SELECT * FROM promises ORDER BY (state='open') DESC, due_at").all()).results||[];
   const all=rows.map(r=>pstat(r,now));
   const tag=(x)=>{if(x.state==="done")return '<span class="tag ok">تم</span>';if(x.state==="dropped")return '<span class="tag">اتلغى</span>';if(x.overdue)return '<span class="tag warn">متأخر '+x.days_late+' يوم</span>';return '<span class="tag ok">باقي '+x.due_in+' يوم</span>'};
   const rowP=(x)=>`<tr><td>${esc(x.who)}</td><td>${esc(x.what)}</td><td>${tag(x)}</td><td>${x.nudges}</td><td>${new Date(x.due_at).toISOString().slice(0,10)}</td></tr>`;
   const html=`<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>مكتب المتابعة | استوديو</title>
<style>body{margin:0;background:#0f1512;color:#e8efe9;font:15px/1.7 system-ui,-apple-system,sans-serif}header{padding:20px 16px;border-bottom:1px solid #26332b}h1{margin:0;font-size:19px}.lead{color:#93a89a;font-size:13px;margin-top:4px}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:right;padding:8px 10px;border-bottom:1px solid #26332b}th{color:#e8efe9}td{color:#93a89a}a{color:#5fd08a}.tag{font-size:11px;padding:1px 8px;border-radius:20px;border:1px solid #26332b}.ok{color:#5fd08a}.warn{color:#e3b341}.note{margin:14px 16px;color:#93a89a;font-size:12.5px}</style>
<header><h1>مكتب المتابعة</h1><div class="lead">كل وعد متسجل: لمين، على إيه، وإمتى، وعدّى عليه كام تذكير. الوعد المتأخر بيظهر بالأحمر. · <a href="/">لوحة العمل</a> · <a href="/quotes">عروض السعر</a> · <a href="/spec">المواصفات</a></div></header>
<table><tr><th>اللي وعدته</th><th>الوعد</th><th>الحالة</th><th>تذكيرات</th><th>الموعد</th></tr>${all.length?all.map(rowP).join(""):`<tr><td colspan="5">مفيش وعود مسجّلة</td></tr>`}</table>
<div class="note">التذكير بيظهر أول ما الوعد يتأخر، وبيزيد كل يومين لحد ما يتقفل.</div>
</html>`;
   return new Response(restyle(html,"/promises"),{headers:{"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow"}})
 }
 if(u.pathname==="/api/deliverables"){
   const rows=(await db.prepare("SELECT * FROM deliverables ORDER BY created_at DESC LIMIT 100").all()).results||[];
   return Response.json({count:rows.length,deliverables:rows})
 }
 if(u.pathname==="/deliverables"){
   const rows=(await db.prepare("SELECT * FROM deliverables ORDER BY created_at DESC LIMIT 200").all()).results||[];
   const rowD=(d)=>`<tr><td>${esc(d.kind)}</td><td dir="rtl">${esc(d.ar||"—")}</td><td dir="ltr">${esc(d.en||"—")}</td><td>${esc(d.source)}</td></tr>`;
   const html=`<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>المخرجات | استوديو</title>
<style>body{margin:0;background:#0f1512;color:#e8efe9;font:15px/1.7 system-ui,-apple-system,sans-serif}header{padding:20px 16px;border-bottom:1px solid #26332b}h1{margin:0;font-size:19px}.lead{color:#93a89a;font-size:13px;margin-top:4px}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:right;padding:8px 10px;border-bottom:1px solid #26332b;vertical-align:top}th{color:#e8efe9}td{color:#93a89a}a{color:#5fd08a}.note{margin:14px 16px;color:#93a89a;font-size:12.5px}</style>
<header><h1>المخرجات</h1><div class="lead">كل مخرج بيتسجّل بنسختين: عربي وإنجليزي. · <a href="/">لوحة العمل</a> · <a href="/quotes">عروض السعر</a> · <a href="/spec">المواصفات</a></div></header>
<table><tr><th>النوع</th><th>عربي</th><th>English</th><th>مصدر الإنجليزية</th></tr>${rows.length?rows.map(rowD).join(""):`<tr><td colspan="4">مفيش مخرجات لسه</td></tr>`}</table>
<div class="note">كل مخرج بيتسجّل بنسختين عربي وإنجليزي، عشان يبقى جاهز للعميل المحلي والأجنبي من غير ترجمة تانية.</div>
</html>`;
   return new Response(restyle(html,"/deliverables"),{headers:{"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow"}})
 }
 if(u.pathname==="/api/room/live"){
  await sweepStale(db);
   const qq=async(sql)=>{try{return (await db.prepare(sql).all()).results||[]}catch(e){return []}};
   const org=await qq("SELECT id,name,level FROM org WHERE active=1");
   const desks=await qq("SELECT id,job_id,name,role,state,step,step_no,updated_at FROM desks");
   const jobs=(await qq("SELECT id,title,state,lane,created_at FROM jobs ORDER BY created_at DESC LIMIT 40")).filter(j=>!isTest(j.id)&&!isTest(j.title));
   const reviews=(await qq("SELECT job_id,verdict,ts FROM reviews ORDER BY ts DESC LIMIT 20")).filter(r=>!isTest(r.job_id));
   const jobById={}; jobs.forEach(j=>{jobById[j.id]=j});
   const mapped={}; desks.forEach(d=>{const k=mapDesk(d); if(k){(mapped[k]=mapped[k]||[]).push(d)}});
   const agents=org.map(o=>{
     const list=(mapped[o.id]||[]).slice().sort((a,b)=>(b.updated_at||0)-(a.updated_at||0));
     let state="idle",task=null,jid=null;
     if(list.length){const top=list[0],jb=jobById[top.job_id];state=top.state||"done";task=jb?jb.title:(top.step||null);jid=top.job_id||null}
     return {id:o.id,state:state,busy:/running|working|waiting/.test(state),perm:/blocked|failed/.test(state),task:task,jid:jid};
   });
   const focusJob=jobs.find(j=>j.state==="working")||jobs.find(j=>j.state==="blocked")||jobs[0]||null; let focus=null;
   if(focusJob){
     const rev=reviews.find(r=>r.job_id===focusJob.id);
     const dr=desks.find(d=>d.job_id===focusJob.id&&!/-(studio|rev|mgr)$/.test(String(d.id)));
     const syn=desks.find(d=>d.job_id===focusJob.id&&/-(studio|rev)$/.test(String(d.id)));
     let deskId=dr?(mapDesk(dr)||null):null;
     if(!deskId&&syn){const sid=String(syn.id);deskId=/-(rev)$/.test(sid)?"reviewer":"desk-design"}
     if(!deskId&&(focusJob.state==="done"||focusJob.state==="blocked"||focusJob.state==="failed"))deskId="reviewer";
     if(!deskId)deskId="manager";
     const doneAge=(focusJob.state==="done"&&rev)?(Date.now()-Number(rev.ts||0)):0;
     if(focusJob.state==="done"&&doneAge>90000)focus=null;
     else focus={id:focusJob.id,title:focusJob.title,state:focusJob.state,deskId:deskId,verdict:rev?rev.verdict:null,doneAt:rev?Number(rev.ts||0):null};
   }
   if(focus&&focus.state==="working"){const a=agents.find(x=>x.id===focus.deskId);if(a){a.state="working";a.busy=true;a.task=focus.title;a.jid=focus.id}}
   return Response.json({ok:true,ts:Date.now(),agents:agents,focus:focus,queued:jobs.filter(j=>j.state==="queued").length,blocked:jobs.filter(j=>j.state==="blocked").length},{headers:{"cache-control":"no-store"}})
 }
 if(u.pathname==="/api/office"){
   const qq=async(sql)=>{try{return (await db.prepare(sql).all()).results||[]}catch(e){return []}};
   const jobs=await qq("SELECT * FROM jobs ORDER BY created_at DESC LIMIT 20");
   const desks=await qq("SELECT * FROM desks ORDER BY step_no, name");
   const tasks=await qq("SELECT * FROM tasks ORDER BY rowid DESC LIMIT 300");
   const events=await qq("SELECT * FROM events ORDER BY ts DESC LIMIT 300");
   const reviews=await qq("SELECT * FROM reviews ORDER BY ts DESC LIMIT 60");
   const org=await qq("SELECT * FROM org ORDER BY level, name");
   const approvals=await qq("SELECT * FROM publish_approvals ORDER BY ts DESC LIMIT 20");
   const quotas=await qq("SELECT * FROM quotas");
   return Response.json({jobs,desks,tasks,events,reviews,org,approvals,quotas})
 }
 if(u.pathname==="/api/intake/pass"&&req.method==="POST"){ try{
   let j={}; try{j=await req.json()}catch(e){}
   const cur=(req.headers.get("x-intake-key")||"").trim();
   const seed=req.headers.get("x-seed-key")||"";
   const row=await db.prepare("SELECT v FROM settings WHERE k='intake_pass'").first();
   const seedOk=!!(env.SEED_KEY&&seed&&seed===env.SEED_KEY);
   const curOk=!!(row&&cur&&(await sha256hex(cur))===row.v);
   if(!seedOk&&!curOk)return Response.json({ok:false,error:"forbidden"},{status:403});
   const next=String(j.next||"").trim();
   if(next.length<4)return Response.json({ok:false,error:"short"},{status:400});
   await db.prepare("INSERT OR REPLACE INTO settings(k,v) VALUES('intake_pass',?)").bind(await sha256hex(next)).run();
   return Response.json({ok:true,changed:true})
 }catch(e){ return Response.json({ok:false,error:"pass_failed",detail:String((e&&e.stack)||e).slice(0,400)},{status:500}) } }
 if(u.pathname==="/api/media/fetch"&&req.method==="POST"){
  {const row=await db.prepare("SELECT v FROM settings WHERE k='intake_pass'").first();
   if(!row)return Response.json({ok:false,error:"not_configured"},{status:503});
   const mkey=(req.headers.get("x-intake-key")||"").trim();
   if(!mkey||(await sha256hex(mkey))!==row.v){
     if(!(await planAuth(db,req)))return Response.json({ok:false,error:"forbidden"},{status:403});
   }
   let mj={}; try{mj=await req.json()}catch(e){ return Response.json({ok:false,error:"bad_json"},{status:400}) }
   const raw=String(mj.url||"").trim();
   let target=null;
   try{ target=new URL(raw) }catch(e){ return Response.json({ok:false,error:"bad_url"},{status:400}) }
   if(!/^https?:$/.test(target.protocol))return Response.json({ok:false,error:"bad_scheme"},{status:400});
   if(/^(localhost|127\.|0\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|\[?::1)/i.test(target.hostname))return Response.json({ok:false,error:"private_host"},{status:400});
   const MAXM=25*1024*1024;
   const UA="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36";
   const MEDIA_RE=/\.(mp4|m4v|webm|mov|mkv|mp3|m4a|aac|wav|ogg|oga|opus|flac|jpg|jpeg|png|webp|gif)(\?|#|$)/i;
   const abs=(u,base)=>{try{return new URL(u,base).toString()}catch(e){return ""}};
   const grab=async(u)=>{const c=new AbortController();const t=setTimeout(()=>c.abort(),30000);try{return await fetch(u,{redirect:"follow",headers:{"user-agent":UA,"accept":"*/*","accept-language":"en,ar"},signal:c.signal})}finally{clearTimeout(t)}};
   const readCapped=async(res)=>{const cl=Number(res.headers.get("content-length")||0);if(cl&&cl>MAXM)throw new Error("too_big");const rd=res.body&&res.body.getReader?res.body.getReader():null;if(!rd){const b=new Uint8Array(await res.arrayBuffer());if(b.length>MAXM)throw new Error("too_big");return b}const parts=[];let total=0;while(true){const r=await rd.read();if(r.done)break;total+=r.value.length;if(total>MAXM){try{rd.cancel()}catch(e){}throw new Error("too_big")}parts.push(r.value)}const out=new Uint8Array(total);let off=0;for(const p2 of parts){out.set(p2,off);off+=p2.length}return out};
   const traced=[];
   let finalUrl=target.toString();
   let res=null, ct="";
   let rcAll=[], pickVia="";
   try{
     res=await grab(finalUrl); ct=String(res.headers.get("content-type")||"").toLowerCase();
     traced.push({step:"direct",url:finalUrl,status:res.status,type:ct});
   }catch(e){ traced.push({step:"direct",url:finalUrl,error:String(e).slice(0,80)}) }
   if(res&&res.ok&&/text\/html/.test(ct)){
     let html=""; try{html=(await res.text()).slice(0,400000)}catch(e){}
     const cands=[];
     const push=(u)=>{const a=abs(String(u||"").trim(),finalUrl);if(a&&/^https?:/i.test(a)&&!cands.includes(a))cands.push(a)};
     let m;
     const ogv=/<meta[^>]+property=["']og:video(?::secure_url|:url)?["'][^>]+content=["']([^"']+)["']/gi; while((m=ogv.exec(html)))push(m[1]);
     const ogv2=/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:video(?::secure_url|:url)?["']/gi; while((m=ogv2.exec(html)))push(m[1]);
     const vs=/<(?:video|audio)[^>]+src=["']([^"']+)["']/gi; while((m=vs.exec(html)))push(m[1]);
     const so=/<source[^>]+src=["']([^"']+)["']/gi; while((m=so.exec(html)))push(m[1]);
     const an=/<a[^>]+href=["']([^"']+\.(?:mp4|webm|mov|mkv|mp3|m4a|aac|wav|ogg|opus))["']/gi; while((m=an.exec(html)))push(m[1]);
     const media=cands.filter(x=>MEDIA_RE.test(x));
     traced.push({step:"page",candidates:cands.length,media:media.length,first:media.slice(0,3)});
     let got=null;
     for(const cand of media.slice(0,3)){
       try{
         const r2=await grab(cand); const c2=String(r2.headers.get("content-type")||"").toLowerCase();
         traced.push({step:"candidate",url:cand,status:r2.status,type:c2});
         if(r2.ok&&! /text\/html/.test(c2)){res=r2;ct=c2;finalUrl=cand;got=cand;break}
       }catch(e){traced.push({step:"candidate",url:cand,error:String(e).slice(0,60)})}
     }
     if(!got){res=null;ct=""}
   }
   if(!res||!res.ok){
     rcAll=await resolveMedia(raw,UA,traced);
     const part=String(mj.part||"auto").toLowerCase();
     let rc=rcAll;
     if(part==="audio")rc=rcAll.filter(c=>/^clipto-audio/.test(String(c.via||"")));
     else if(part==="video")rc=rcAll.filter(c=>/^(clipto-muxed|clipto-video)/.test(String(c.via||"")));
     let nt=0;
     for(const cd of rc){
       if(++nt>4)break;
       if(cd.bytes&&cd.bytes>MAXM){traced.push({step:"resolved",via:cd.via,skip:"too_big",bytes:cd.bytes});continue}
       if(cd.bytes&&cd.bytes>5*1024*1024&&part!=="audio")return Response.json({ok:false,error:"video_too_big",bytes:cd.bytes,limit:5*1024*1024,via:cd.via,hint:"الفيديو أكبر من ٥ ميجا، مش هينفع من المكتب. محتاج مسار المتصفح.",traced:traced},{status:413,headers:{"cache-control":"no-store"}});
       try{
         const r3=await grab(cd.url); const c3=String(r3.headers.get("content-type")||"").toLowerCase();
         traced.push({step:"resolved",via:cd.via,status:r3.status,type:c3,len:Number(r3.headers.get("content-length")||0)||0});
         if(r3.ok&&! /text\/html/.test(c3)){res=r3;ct=c3;finalUrl=cd.url;pickVia=String(cd.via||"");break}
       }catch(e){traced.push({step:"resolved",via:cd.via,error:String(e).slice(0,60)})}
     }
     if(!res)return Response.json({ok:false,error:"resolver_failed",traced:traced},{status:502,headers:{"cache-control":"no-store"}});
   }
   if(!res)return Response.json({ok:false,error:"unreachable",traced:traced},{status:502,headers:{"cache-control":"no-store"}});
   if(!res.ok)return Response.json({ok:false,error:"http_"+res.status,traced:traced},{status:502,headers:{"cache-control":"no-store"}});
   if(/text\/html/.test(ct))return Response.json({ok:false,error:"html_not_media",traced:traced},{status:422,headers:{"cache-control":"no-store"}});
   let bytes;
   try{bytes=await readCapped(res)}catch(e){return Response.json({ok:false,error:String(e.message||e)==="too_big"?"too_big":"read_failed",limit:MAXM,traced:traced},{status:413,headers:{"cache-control":"no-store"}})}
   const mime=ct.split(";")[0].trim()||"application/octet-stream";
   let fname="";
   const cd=String(res.headers.get("content-disposition")||"");
   const cdm=/filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(cd);
   if(cdm){try{fname=decodeURIComponent(cdm[1])}catch(e){fname=cdm[1]}}
   if(!fname){try{fname=decodeURIComponent(new URL(finalUrl).pathname.split("/").filter(Boolean).pop()||"")}catch(e){}}
   fname=String(fname||"media").replace(/[^\w.\-() \u0600-\u06FF]/g,"_").slice(0,80);
   if(!/\.[a-z0-9]{2,5}$/i.test(fname)){
     const ext=(mime.split("/")[1]||"bin").replace(/^x-|^vnd\./,"").replace(/[^a-z0-9]/g,"").slice(0,5);
     fname+="."+ext;
   }
   let b64=""; const CH2=32768;
   for(let i=0;i<bytes.length;i+=CH2){b64+=String.fromCharCode.apply(null,bytes.subarray(i,i+CH2))}
   b64=btoa(b64);
   const mid="dl-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,6);
   const jid="job-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,6);
   const nch=Math.ceil(b64.length/900000)||1;
   const host=(()=>{try{return new URL(finalUrl).hostname}catch(e){return ""}})();
   const title=("تنزيل ملف من "+host+" — "+fname).slice(0,80);
   try{
     await db.prepare("INSERT OR REPLACE INTO media(id,mime,bytes,chunks,created_at) VALUES(?,?,?,?,?)").bind(mid,mime,bytes.length,nch,Date.now()).run();
     await db.prepare("DELETE FROM media_chunks WHERE id=?").bind(mid).run();
     for(let i=0;i<nch;i++)await db.prepare("INSERT INTO media_chunks(id,seq,data) VALUES(?,?,?)").bind(mid,i,b64.slice(i*900000,(i+1)*900000)).run();
     await db.prepare("INSERT OR REPLACE INTO jobs(id,title,brief,state,created_at,lane) VALUES(?,?,?,?,?,?)").bind(jid,title,"تنزيل ملف من رابط: "+finalUrl,"done",Date.now(),"local").run();
     await db.prepare("INSERT OR REPLACE INTO desks(id,job_id,name,role,step,step_no,steps_total,state,started_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?)").bind(jid+"-dl",jid,"مكتب الوسائط","بينزّل ملف من رابط ويسلّمه","الملف اتنزّل",1,1,"done",Date.now(),Date.now()).run();
     await db.prepare("INSERT OR REPLACE INTO artifacts(id,job_id,name,mime,bytes,media_id,state,created_at) VALUES(?,?,?,?,?,?,?,?)").bind("art-"+mid,jid,fname,mime,bytes.length,mid,"live",Date.now()).run();
     await db.prepare("INSERT INTO reviews(id,job_id,task_id,verdict,round,max_rounds,notes,ts) VALUES(?,?,?,?,?,?,?,?)").bind(jid+"-r1",jid,jid+"-dl","CONTINUE",1,1,"الملف اتنزّل واتحفظ",Date.now()).run();
   }catch(e){return Response.json({ok:false,error:"store_failed",detail:String((e&&e.message)||e).slice(0,200)},{status:500})}
   const splitFlag=/^clipto-video/.test(pickVia);
   const audCand=rcAll.find(c=>/^clipto-audio/.test(String(c.via||""))&&(!c.bytes||c.bytes<=MAXM));
   return Response.json({ok:true,job_id:jid,media_id:mid,url:"/media/"+mid,download:"/media/"+mid+"?download=1",name:fname,mime:mime,bytes:bytes.length,via:pickVia,split:splitFlag,part:String(mj.part||"auto"),audio_hint:splitFlag&&audCand?{bytes:audCand.bytes||0,via:audCand.via,how:"اطلب نفس الرابط بـ part=audio"}:null,source:raw,final_url:finalUrl,traced:traced},{headers:{"cache-control":"no-store"}});
  }
 }
 if(u.pathname==="/api/intake/upload"&&req.method==="POST"){
   const row=await db.prepare("SELECT v FROM settings WHERE k='intake_pass'").first();
   if(!row)return Response.json({ok:false,error:"not_configured"},{status:503});
   const ukey=(req.headers.get("x-intake-key")||"").trim();
   if(!ukey||(await sha256hex(ukey))!==row.v){
     if(!(await planAuth(db,req)))return Response.json({ok:false,error:"forbidden"},{status:403});
   }
   let uj={}; try{uj=await req.json()}catch(e){ return Response.json({ok:false,error:"bad_json"},{status:400}) }
   const uname=String(uj.name||"file").replace(/[^\w.\-() \u0600-\u06FF]/g,"_").slice(0,80)||"file";
   const utype=String(uj.type||"").toLowerCase().split(";")[0].trim();
   const ub64=String(uj.b64||"").replace(/^data:[^;]+;base64,/,"").replace(/[^A-Za-z0-9+/=]/g,"");
   if(!ub64)return Response.json({ok:false,error:"no_file"},{status:400});
   const ubytes=Math.floor(ub64.length*3/4);
   if(ubytes>2097152)return Response.json({ok:false,error:"too_big",limit:2097152,bytes:ubytes},{status:413});
   const UOK={"application/pdf":1,"image/png":1,"image/jpeg":1,"image/webp":1,"text/plain":1,"text/csv":1,"text/markdown":1,"application/vnd.openxmlformats-officedocument.wordprocessingml.document":1,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet":1};
   if(!UOK[utype])return Response.json({ok:false,error:"bad_type",type:utype},{status:415});
   const umid="up-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,6);
   const uchunks=Math.ceil(ub64.length/900000)||1;
   try{
     await db.prepare("INSERT OR REPLACE INTO media(id,mime,bytes,chunks,created_at) VALUES(?,?,?,?,?)").bind(umid,utype,ubytes,uchunks,Date.now()).run();
     await db.prepare("DELETE FROM media_chunks WHERE id=?").bind(umid).run();
     for(let i=0;i<uchunks;i++)await db.prepare("INSERT INTO media_chunks(id,seq,data) VALUES(?,?,?)").bind(umid,i,ub64.slice(i*900000,(i+1)*900000)).run();
     await db.prepare("INSERT OR REPLACE INTO artifacts(id,job_id,name,mime,bytes,media_id,state,created_at) VALUES(?,?,?,?,?,?,?,?)").bind("art-"+umid,"",uname,utype,ubytes,umid,"upload",Date.now()).run();
     return Response.json({ok:true,media_id:umid,name:uname,bytes:ubytes,type:utype,limit:2097152},{headers:{"cache-control":"no-store"}});
   }catch(e){ return Response.json({ok:false,error:"store_failed",detail:String((e&&e.message)||e).slice(0,200)},{status:500}) }
 }
 if(u.pathname==="/api/plan/pending"&&req.method==="GET"){
   if(!(await planAuth(db,req)))return Response.json({ok:false,error:"forbidden"},{status:403});
   const r=await db.prepare("SELECT * FROM plans WHERE state IN ('asking','planned') AND created_at>? ORDER BY created_at DESC LIMIT 1").bind(Date.now()-86400000).first();
   if(!r)return Response.json({ok:true,plan:null},{headers:{"cache-control":"no-store"}});
   let qs=[],st=[];try{qs=JSON.parse(r.questions||"[]")}catch(e){};try{st=JSON.parse(r.steps||"[]")}catch(e){}
   return Response.json({ok:true,plan:{id:r.id,state:r.state,questions:qs,steps:st,result:r.result||"",brief:String(r.brief||"").slice(0,300)}},{headers:{"cache-control":"no-store"}});
 }
 if(u.pathname==="/api/plan/answers"&&req.method==="POST"){
   if(!(await planAuth(db,req)))return Response.json({ok:false,error:"forbidden"},{status:403});
   let j={};try{j=await req.json()}catch(e){return Response.json({ok:false,error:"bad_json"},{status:400})}
   const pid=String(j.plan_id||"").trim();
   const p=await db.prepare("SELECT * FROM plans WHERE id=?").bind(pid).first();
   if(!p)return Response.json({ok:false,error:"no_plan"},{status:404});
   const answers=Array.isArray(j.answers)?j.answers.map(x=>String(x||"").slice(0,800)):[];
   const pl=await planFromAnswers(env,db,p,answers);
   const steps=pl.steps.length?pl.steps:[{n:1,desk:"desk-write",deliver:("تنفيذ الطلب: "+String(p.brief||"").slice(0,110)+" — "+answers.filter(Boolean).join(" / ")).slice(0,240)}];
   await db.prepare("UPDATE plans SET state=?,answers=?,steps=?,result=? WHERE id=?").bind("planned",JSON.stringify(answers),JSON.stringify(steps),pl.result||p.result||"",pid).run();
   return Response.json({ok:true,plan_id:pid,state:"planned",steps:steps,result:pl.result||p.result||""},{headers:{"cache-control":"no-store"}});
 }
 if(u.pathname==="/api/plan/approve"&&req.method==="POST"){
   if(!(await planAuth(db,req)))return Response.json({ok:false,error:"forbidden"},{status:403});
   let j={};try{j=await req.json()}catch(e){return Response.json({ok:false,error:"bad_json"},{status:400})}
   const pid=String(j.plan_id||"").trim();
   const p=await db.prepare("SELECT * FROM plans WHERE id=?").bind(pid).first();
   if(!p)return Response.json({ok:false,error:"no_plan"},{status:404});
   let steps=[];try{steps=JSON.parse(p.steps||"[]")}catch(e){}
   const txt=String(j.steps_text||"").trim();
   if(txt){
     steps=txt.split("\n").map(x=>x.replace(/^\s*\d+[).\-]?\s*/,"").trim()).filter(Boolean).slice(0,6).map((line,i)=>{const parts=line.split("—");return{n:i+1,desk:String(parts[0]||"desk-write").trim()||"desk-write",deliver:String(parts[1]||line).trim()}});
   }
   if(!steps.length)steps=[{n:1,desk:"desk-write",deliver:"تنفيذ الطلب زي ما هو مكتوب"}];
   const briefFull=String(p.brief||"")+planBlockText(steps,p.result||"");
   const res=await intakeRun(env,db,briefFull,String(p.brief||""),steps);
   await db.prepare("UPDATE plans SET state='approved',job_id=?,steps=?,approved_at=? WHERE id=?").bind(String((res&&res.job_id)||""),JSON.stringify(steps),Date.now(),pid).run();
   if(p.file_media&&res&&res.job_id){try{await db.prepare("UPDATE artifacts SET job_id=? WHERE media_id=? AND state='upload'").bind(res.job_id,String(p.file_media)).run()}catch(e){}}
   if(res&&res.job_id){try{await db.prepare("UPDATE jobs SET lane='local' WHERE id=?").bind(res.job_id).run()}catch(e){}}
   return Response.json(Object.assign({},res,{plan_id:pid,approved:true}),{headers:{"cache-control":"no-store"}});
 }
 if(u.pathname==="/api/intake"&&req.method==="POST"){
   const row=await db.prepare("SELECT v FROM settings WHERE k='intake_pass'").first();
   if(!row)return Response.json({ok:false,error:"not_configured"},{status:503});
   const key=(req.headers.get("x-intake-key")||"").trim();
   if(!key||(await sha256hex(key))!==row.v){
     if(!(await planAuth(db,req)))return Response.json({ok:false,error:"forbidden"},{status:403});
   }
   let j={}; try{j=await req.json()}catch(e){ return Response.json({ok:false,error:"bad_json"},{status:400}) }
   const brief=String(j.brief||"").trim();
   if(brief.length<10)return Response.json({ok:false,error:"too_short"},{status:400});
   if(j.file&&j.file.media_id){
     const fm=await db.prepare("SELECT id FROM media WHERE id=?").bind(String(j.file.media_id)).first();
     if(!fm)return Response.json({ok:false,error:"file_missing"},{status:400});
   }
   const lane=String(j.lane||"local").toLowerCase();
   if(lane==="studio"){
     if(brief.length>20000)return Response.json({ok:false,error:"too_long"},{status:400});
     const since=Date.now()-86400000;
     const n=(await db.prepare("SELECT COUNT(*) AS n FROM jobs WHERE lane='studio' AND created_at>?").bind(since).first()).n||0;
     if(n>=STUDIO_DAILY)return Response.json({ok:false,error:"daily_limit",limit:STUDIO_DAILY},{status:429});
     const jid="job-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,6);
     let title=cleanTxt(brief).replace(/\s+/g," ");
     if(title.length>72){ title=title.slice(0,72); const sp=title.lastIndexOf(" "); if(sp>30)title=title.slice(0,sp); title+="…" }
     await db.prepare("INSERT INTO jobs(id,title,brief,state,created_at,lane) VALUES(?,?,?,?,?,?)").bind(jid,title,brief,"queued",Date.now(),"studio").run();
     await db.prepare("INSERT INTO desks(id,job_id,name,role,step,step_no,steps_total,state,started_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?)")
       .bind(jid+"-mgr",jid,"المدير","يوزّع المهمة على المكاتب","مستنية الاستوديو",0,3,"waiting",Date.now(),Date.now()).run();
     await db.prepare("INSERT INTO events(id,job_id,desk_id,ts,kind,text) VALUES(?,?,?,?,?,?)")
       .bind("ev-"+Date.now().toString(36)+"-"+Math.random().toString(36).slice(2,7),jid,jid+"-mgr",Date.now(),"intake","وصلت مهمة للاستوديو: "+title).run();
     if(j.file&&j.file.media_id){
      const fm=await db.prepare("SELECT id FROM media WHERE id=?").bind(String(j.file.media_id)).first();
      if(!fm){try{await db.prepare("DELETE FROM jobs WHERE id=?").bind(jid).run()}catch(e){};return Response.json({ok:false,error:"file_missing"},{status:400})}
      try{await db.prepare("UPDATE artifacts SET job_id=? WHERE media_id=? AND state='upload'").bind(jid,String(j.file.media_id)).run()}catch(e){}
    }
     return Response.json({ok:true,job_id:jid,state:"queued",lane:"studio",title,queued:true},{headers:{"cache-control":"no-store"}})
   }
   try{await drainReviewWaits(env,db,1)}catch(e){}
   if(brief.length>INTAKE_MAX_CHARS)return Response.json({ok:false,error:"too_long"},{status:400});
   await sweepStale(db);
   let brief2=brief;
   const fname=(j.file&&j.file.name)?String(j.file.name).slice(0,80):"";
   if(j.file&&j.file.media_id&&fname)brief2=brief+"\n\n[مرفق من صاحب المكتب: "+fname+" — الملف محفوظ في أرشيف المكتب تحت المهمة دي، وتقدر تفتحه من هناك]";
   if(j.file&&j.file.media_id){
     try{
       const fm=await db.prepare("SELECT mime,bytes FROM media WHERE id=?").bind(String(j.file.media_id)).first();
       if(fm&&/^image\//.test(String(fm.mime||""))&&(fm.bytes||0)<=2097152){
         const cr=(await db.prepare("SELECT data FROM media_chunks WHERE id=? ORDER BY seq").bind(String(j.file.media_id)).all()).results||[];
         const b64=cr.map(x=>String(x.data||"")).join("");
         if(b64){
           const bin=atob(b64); const arr=new Uint8Array(bin.length);
           for(let i=0;i<bin.length;i++)arr[i]=bin.charCodeAt(i);
           const vr=await Promise.race([
             env.AI.run("@cf/meta/llama-3.2-11b-vision-instruct",{image:Array.from(arr),prompt:"Describe this image in 60 words in English: the subject, the colours, the layout, and any text you can read. Plain prose, no preamble.",max_tokens:220}),
             new Promise((_,rj)=>setTimeout(()=>rj(new Error("vision_timeout")),25000))
           ]);
           const vd=String((vr&&(vr.response||vr.description))||"").replace(/\s+/g," ").trim().slice(0,700);
           if(vd)brief2=brief2+"\n\n[وصف الملف المرفق من موديل الرؤية، بالإنجليزي: "+vd+"]";
         }
       } else if(fm&&(fm.bytes||0)<=2097152){
         const cr=(await db.prepare("SELECT data FROM media_chunks WHERE id=? ORDER BY seq").bind(String(j.file.media_id)).all()).results||[];
         const b64=cr.map(x=>String(x.data||"")).join("");
         if(b64){
           const bin=atob(b64); const arr=new Uint8Array(bin.length);
           for(let i2=0;i2<bin.length;i2++)arr[i2]=bin.charCodeAt(i2);
           const ex=await extractDocText(arr,fm.mime,fname);
           if(ex.text)brief2=brief2+"\n\n[نص الملف المرفق "+fname+":\n"+ex.text+"\n— آخر النص]";
           else brief2=brief2+"\n\n[المكتب مش قادر يقرا الملف المرفق "+fname+": "+ex.why+". الملف محفوظ في الأرشيف، بس متبنيش على محتواه ومتقولش إنك قريته، واطلب من صاحب المكتب النص لو محتاجه.]";
         }
       } else if(fm){
         brief2=brief2+"\n\n[الملف المرفق "+fname+" أكبر من الحد، فمتقراش.]";
       }
     }catch(e){brief2=brief2+"\n\n[حصل خطأ وإحنا بنقرا الملف المرفق "+fname+"، فمتبنيش على محتواه.]"}
   }
   const pl=await planCreate(env,db,brief,brief2,(j.file&&j.file.media_id)?String(j.file.media_id):"");
   if(pl&&pl.state==="asking"&&pl.questions.length)return Response.json({ok:true,plan_id:pl.id,state:"asking",questions:pl.questions},{headers:{"cache-control":"no-store"}});
   if(pl&&pl.state==="planned")return Response.json({ok:true,plan_id:pl.id,state:"planned",steps:pl.steps,result:pl.result,title:pl.title},{headers:{"cache-control":"no-store"}});
   const res=await intakeRun(env,db,brief2,brief);
   if(j.file&&j.file.media_id&&res&&res.job_id){try{await db.prepare("UPDATE artifacts SET job_id=? WHERE media_id=? AND state='upload'").bind(res.job_id,String(j.file.media_id)).run()}catch(e){}}
   try{ await db.prepare("UPDATE jobs SET lane='local' WHERE id=?").bind(res.job_id).run() }catch(e){}
   return Response.json(res,{headers:{"cache-control":"no-store"}})
 }
 if(u.pathname==="/room"||u.pathname==="/")return new Response(await roomPage(db),{headers:{"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow"}})
 if(u.pathname==="/waiting"){try{await drainReviewWaits(env,db,2)}catch(e){}return new Response(await waitingPage(db),{headers:{"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow"}})}
 if(u.pathname==="/team")return new Response(await teamPage(db),{headers:{"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow"}})
 if(u.pathname==="/deliveries"){
   const rows=(await db.prepare("SELECT j.id AS id,j.title AS title,j.state AS state,j.created_at AS created_at,(SELECT name FROM desks WHERE job_id=j.id AND step_no=1 LIMIT 1) AS desk,(SELECT verdict FROM reviews WHERE job_id=j.id ORDER BY ts DESC LIMIT 1) AS verdict,(SELECT notes FROM reviews WHERE job_id=j.id ORDER BY ts DESC LIMIT 1) AS notes,(SELECT media_id FROM artifacts WHERE job_id=j.id AND state='live' ORDER BY created_at DESC LIMIT 1) AS media_id,(SELECT name FROM artifacts WHERE job_id=j.id AND state='live' ORDER BY created_at DESC LIMIT 1) AS file_name,(SELECT bytes FROM artifacts WHERE job_id=j.id AND state='live' ORDER BY created_at DESC LIMIT 1) AS bytes FROM jobs j WHERE j.state='done' AND EXISTS (SELECT 1 FROM artifacts a WHERE a.job_id=j.id AND a.state='live') ORDER BY j.created_at DESC LIMIT 100").all()).results||[];
   const cms=await db.prepare("SELECT job_id,quote,issue,reply,state FROM comments ORDER BY ts ASC LIMIT 400").all().catch(()=>({results:[]}));
   const cmsBy={};for(const c of (cms.results||[])){(cmsBy[c.job_id]=cmsBy[c.job_id]||[]).push(c)}
   const rowX=(x)=>{const cs=cmsBy[x.id]||[];const cHtml=cs.length?('<div style="margin-top:6px;font-size:12.5px">'+cs.map((c,i)=>'<div style="margin:4px 0"><b>'+(i+1)+'.</b> «'+esc(String(c.quote||"").slice(0,90))+'» — '+esc(c.issue||"")+'<div style="color:#8B857C;margin-inline-start:12px">رد المكتب: '+(c.reply?esc(c.reply):"لسه مفيش رد")+'</div></div>').join("")+'</div>'):"";return `<tr><td data-l="المهمة">${esc(x.title)}</td><td data-l="المكتب">${esc(x.desk||"—")}</td><td data-l="التاريخ">${offDate(x.created_at)}</td><td data-l="الملف">${x.media_id?`<a href="/media/${esc(x.media_id)}" target="_blank">افتح</a> · <a href="/media/${esc(x.media_id)}?download=1">نزّل</a>`:"—"}</td><td data-l="المراجع">${x.verdict?(x.verdict==="STOP"?"رفض":"موافقة"):"—"}${cs.length?(' · تعليقات '+cs.length):""}${cHtml}</td></tr>`};
   const html=`<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>التسليمات | المكتب</title>
<style>table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:right;padding:9px 10px;border-bottom:1px solid var(--line)}th{color:var(--ink)}td{color:var(--dim)}</style>
<header><h1>التسليمات</h1><div class="lead">كل مهمة خلصت واتوقّعت، وملفها جاهز تفتحه أو تنزّله. · ${offDate(Date.now())}</div></header>
<div class="wrap">
<table class="rt"><tr><th>المهمة</th><th>المكتب اللي نفّذ</th><th>التاريخ</th><th>الملف</th><th>المراجع</th></tr>${rows.length?rows.map(rowX).join(""):`<tr><td class="empty" colspan="5">مفيش تسليمات لسه.<br>أول مهمة تتبعت من المكتب وتتوقّع، هتلاقي ملفها هنا جاهز تفتحه أو تنزّله.</td></tr>`}</table>
<div class="note">اللي بيظهر هنا هو اللي المراجع المستقل وقّع عليه بس. أي مهمة اتوقفت بتظهر في سجل الشغل على المكتب بحالة متوقفة، ومش بتتحسب تسليم.</div>
</div>`;
   return new Response(restyle(html,"/deliveries","التسليمات","كل مهمة خلصت واتوقّعت، وملفها جاهز تفتحه أو تنزّله.").replace('<div class="brand">استوديو</div>','<div class="brand">المكتب</div>'),{headers:{"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow"}})
 }
 if(u.pathname==="/api/job/delete"&&req.method==="POST"){
   {const sk=(req.headers.get("x-seed-key")||""); const ik=(req.headers.get("x-intake-key")||"").trim();
    let okd=!!(env.SEED_KEY&&sk&&sk===env.SEED_KEY);
    if(!okd&&ik){ const rp=await db.prepare("SELECT v FROM settings WHERE k='intake_pass'").first(); okd=!!(rp&&(await sha256hex(ik))===rp.v); }
    if(!okd)return Response.json({ok:false,error:"forbidden"},{status:403});}
   let j={}; try{j=await req.json()}catch(e){}
   const jid=String(j.job_id||"").trim();
   if(!jid)return Response.json({ok:false,error:"no_job"},{status:400});
   const arts=(await db.prepare("SELECT media_id FROM artifacts WHERE job_id=?").bind(jid).all()).results||[];
   for(const a of arts){ if(a.media_id){ await db.prepare("DELETE FROM media_chunks WHERE id=?").bind(a.media_id).run(); await db.prepare("DELETE FROM media WHERE id=?").bind(a.media_id).run(); } }
   await db.prepare("DELETE FROM artifacts WHERE job_id=?").bind(jid).run();
   await db.prepare("DELETE FROM deliverables WHERE job_id=?").bind(jid).run();
   await db.prepare("DELETE FROM reviews WHERE job_id=?").bind(jid).run();
   await db.prepare("DELETE FROM desks WHERE job_id=?").bind(jid).run();
   await db.prepare("DELETE FROM events WHERE job_id=?").bind(jid).run();
   await db.prepare("DELETE FROM tasks WHERE job_id=?").bind(jid).run();
   await db.prepare("DELETE FROM settings WHERE k=?").bind("srcs:"+jid).run();
   await db.prepare("DELETE FROM jobs WHERE id=?").bind(jid).run();
   return Response.json({ok:true,deleted:jid,artifacts:arts.length})
 }
 if(u.pathname==="/api/job/view"){
   const id=(u.searchParams.get("id")||"").trim();
   const job=await db.prepare("SELECT id,title,state FROM jobs WHERE id=?").bind(id).first();
   if(!job)return Response.json({ok:false,error:"no_job"},{status:404});
   const art=await db.prepare("SELECT * FROM artifacts WHERE job_id=? AND state='live' ORDER BY created_at DESC LIMIT 1").bind(id).first();
   let text="";
   if(art&&art.media_id){
     const ch=(await db.prepare("SELECT data FROM media_chunks WHERE id=? ORDER BY seq").bind(art.media_id).all()).results||[];
     const b64=ch.map(c=>c.data).join("");
     try{ text=new TextDecoder().decode(Uint8Array.from(atob(b64),c=>c.charCodeAt(0))) }catch(e){}
   }
   const rev=await db.prepare("SELECT verdict,notes FROM reviews WHERE job_id=? ORDER BY ts DESC LIMIT 1").bind(id).first();
   return Response.json({ok:true,job,verdict:rev?rev.verdict:null,notes:rev?rev.notes:"",text,file:art?("/media/"+art.media_id):null},{headers:{"cache-control":"no-store"}})
 }
 if(u.pathname==="/api/llm/last"){
   if(!(env.SEED_KEY&&(req.headers.get("x-seed-key")||"")===env.SEED_KEY))return Response.json({ok:false},{status:403});
   const rows=(await db.prepare("SELECT ts,model,ok,latency_ms,chars_out,err FROM llm_usage ORDER BY ts DESC LIMIT 12").all()).results||[];
   return Response.json({ok:true,keys:{gemini:!!env.GEMINI_KEY,groq:!!env.GROQ_KEY,openrouter:!!env.OPENROUTER_KEY},rows},{headers:{"cache-control":"no-store"}})
 }
 if(u.pathname==="/api/facts"){
   const rows=(await db.prepare("SELECT fkey,scope,value,source,confidence,updated_at FROM facts ORDER BY updated_at DESC").all()).results||[];
   return Response.json({count:rows.length,facts:rows})
 }
 if(u.pathname==="/api/eval"){
   const job=u.searchParams.get("job");
   const rows=job?(await db.prepare("SELECT * FROM evaluations WHERE job_id=? ORDER BY ts DESC").bind(job).all()).results||[]:(await db.prepare("SELECT * FROM evaluations ORDER BY ts DESC LIMIT 200").all()).results||[];
   const agg=(await db.prepare("SELECT criterion,AVG(score) AS avg_score,COUNT(*) AS n FROM evaluations GROUP BY criterion ORDER BY criterion").all()).results||[];
   return Response.json({count:rows.length,by_criterion:agg,evaluations:rows})
 }
 if(u.pathname==="/archive"){
   const arts=(await db.prepare("SELECT * FROM artifacts ORDER BY created_at DESC LIMIT 200").all()).results||[];
   const rowA=(a)=>{const kb=(a.bytes||0)/1024;const when=new Date(a.created_at||Date.now()).toISOString().slice(0,10);
     const jobLbl=(j)=>(!j||/test|housekeep|probe|tmp/i.test(j))?"—":esc(j);
     const whoLbl=(d)=>(!d?"":(/housekeep/i.test(d)?"الصيانة":esc(d)));
     if(a.state==="deleted")return `<tr><td data-l="الملف">${esc(a.name)}</td><td data-l="المهمة">${jobLbl(a.job_id)}</td><td data-l="الحجم">${kb.toFixed(0)} ك.ب</td><td data-l="الحالة"><span class="tag warn">محذوف</span> ${whoLbl(a.deleted_by)} · ${when}</td></tr>`;
     return `<tr><td data-l="الملف">${esc(a.name)}</td><td data-l="المهمة">${jobLbl(a.job_id)}</td><td data-l="الحجم">${kb.toFixed(0)} ك.ب</td><td data-l="الحالة"><span class="tag ok">محفوظ</span> ${a.media_id?`<a href="/media/${esc(a.media_id)}">افتح الملف</a>`:""} · ${when}</td></tr>`}
   const html=`<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>الأرشيف | استوديو</title>
<style>body{margin:0;background:#0f1512;color:#e8efe9;font:15px/1.7 system-ui,-apple-system,sans-serif}header{padding:20px 16px;border-bottom:1px solid #26332b}h1{margin:0;font-size:19px}.lead{color:#93a89a;font-size:13px;margin-top:4px}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:right;padding:8px 10px;border-bottom:1px solid #26332b;vertical-align:top}th{color:#e8efe9}td{color:#93a89a}a{color:#5fd08a}.tag{font-size:11px;padding:1px 8px;border-radius:20px;border:1px solid #26332b}.ok{color:#5fd08a}.warn{color:#e3b341}.note{margin:14px 16px;color:#93a89a;font-size:12.5px}</style>
<header><h1>الأرشيف</h1><div class="lead">كل ملف مسجّل، وحجمه، وحالته. الحذف مش بيمسح الأثر: بيسيب سطر بمين حذف وإمتى. · <a href="/">لوحة العمل</a> · <a href="/spec">المواصفات</a></div></header>
<table class="rt"><tr><th>الملف</th><th>المهمة</th><th>الحجم</th><th>الحالة</th></tr>${arts.length?arts.map(rowA).join(""):`<tr><td class="empty" colspan="4">مفيش ملفات لسه.<br>كل مخرج بيتسلّم، وكل ملف بيترفع، بيتسجّل هنا باسمه وحجمه.</td></tr>`}</table>
<div class="note">الملفات محفوظة في مكان واحد دلوقتي، والنسخة الاحتياطية بتتضاف بعد كده.</div>
</html>`;
   return new Response(restyle(html,"/archive"),{headers:{"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow"}})
 }
 if(u.pathname.startsWith("/media/")){
   const mid=decodeURIComponent(u.pathname.slice(7));
   const meta=await db.prepare("SELECT mime,bytes FROM media WHERE id=?").bind(mid).first();
   if(!meta)return new Response("not found",{status:404});
   const rows=(await db.prepare("SELECT data FROM media_chunks WHERE id=? ORDER BY seq").bind(mid).all()).results||[];
   const hit=MEDIA_MEM.get(mid);
   let bytes, total;
   if(hit&&hit.bytes){ bytes=hit.bytes; total=bytes.length; }
   else{
     const b64=rows.map(r=>r.data).join("");
     const bin=atob(b64); bytes=new Uint8Array(bin.length);
     for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);
     total=bytes.length;
     try{ if(MEDIA_MEM.size>10)MEDIA_MEM.clear(); MEDIA_MEM.set(mid,{bytes:bytes}); }catch(e){}
   }
   const h0={"content-type":meta.mime||"application/octet-stream","accept-ranges":"bytes","cache-control":"public, max-age=3600","x-robots-tag":"noindex, nofollow"};
   const gz=meta.mime==="model/gltf-binary+gz"; if(gz){h0["content-type"]="application/octet-stream";h0["cache-control"]="public, max-age=86400"}
   if(u.searchParams.get("download")){ const ar=await db.prepare("SELECT name FROM artifacts WHERE media_id=? LIMIT 1").bind(mid).first(); const fn=(ar&&ar.name)||(mid+".md"); h0["content-disposition"]="attachment; filename=\""+String(fn).replace(/[^\w.\-]/g,"_")+"\""; h0["content-type"]="application/octet-stream" }
   const rng=req.headers.get("range");
   if(rng){
     const m=/bytes=(\d*)-(\d*)/.exec(rng);
     let st=(m&&m[1]!=="")?parseInt(m[1],10):0, en=(m&&m[2]!=="")?parseInt(m[2],10):total-1;
     if(isNaN(st)||st<0)st=0; if(isNaN(en)||en>=total)en=total-1;
     if(st>en)return new Response("range",{status:416,headers:{"content-range":"bytes */"+total}});
     const part=bytes.slice(st,en+1);
     return new Response(part,{status:206,headers:{...h0,"content-range":"bytes "+st+"-"+en+"/"+total,"content-length":String(part.length)}});
   }
   return new Response(bytes,{headers:{...h0,"content-length":String(total)}});
 }

 if(u.pathname==="/report"||u.pathname==="/api/report"){
  const now=Date.now(), week=now-7*86400000;
  const safe=async(fn,fb)=>{try{return await fn()}catch(e){return fb}};
  const pr=await safe(async()=>(await db.prepare("SELECT * FROM promises ORDER BY due_at").all()).results||[],[ ]);
  const pstat2=(r)=>{const late=r.state==="open"&&r.due_at&&r.due_at<now;return {who:r.who,what:r.what,state:r.state,overdue:late,days_late:late?Math.floor((now-r.due_at)/86400000):0}};
  const pl=pr.map(pstat2);
  const evagg=await safe(async()=>(await db.prepare("SELECT criterion,AVG(score) AS avg_score,COUNT(*) AS n FROM evaluations WHERE ts>? GROUP BY criterion ORDER BY criterion").bind(week).all()).results||[],[]);
  const qn=await safe(async()=>(await db.prepare("SELECT COUNT(*) AS n FROM quotes WHERE created_at>?").bind(week).first()).n||0,0);
  const dn=await safe(async()=>(await db.prepare("SELECT COUNT(*) AS n FROM deliverables WHERE created_at>?").bind(week).first()).n||0,0);
  const an=await safe(async()=>(await db.prepare("SELECT COUNT(*) AS n FROM artifacts WHERE deleted_at IS NULL").first()).n||0,0);
  const desksn=await safe(async()=>(await db.prepare("SELECT state,COUNT(*) AS n FROM desks GROUP BY state").all()).results||[],[ ]);
  const lln=await safe(async()=>(await db.prepare("SELECT COUNT(*) AS n FROM llm_usage WHERE ts>?").bind(now-86400000).first()).n||0,0);
  const overdue=pl.filter(x=>x.overdue).sort((a,b)=>b.days_late-a.days_late);
  const body={generated_at:now,
    promises:{total:pl.length,open:pl.filter(x=>x.state==="open").length,overdue:overdue.length,worst:overdue.slice(0,3)},
    evaluations_week:evagg,quotes_week:qn,deliverables_week:dn,artifacts_live:an,desks:desksn,llm_calls_24h:lln};
  if(u.pathname==="/api/report")return Response.json(body);
  const label=(c)=>{const m=String(c||"").replace("independent-review ","");if(/llama/i.test(m))return "مراجعة مستقلة - Llama 3.3 70B";if(/qwen/i.test(m))return "مراجعة مستقلة - Qwen 2.5 Coder 32B";if(/الالتزام/.test(m))return "الالتزام بالوقت";if(/وضوح/.test(m))return "وضوح المخرج";return m};
  const rowEv=(e)=>`<tr><td>${esc(label(e.criterion))}</td><td>${e.avg_score?Number(e.avg_score).toFixed(1):"—"}</td><td>${e.n}</td></tr>`;
  const rowOd=(x)=>`<tr><td>${esc(x.what)}</td><td>${esc(x.who)}</td><td class="warn">متأخر ${x.days_late} يوم</td></tr>`;
  const html=`<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>تقرير اليوم | استوديو</title>
<style>body{margin:0;background:#0f1512;color:#e8efe9;font:15px/1.7 system-ui,-apple-system,sans-serif}header{padding:20px 16px;border-bottom:1px solid #26332b}h1{margin:0;font-size:19px}.lead{color:#93a89a;font-size:13px;margin-top:4px}section{padding:16px}table{width:100%;border-collapse:collapse;font-size:13px}th,td{text-align:right;padding:8px 10px;border-bottom:1px solid #26332b}th{color:#e8efe9}td{color:#93a89a}a{color:#5fd08a}.k{color:#e8efe9;font-size:22px}.warn{color:#e3b341}.ok{color:#5fd08a}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}.box{border:1px solid #26332b;border-radius:10px;padding:10px}</style>
<header><h1>تقرير اليوم</h1><div class="lead">أرقام المكتب زي ما هي دلوقتي، محسوبة وقت فتح الصفحة. · <a href="/">لوحة العمل</a> · <a href="/spec">المواصفات</a> · <a href="/promises">المتابعة</a></div></header>
<section><div class="grid">
<div class="box"><div class="k">${body.promises.open}</div>وعود مفتوحة</div>
<div class="box"><div class="k ${overdue.length?"warn":"ok"}">${overdue.length}</div>وعود متأخرة</div>
<div class="box"><div class="k">${qn}</div>عروض سعر (٧ أيام)</div>
<div class="box"><div class="k">${dn}</div>مخرجات (٧ أيام)</div>
<div class="box"><div class="k">${an}</div>ملفات محفوظة</div>
<div class="box"><div class="k">${qn+dn}</div>شغل اتسجّل (٧ أيام)</div>
</div></section>
<section><h2>تقييمات مستقلة لصفحات المكتب</h2><table><tr><th>المعيار</th><th>المتوسط</th><th>عدد</th></tr>${evagg.length?evagg.map(rowEv).join(""):`<tr><td colspan="3">مفيش تقييمات في آخر ٧ أيام</td></tr>`}</table></section>
<section><table><tr><th>الوعد</th><th>لمين</th><th>الحالة</th></tr>${overdue.length?overdue.slice(0,5).map(rowOd).join(""):`<tr><td colspan="3" class="ok">مفيش وعود متأخرة</td></tr>`}</table></section>
</html>`;
  return new Response(restyle(html,"/report"),{headers:{"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow"}})
 }



const V2 = `<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>لوحة العمل</title>
<link rel="preconnect" href="https://cdn.jsdelivr.net">
<script src="https://cdn.jsdelivr.net/npm/alpinejs@3.17.6/dist/cdn.min.js" defer></script>
<script type="module">
import { animate, stagger } from "https://cdn.jsdelivr.net/npm/animejs@5.0.1/+esm";
window.__anime = { animate, stagger };
</script>
<style>
:root{--bg:#0b1210;--panel:#111a16;--line:#22322a;--ink:#e9f1ec;--dim:#8fa79a;--acc:#5fd08a;--warn:#e3b341;--bad:#e07a5f;--r:14px}
*{box-sizing:border-box}
html,body{margin:0;background:var(--bg);color:var(--ink);font:15px/1.7 system-ui,-apple-system,"Segoe UI",sans-serif}
body{padding-bottom:40px}
header{position:sticky;top:0;z-index:5;backdrop-filter:blur(10px);background:rgba(11,18,16,.82);border-bottom:1px solid var(--line)}
.wrap{max-width:1080px;margin:0 auto;padding:0 16px}
.bar{display:flex;align-items:center;gap:14px;height:56px}
.brand{font-weight:700;letter-spacing:.2px}
.brand span{color:var(--acc)}
nav{display:flex;gap:6px;margin-inline-start:auto;flex-wrap:wrap}
nav a{color:var(--dim);text-decoration:none;font-size:13.5px;padding:6px 10px;border-radius:999px;transition:background .18s,color .18s}
nav a:hover,nav a[aria-current]{color:var(--ink);background:#16241d}
.hero{padding:26px 0 10px}
.hero h1{margin:0;font-size:clamp(22px,3.2vw,30px);letter-spacing:-.2px}
.hero p{margin:6px 0 0;color:var(--dim);font-size:14px;max-width:min(100%,760px);line-height:1.85}
h2{font-size:16px;margin:18px 0 0;color:var(--ink)}
.kpis{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:12px;margin:18px 0 8px}
.kpi{background:var(--panel);border:1px solid var(--line);border-radius:var(--r);padding:14px}
.kpi .n{font-size:26px;font-weight:700;line-height:1.1}
.kpi .l{color:var(--dim);font-size:12.5px;margin-top:4px}
.kpi.hot .n{color:var(--warn)}
.grid2{display:grid;grid-template-columns:1.15fr .85fr;gap:14px;margin-top:14px}
@media(max-width:820px){.grid2{grid-template-columns:1fr}}
.card{background:var(--panel);border:1px solid var(--line);border-radius:var(--r);padding:16px}
.card h2{margin:0 0 10px;font-size:15px;color:var(--ink)}
.card .sub{color:var(--dim);font-size:12.5px;margin:-4px 0 10px}
table{width:100%;border-collapse:collapse;font-size:13px}
th,td{text-align:right;padding:9px 8px;border-bottom:1px solid var(--line)}
th{color:var(--ink);font-weight:600}
td{color:var(--dim)}
.empty{color:var(--dim);font-size:13px;padding:10px 0}
.tl{position:relative;padding-inline-start:18px}
.tl:before{content:"";position:absolute;inset-block:4px;inset-inline-start:5px;width:2px;background:var(--line)}
.tl .row{position:relative;padding:7px 0;font-size:13px;color:var(--dim)}
.tl .row:before{content:"";position:absolute;inset-inline-start:-17px;top:14px;width:9px;height:9px;border-radius:50%;background:var(--acc);box-shadow:0 0 0 3px rgba(95,208,138,.14)}
.tl .row b{color:var(--ink);font-weight:600}
.badge{font-size:11px;padding:2px 8px;border-radius:999px;border:1px solid var(--line);color:var(--dim)}
.badge.warn{color:var(--warn);border-color:#3d3320}
.spark{display:block;width:100%;height:56px}
.reveal{opacity:0;transform:translateY(10px)}
@media (prefers-reduced-motion: reduce){.reveal{opacity:1;transform:none}}
footer{margin-top:22px;color:var(--dim);font-size:12px}
</style>
<header><div class="wrap bar"><div class="brand">استوديو</div>
<nav><a href="/v2" aria-current="page">اللوحة</a><a href="/spec">المواصفات</a><a href="/quotes">العروض</a><a href="/promises">المتابعة</a><a href="/deliverables">المخرجات</a><a href="/archive">الأرشيف</a><a href="/report">تقرير اليوم</a></nav></div></header>
<main class="wrap" x-data="board()" x-init="start()">
<div class="hero"><h1>لوحة العمل</h1><p>أرقام المكتب زي ما هي دلوقتي، وبتتحدث لوحدها كل ٣٠ ثانية.</p></div>
<div class="kpis">
<div class="kpi reveal"><div class="n" x-text="shown.promises_open">0</div><div class="l">وعود مفتوحة</div></div>
<div class="kpi reveal" :class="{hot:data.promises_overdue>0}"><div class="n" x-text="shown.promises_overdue">0</div><div class="l">وعود متأخرة</div></div>
<div class="kpi reveal"><div class="n" x-text="shown.quotes_week">0</div><div class="l">عروض أسعار (٧ أيام)</div></div>
<div class="kpi reveal"><div class="n" x-text="shown.deliverables_week">0</div><div class="l">مخرجات (٧ أيام)</div></div>
<div class="kpi reveal"><div class="n" x-text="shown.artifacts_live">0</div><div class="l">ملفات محفوظة</div></div>
<div class="kpi reveal"><div class="n" x-text="shown.quotes_week + shown.deliverables_week">0</div><div class="l">شغل اتسجّل (٧ أيام)</div></div>
</div>
<div class="grid2">
<div class="card reveal"><h2>الوعود المتأخرة</h2><div class="sub">الأقدم الأول، من نفس جدول المتابعة.</div>
<table><tr><th>الوعد</th><th>لمين</th><th>التأخير</th></tr>
<template x-if="data.promises_worst.length"><tbody><template x-for="p in data.promises_worst" :key="p.what"><tr><td x-text="p.what"></td><td x-text="p.who"></td><td><span class="badge warn" x-text="'متأخر ' + p.days_late + ' يوم'"></span></td></tr></template></tbody></template>
</table>
<div class="empty" x-show="!data.promises_worst.length">مفيش وعود متأخرة دلوقتي.</div>
</div>
<div class="card reveal"><h2>حركة المكتب</h2><div class="sub">آخر ٧ أيام: عروض ومخرجات مسجّلة.</div>
<canvas id="spark" class="spark" width="600" height="56"></canvas>
<div class="tl" style="margin-top:10px">
<div class="row"><b>عروض أسعار</b> — <span x-text="data.quotes_week"></span> هذا الأسبوع</div>
<div class="row"><b>مخرجات</b> — <span x-text="data.deliverables_week"></span> هذا الأسبوع</div>
<div class="row"><b>ملفات</b> — <span x-text="data.artifacts_live"></span> محفوظة</div>
</div></div>
</div>
<footer>الأرقام دي من سجل المكتب نفسه، وبتتحدّث لوحدها كل ٣٠ ثانية.</footer>
</main>
<script>
function board(){return {
 data:{promises_open:0,promises_overdue:0,quotes_week:0,deliverables_week:0,artifacts_live:0,llm_calls_24h:0,promises_worst:[]},
 shown:{promises_open:0,promises_overdue:0,quotes_week:0,deliverables_week:0,artifacts_live:0,llm_calls_24h:0},
 async load(){const r=await fetch('/api/board');const j=await r.json();this.data=j;this.count();this.spark()},
 count(){for(const k of Object.keys(this.shown)){const from=this.shown[k],to=Number(this.data[k]||0);const t0=performance.now();
   const step=(t)=>{const p=Math.min(1,(t-t0)/650);this.shown[k]=Math.round(from+(to-from)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}},
 start(){this.load();setInterval(()=>this.load(),30000);this.spark();
   const go=async()=>{const m=window.__anime;if(!m)return;m.animate('.reveal',{opacity:[0,1],translateY:[10,0],duration:520,delay:m.stagger(60),easing:'easeOutQuad'})};
   if(document.readyState==='complete')go();else addEventListener('load',go);
   if(matchMedia('(prefers-reduced-motion: reduce)').matches)document.querySelectorAll('.reveal').forEach(e=>{e.style.opacity=1;e.style.transform='none'})},
 spark(){const c=document.getElementById('spark');if(!c)return;const ctx=c.getContext('2d');const w=c.width,h=c.height;
   fetch('/api/llm/usage',{headers:{}}).catch(()=>null);
   ctx.clearRect(0,0,w,h);ctx.strokeStyle='#22322a';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(0,h-1);ctx.lineTo(w,h-1);ctx.stroke();
   ctx.strokeStyle='#5fd08a';ctx.lineWidth=2;ctx.beginPath();
   const d=(this.data&&Array.isArray(this.data.work_by_day)&&this.data.work_by_day.length===7)?this.data.work_by_day:[0,0,0,0,0,0,0];
   const mx=Math.max(1,...d);
   const pts=d.map((v,i)=>[i*(w/6),h-4-(v/mx)*(h-10)]);
   pts.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.stroke()}
}}
</script>
</html>`;


 if(u.pathname==="/delivery"||u.pathname==="/api/delivery"){
  const safe=async(fn,fb)=>{try{return await fn()}catch(e){return fb}};
  const evs=await safe(async()=>(await db.prepare("SELECT criterion,AVG(score) AS avg_score,COUNT(*) AS n FROM evaluations WHERE criterion LIKE 'independent-review%' GROUP BY criterion ORDER BY criterion").all()).results||[],[ ]);
  const arts=await safe(async()=>(await db.prepare("SELECT COUNT(*) AS n FROM artifacts WHERE deleted_at IS NULL").first()).n||0,0);
  const pages=[["/v2","لوحة العمل","أرقامك زي ما هي دلوقتي، وبتتحدث لوحدها"],
               ["/spec","المواصفات","ما يفعله المكتب وما لا يفعله، صفحة مرجعية"],
               ["/quotes","عروض أسعار","تسعير من جدول الأسعار مع نطاق ومدة تسليم"],
               ["/promises","المتابعة","كل وعد وميعاده وعدّاد التذكير"],
               ["/deliverables","المخرجات","كل مخرج بنسختين عربي وإنجليزي"],
               ["/archive","الأرشيف","كل ملف وحالته، والحذف بيسيب أثر"],
               ["/report","تقرير اليوم","أرقام اليوم محسوبة وقت الفتح"]];
  const limits=["مفيش إشعارات تلقائية على واتساب أو إيميل لسه: التنبيه بيتحسب على الصفحة، مش بيتبعت لوحده.",
                "كل رقم في المكتب من سجلك انت؛ مفيش رقم مكتوب بالإيد.",
                "الأسعار في جدول التسعير لسه مبدئية لحد ما صاحب المكتب يبعتها."];
  const body={pages:pages,reviews:evs,artifacts_live:arts,limits:limits};
  if(u.pathname==="/api/delivery")return Response.json(body);
  const rowR=(r)=>`<tr><td>${esc((function(c){const m=String(c||"").replace("independent-review ","");if(/llama/i.test(m))return "مراجعة مستقلة - Llama 3.3 70B";if(/qwen/i.test(m))return "مراجعة مستقلة - Qwen 2.5 Coder 32B";return m})(r.criterion))}</td><td>${r.avg_score?Number(r.avg_score).toFixed(1):"—"}</td><td>${r.n}</td></tr>`;
  const rowP=(p)=>`<tr><td><a href="${p[0]}">${esc(p[1])}</a></td><td>${esc(p[2])}</td></tr>`;
  const html=`
<section><table><tr><th>الصفحة</th><th>بتعمل إيه</th></tr>${pages.map(rowP).join("")}</table></section>
<section><table><tr><th>مراجع مستقل</th><th>المتوسط</th><th>عدد الصفحات</th></tr>${evs.length?evs.map(rowR).join(""):`<tr><td colspan="3">مفيش تقييمات مسجّلة</td></tr>`}</table>
<div class="note">كل صفحة اتقرأت بواسطة مراجعين مستقلين غير اللي بنوها. السكور من ١ لـ ٥: ٥ يعني جاهزة تتعرض على عميل.</div></section>
<section><table><tr><th>اللي لسه ناقص</th></tr>${limits.map(l=>`<tr><td>${esc(l)}</td></tr>`).join("")}</table></section>
<section><table><tr><th>ملفات محفوظة</th><th>عدد</th></tr><tr><td>في الأرشيف</td><td>${arts}</td></tr></table></section>`;
  return new Response(restyle(html,"/delivery","تسليم المكتب","اللي جاهز، مين راجعه، وإيه اللي لسه مفتوح."),{headers:{"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow"}})
 }
 if(u.pathname==="/plan"||u.pathname==="/office")return new Response(await officeV3(db),{headers:{"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow"}})
 if(u.pathname==="/v2")return new Response(V2,{headers:{"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow"}})
 const SPEC2 = `<h1>المواصفات</h1><div class="lead">إيه اللي المكتب بيعمله، وإيه اللي لسه بره.</div>
<section><table><tr><th>المكتب</th><th>بياخد إيه</th><th>بيطلع إيه</th></tr>
<tr><td>لوحة العمل</td><td>—</td><td>أرقامك الحقيقية: وعود، عروض، مخرجات، ملفات</td></tr>
<tr><td>التسعير</td><td>الخدمة والكمية ونوع العميل</td><td>عرض سعر بنطاق ووقت تسليم</td></tr>
<tr><td>المتابعة</td><td>الوعد والميعاد</td><td>حالة كل وعد وعدّاد التذكير</td></tr>
<tr><td>المخرجات</td><td>المخرج بالعربي والإنجليزي</td><td>سطر واحد للعميل المحلي والأجنبي</td></tr>
<tr><td>الأرشيف</td><td>الملفات</td><td>كل ملف وحالته، وأثر أي حذف</td></tr>
<tr><td>التقرير اليومي</td><td>—</td><td>ملخص اليوم من الأرقام نفسها</td></tr>
</table></section>
<section><table><tr><th>القاعدة</th><th>معناها</th></tr>
<tr><td>كل رقم من سجلك</td><td>مفيش رقم مكتوب بالإيد ولا رقم تجريبي على أي صفحة</td></tr>
<tr><td>الحذف بيسيب أثر</td><td>الملف بيتشال، وسطر الحذف بيفضل</td></tr>
<tr><td>الصفحات مش مفهرسة</td><td>مش بتظهر في نتايج البحث، والوصول بالرابط بس</td></tr>
</table></section>
<section><table><tr><th>حدود حقيقية</th></tr>
<tr><td>الإشعارات على واتساب أو إيميل لسه مش متوصلة: التذكير بيظهر على صفحة المتابعة، ومش بيتبعت لوحده.</td></tr>
<tr><td>جدول الأسعار محتاج أرقامك انت، لحد ما تدخلها العروض بتطلع من الأرقام الافتراضية.</td></tr>
<tr><td>المونتاج التلقائي والتوليد بالفيديو لسه شغل منفصل مش جزء من المكتب.</td></tr>
</table></section>`;
if(u.pathname==="/internal/notes")return new Response(restyle(SPEC_INTERNAL,"/internal/notes"),{headers:{"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow"}})
 if(u.pathname==="/spec")return new Response(restyle(SPEC2,"/spec"),{headers:{"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow"}});
 if(req.method==="POST"){
   const outKey=req.headers.get("x-out-key");
   if(outKey){
     if(!env.OUT_KEY||outKey!==env.OUT_KEY)return new Response("forbidden",{status:403});
     const b=await req.json().catch(()=>({}));
     if(b.kind!=="upload_out"||!b.id||!b.b64)return new Response("upload_out only",{status:400});
     const CH=200000;const parts=[];
     for(let k=0;k<b.b64.length;k+=CH)parts.push(b.b64.slice(k,k+CH));
     const pad=b.b64.endsWith("==")?2:(b.b64.endsWith("=")?1:0);
     const bytes=Math.floor(b.b64.length*3/4)-pad;
     await db.prepare("INSERT OR REPLACE INTO media VALUES(?,?,?,?,?)").bind(b.id,b.mime||"application/octet-stream",bytes,parts.length,Date.now()).run();
     await db.prepare("DELETE FROM media_chunks WHERE id=?").bind(b.id).run();
     for(let k=0;k<parts.length;k++)await db.prepare("INSERT INTO media_chunks VALUES(?,?,?)").bind(b.id,k,parts[k]).run();
     await db.prepare("INSERT INTO events VALUES(?,?,?,?,?,?)").bind("ev-"+Math.random().toString(36).slice(2),null,null,Date.now(),"upload","render farm returned "+b.id+" ("+bytes+" bytes)").run();
     return Response.json({ok:true,id:b.id,url:"/media/"+b.id,bytes});
   }
   if(req.headers.get("x-seed-key")!==env.SEED_KEY)return new Response("forbidden",{status:403});
   const j=await req.json().catch(()=>({}));
   if(j.kind==="job"){
     await db.prepare("INSERT OR REPLACE INTO jobs VALUES(?,?,?,?,?)").bind(j.id,j.title,j.brief||"",j.state||"running",Date.now()).run();
     for(const d of j.desks||[]){
       await db.prepare("INSERT OR REPLACE INTO desks(id,job_id,name,role,step,step_no,steps_total,provider,swap_note,fixing,started_at,updated_at,state,model,resume_at,note,rate_error,artifact_url,artifact_name) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)")
        .bind(j.id+"-"+d.id,j.id,d.name,d.role,d.step||null,d.step_no||0,d.steps_total||0,d.provider||null,d.swap_note||null,d.fixing||null,Date.now(),Date.now(),d.state||"not_started",d.model||null,d.resume_at||null,d.note||null,d.rate_error||null,d.artifact_url||null,d.artifact_name||null).run();
     }
     for(const e of j.events||[])await db.prepare("INSERT INTO events VALUES(?,?,?,?,?,?)").bind(j.id+"-"+Math.random().toString(36).slice(2),j.id,e.desk||null,Date.now(),e.kind||"note",e.text||"").run();
     const fs=(await db.prepare("SELECT fkey,scope,value FROM facts WHERE scope='global' OR scope=? ORDER BY (scope='global')").bind(j.id).all()).results||[];
     return Response.json({ok:true,facts_applied:fs})
   }
   if(j.kind==="media"){
     if(!j.id||!j.b64)return new Response("id and b64 required",{status:400});
     const CH=200000; const parts=[];
     for(let k=0;k<j.b64.length;k+=CH)parts.push(j.b64.slice(k,k+CH));
     await db.prepare("INSERT OR REPLACE INTO media VALUES(?,?,?,?,?)").bind(j.id,j.mime||"application/octet-stream",j.bytes||0,parts.length,Date.now()).run();
     await db.prepare("DELETE FROM media_chunks WHERE id=?").bind(j.id).run();
     for(let k=0;k<parts.length;k++)await db.prepare("INSERT INTO media_chunks VALUES(?,?,?)").bind(j.id,k,parts[k]).run();
     return Response.json({ok:true,chunks:parts.length,bytes:j.bytes||0})
   }
   if(j.kind==="media_delete"){
     await db.prepare("DELETE FROM media_chunks WHERE id=?").bind(j.id).run();
     await db.prepare("DELETE FROM media WHERE id=?").bind(j.id).run();
     return Response.json({ok:true,deleted:j.id})
   }
   if(j.kind==="fact"){
     if(!j.key||j.value===undefined||j.value===null||String(j.value)==="")return new Response("key and value required",{status:400});
     const scope=j.scope||"global"; const fid=scope+"::"+j.key;
     const prev=await db.prepare("SELECT value FROM facts WHERE id=?").bind(fid).first();
     await db.prepare("INSERT OR REPLACE INTO facts VALUES(?,?,?,?,?,?,?,?)").bind(fid,j.key,scope,String(j.value),j.source||"owner",j.confidence||"stated",j.job_id||null,Date.now()).run();
     await db.prepare("INSERT INTO events VALUES(?,?,?,?,?,?)").bind("ev-"+Math.random().toString(36).slice(2),j.job_id||null,null,Date.now(),"memory","fact "+scope+"/"+j.key+" = "+j.value+(prev?" (was "+prev.value+")":"")).run();
     return Response.json({ok:true,id:fid,replaced:prev?prev.value:null})
   }

   if(j.kind==="purge_test"){
     const out=[];
     const qs=[
       "DELETE FROM deliverables WHERE kind='test' OR id LIKE 'tc-%' OR id LIKE 'd-test%'",
       "DELETE FROM quotes WHERE client IS NULL OR client IN ('Northwind Ltd','شركة النور')",
       "DELETE FROM promises WHERE id LIKE 'pr-%'",
       "DELETE FROM artifacts WHERE (job_id IS NULL AND (name LIKE '%test%' OR name LIKE '%اختبار%')) OR name IN ('tc.txt','test.txt') OR name LIKE 'tc-%'",
       "DELETE FROM media WHERE id IN ('outkey-test','deploy-check')",
       "DELETE FROM evaluations WHERE job_id LIKE 'j-tc%' AND criterion='x'"
     ];
     for(const q of qs){
       try{ const r=await db.prepare(q).run(); out.push({q:q.slice(0,44),changes:(r.meta&&r.meta.changes)||0}) }
       catch(e){ out.push({q:q.slice(0,44),err:String(e).slice(0,80)}) }
     }
     return Response.json({ok:true,done:out})
   }
   if(j.kind==="evaluation"){
     if(!j.job_id||!j.criterion)return new Response("job_id and criterion required",{status:400});
     const sc=Number(j.score);
     if(!Number.isInteger(sc)||sc<1||sc>5)return new Response("score must be an integer 1..5",{status:400});
     const eid=j.id||(j.job_id+"-e"+Math.random().toString(36).slice(2));
     await db.prepare("INSERT OR REPLACE INTO evaluations VALUES(?,?,?,?,?,?,?)").bind(eid,j.job_id,j.desk||null,j.criterion,sc,j.notes||"",Date.now()).run();
     return Response.json({ok:true,id:eid,score:sc})
   }
   if(j.kind==="artifact"){
     if(!j.id||!j.name)return new Response("id and name required",{status:400});
     const m=j.media_id?(await db.prepare("SELECT bytes,mime FROM media WHERE id=?").bind(j.media_id).first()):null;
     if(j.media_id&&!m)return new Response("media_id not in store",{status:400});
     await db.prepare("INSERT OR REPLACE INTO artifacts VALUES(?,?,?,?,?,?,?,?,?,?,?)").bind(j.id,j.job_id||null,j.name,j.mime||(m?m.mime:"application/octet-stream"),j.bytes||(m?m.bytes:0),j.media_id||null,"stored",Date.now(),null,null,j.note||null).run();
     return Response.json({ok:true,id:j.id,media_ok:!!m})
   }
   if(j.kind==="artifact_delete"){
     const a=await db.prepare("SELECT * FROM artifacts WHERE id=?").bind(j.id).first();
     if(!a)return new Response("no artifact",{status:404});
     if(!j.note||!String(j.note).trim())return new Response("a deletion needs a note",{status:400});
     await db.prepare("UPDATE artifacts SET state='deleted',deleted_at=?,deleted_by=?,note=? WHERE id=?").bind(Date.now(),j.by||"housekeeping",String(j.note),j.id).run();
     if(a.media_id){
       await db.prepare("DELETE FROM media_chunks WHERE id=?").bind(a.media_id).run();
       await db.prepare("DELETE FROM media WHERE id=?").bind(a.media_id).run();
     }
     await db.prepare("INSERT INTO events VALUES(?,?,?,?,?,?)").bind("ev-"+Math.random().toString(36).slice(2),a.job_id,null,Date.now(),"archive","deleted "+a.name+" by "+(j.by||"housekeeping")+": "+j.note).run();
     return Response.json({ok:true,deleted:j.id,tombstone:true})
   }
   if(j.kind==="rate"){
     if(!j.service||!j.egp)return new Response("service and egp required",{status:400});
     const ph=j.is_placeholder?1:0;
     await db.prepare("INSERT OR REPLACE INTO rates(service,unit,egp,hours_per_unit,notes,is_placeholder,unit_en) VALUES(?,?,?,?,?,?,?)").bind(j.service,j.unit||"وحدة",Math.round(Number(j.egp)),Number(j.hours_per_unit||2),j.notes||(ph?"seed":"owner"),ph,j.unit_en||null).run();
     return Response.json({ok:true,service:j.service,egp:Math.round(Number(j.egp)),placeholder:!!ph})
   }
   if(j.kind==="quote"){
     const card=(await db.prepare("SELECT * FROM rates").all()).results||[];
     const q=pcalc(j,card);
     if(q.error)return Response.json(q,{status:400});
     const id=j.id||("q-"+Math.random().toString(36).slice(2,10));
     await db.prepare("INSERT OR REPLACE INTO quotes VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)").bind(id,j.job_id||null,j.client||null,q.service,q.units,j.urgency||"normal",j.client_type||"local",q.revisions,"EGP",q.price_min,q.price_max,q.hours,q.delivery_days,q.ar,q.en,Date.now()).run();
     await db.prepare("INSERT INTO events VALUES(?,?,?,?,?,?)").bind("ev-"+Math.random().toString(36).slice(2),j.job_id||null,null,Date.now(),"pricing","quote "+id+" "+q.service+" = "+q.price_mid+" EGP / "+q.delivery_days+"d").run();
     return Response.json({ok:true,id,quote:q})
   }
   if(j.kind==="gen_image"){
     if(!j.prompt)return new Response("prompt required",{status:400});
     const q=await db.prepare("SELECT * FROM quotas WHERE provider='workers-ai'").first();
     const used=q?q.used_today:0, lim=(q&&q.limit_today)?q.limit_today:55;
     if(used>=lim)return Response.json({error:"quota",provider:"workers-ai",used,limit:lim,state:"waiting_quota"},{status:429});
     let out;
     try{ out=await env.AI.run("@cf/black-forest-labs/flux-1-schnell",{prompt:String(j.prompt),steps:Number(j.steps||4)}) }
     catch(e){ return new Response("ai error: "+String(e.message||e),{status:502}) }
     const b64=out&&out.image;
     if(!b64)return new Response("no image returned",{status:502});
     const id=j.id||("img-"+Math.random().toString(36).slice(2,10));
     const isJpeg=b64.startsWith("/9j/");
     const mime=isJpeg?"image/jpeg":(b64.startsWith("iVBOR")?"image/png":"application/octet-stream");
     const ext=isJpeg?"jpg":(mime==="image/png"?"png":"bin");
     const CH=200000; const parts=[];
     for(let k=0;k<b64.length;k+=CH)parts.push(b64.slice(k,k+CH));
     const pad=b64.endsWith("==")?2:(b64.endsWith("=")?1:0);
     const bytes=Math.floor(b64.length*3/4)-pad;
     await db.prepare("INSERT OR REPLACE INTO media VALUES(?,?,?,?,?)").bind(id,mime,bytes,parts.length,Date.now()).run();
     await db.prepare("DELETE FROM media_chunks WHERE id=?").bind(id).run();
     for(let k=0;k<parts.length;k++)await db.prepare("INSERT INTO media_chunks VALUES(?,?,?)").bind(id,k,parts[k]).run();
     await db.prepare("INSERT OR REPLACE INTO artifacts VALUES(?,?,?,?,?,?,?,?,?,?,?)").bind("art-"+id,j.job_id||null,(j.name||id)+"."+ext,mime,bytes,id,"stored",Date.now(),null,null,String(j.prompt)).run();
     await db.prepare("INSERT OR REPLACE INTO quotas VALUES(?,?,?,?,?,?)").bind("workers-ai",used+1,lim,"images",q?q.reset_at:null,Date.now()).run();
     await db.prepare("INSERT INTO events VALUES(?,?,?,?,?,?)").bind("ev-"+Math.random().toString(36).slice(2),j.job_id||null,null,Date.now(),"image","generated "+id+" ("+(used+1)+"/"+lim+" today)").run();
     return Response.json({ok:true,id,url:"/media/"+id,bytes,quota:{used:used+1,limit:lim}})
   }
   if(j.kind==="promise"){
     if(!j.who||!j.what)return new Response("who and what required",{status:400});
     const now=Date.now();
     const due=j.due_at?Number(j.due_at):now+pnum(j.due_days,3)*86400000;
     const id=j.id||("p-"+Math.random().toString(36).slice(2,10));
     await db.prepare("INSERT OR REPLACE INTO promises VALUES(?,?,?,?,?,?,?,?,?,?,?,?)").bind(id,j.who,String(j.what),due,"open",now,null,0,null,j.job_id||null,j.channel||null,j.note||null).run();
     await db.prepare("INSERT INTO events VALUES(?,?,?,?,?,?)").bind("ev-"+Math.random().toString(36).slice(2),j.job_id||null,null,now,"promise","promised "+j.who+": "+j.what).run();
     const row=await db.prepare("SELECT * FROM promises WHERE id=?").bind(id).first();
     return Response.json({ok:true,promise:pstat(row,now)})
   }
   if(j.kind==="promise_done"||j.kind==="promise_drop"){
     const p=await db.prepare("SELECT * FROM promises WHERE id=?").bind(j.id).first();
     if(!p)return new Response("no promise",{status:404});
     const st=j.kind==="promise_done"?"done":"dropped";
     await db.prepare("UPDATE promises SET state=?,done_at=?,note=? WHERE id=?").bind(st,Date.now(),j.note||p.note,j.id).run();
     await db.prepare("INSERT INTO events VALUES(?,?,?,?,?,?)").bind("ev-"+Math.random().toString(36).slice(2),p.job_id||null,null,Date.now(),"promise",st+" "+p.id+" ("+p.who+")").run();
     return Response.json({ok:true,id:j.id,state:st})
   }
   if(j.kind==="promise_nudge"){
     const p=await db.prepare("SELECT * FROM promises WHERE id=?").bind(j.id).first();
     if(!p)return new Response("no promise",{status:404});
     if(p.state!=="open")return Response.json({ok:false,id:j.id,state:p.state,note:"not open"},{status:409});
     const now=Date.now();
     await db.prepare("UPDATE promises SET nudges=?,last_nudge_at=? WHERE id=?").bind((p.nudges||0)+1,now,j.id).run();
     const row=await db.prepare("SELECT * FROM promises WHERE id=?").bind(j.id).first();
     return Response.json({ok:true,promise:pstat(row,now)})
   }
   if(j.kind==="deliverable"){
     if(!j.ar&&!j.en)return new Response("ar or en required",{status:400});
     const now=Date.now();
     let en=j.en||null, srcTag=j.en?"author":"none";
     if(!en&&j.ar){
       const q=await db.prepare("SELECT * FROM quotas WHERE provider='workers-ai-llm'").first();
       const used=q?q.used_today:0, lim=(q&&q.limit_today)?q.limit_today:100;
       if(used>=lim)return Response.json({error:"quota",provider:"workers-ai-llm",used,limit:lim,state:"waiting_quota"},{status:429});
       let out=null, usedModel=null, lastErr=null;
       const chain=j.model?[String(j.model)]:TRANSLATE_CHAIN;
       for(const m of chain){
         try{
           const r=await env.AI.run(m,{messages:[
             {role:"system",content:"You translate Arabic into clear natural English. Return only the translation, with no notes, no quotes and no preamble."},
             {role:"user",content:String(j.ar)}
           ],max_tokens:512});
           const t=r&&(r.response||(r.result&&r.result.response));
           if(t&&String(t).trim()){out=String(t).trim();usedModel=m;break}
           lastErr="empty response from "+m;
         }catch(e){lastErr=String(e.message||e)}
       }
       if(!out)return Response.json({error:"translate_failed",chain,last_error:lastErr},{status:502});
       en=out;
       await db.prepare("INSERT INTO events VALUES(?,?,?,?,?,?)").bind("ev-"+Math.random().toString(36).slice(2),j.job_id||null,null,now,"bilingual","translated with "+usedModel).run();
       await db.prepare("INSERT OR REPLACE INTO quotas VALUES(?,?,?,?,?,?)").bind("workers-ai-llm",used+1,lim,"translations",q?q.reset_at:null,now).run();
       srcTag="model:"+usedModel;
     }
     const id=j.id||("d-"+Math.random().toString(36).slice(2,10));
     await db.prepare("INSERT OR REPLACE INTO deliverables VALUES(?,?,?,?,?,?,?)").bind(id,j.dtype||j.deliverable_kind||"output",j.ar||null,en,srcTag,j.job_id||null,now).run();
     await db.prepare("INSERT INTO events VALUES(?,?,?,?,?,?)").bind("ev-"+Math.random().toString(36).slice(2),j.job_id||null,null,now,"bilingual","deliverable "+id+" ar+en ("+srcTag+")").run();
     return Response.json({ok:true,id,ar:j.ar||null,en,source:srcTag})
   }
   if(j.kind==="org"){
     await db.prepare("INSERT OR REPLACE INTO org VALUES(?,?,?,?,?,?,?,?,1)").bind(j.id,j.name,j.role||"",j.level||"desk",j.discipline||"general",j.reports_to||null,JSON.stringify(j.model_chain||[]),j.permission||"read").run();
     return Response.json({ok:true})
   }
   if(j.kind==="task"){
     if(!j.expected_output||!String(j.expected_output).trim())return new Response("expected_output required",{status:400});
     try{     await db.prepare("INSERT OR REPLACE INTO tasks VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?)").bind(j.id,j.job_id,j.desk_id||null,j.role||null,j.description||"",String(j.expected_output),j.state||"queued",0,j.max_attempts||2,null,j.idempotency_key||j.id,j.permission||"read",Date.now()).run();}catch(e){return new Response("task insert: "+String(e.message||e),{status:500})}
     return Response.json({ok:true})
   }
   if(j.kind==="claim"){
     const t=await db.prepare("SELECT * FROM tasks WHERE state='queued' ORDER BY updated_at LIMIT 1").first();
     if(!t)return Response.json({claimed:null});
     await db.prepare("UPDATE tasks SET state='running',lease_until=?,updated_at=? WHERE id=?").bind(Date.now()+(j.lease_ms||60000),Date.now(),t.id).run();
     return Response.json({claimed:t.id,expected_output:t.expected_output})
   }
   if(j.kind==="tick"){
     const now=Date.now();
     const stuck=(await db.prepare("SELECT * FROM tasks WHERE state='running' AND lease_until<?").bind(now).all()).results||[];
     const out=[];
     for(const t of stuck){
       const attempts=(t.attempts||0)+1;
       if(attempts>(t.max_attempts||2)){
         await db.prepare("UPDATE tasks SET state='failed',attempts=?,lease_until=NULL,updated_at=? WHERE id=?").bind(attempts,now,t.id).run();
         out.push({id:t.id,state:"failed",attempts});
       }else{
         await db.prepare("UPDATE tasks SET state='queued',attempts=?,lease_until=NULL,updated_at=? WHERE id=?").bind(attempts,now,t.id).run();
         out.push({id:t.id,state:"queued",attempts});
       }
     }
     return Response.json({resumed:out.length,detail:out})
   }
   if(j.kind==="review"){
     const t=await db.prepare("SELECT * FROM tasks WHERE id=?").bind(j.task_id).first();
     if(!t)return new Response("no task",{status:404});
     const prev=(await db.prepare("SELECT COUNT(*) AS n FROM reviews WHERE task_id=?").bind(j.task_id).first()).n||0;
     const max=t.max_rounds||2;
     if(prev>=max)return Response.json({verdict:"STOP",reason:"round cap reached",rounds:prev,max}, {status:200});
     const round=prev+1;
     await db.prepare("INSERT INTO reviews VALUES(?,?,?,?,?,?,?,?)").bind(j.task_id+"-r"+round,j.job_id||t.job_id,j.task_id,j.verdict||"CONTINUE",round,max,j.notes||"",Date.now()).run();
     return Response.json({verdict:j.verdict||"CONTINUE",round,max})
   }
   if(j.kind==="quota"){
     await db.prepare("INSERT OR REPLACE INTO quotas VALUES(?,?,?,?,?,?)").bind(j.provider,j.used_today||0,j.limit_today||0,j.unit||"requests",j.reset_at||null,Date.now()).run();
     return Response.json({ok:true})
   }
   return new Response("unknown",{status:400})
 }
 const jobs=(await db.prepare("SELECT * FROM jobs ORDER BY created_at DESC LIMIT 12").all()).results||[];
 const desks=(await db.prepare("SELECT * FROM desks").all()).results||[];
 const evs=(await db.prepare("SELECT * FROM events ORDER BY ts DESC LIMIT 60").all()).results||[];
 const appr=(await db.prepare("SELECT * FROM publish_approvals ORDER BY ts DESC LIMIT 12").all()).results||[];
 const qt=(await db.prepare("SELECT * FROM quotas ORDER BY provider").all()).results||[];
 let h=`<!doctype html><html lang="ar" dir="rtl"><meta charset="utf-8"><meta name="robots" content="noindex,nofollow"><title>لوحة العمل | استوديو</title>${CSS}<header><h1>لوحة العمل</h1><div class="meta">حالة حقيقية من سجلات المكتب. كل رقم من حدث مسجّل، و«غير معروف» معناها إن المكتب ما صرّحش بعدد الخطوات.</div></header><div class="wrap">`;
 if(qt.length){h+=`<h2>الحصص</h2><div class="quota">`;for(const q of qt){const left=q.limit_today?Math.max(q.limit_today-q.used_today,0):null;h+=`<div class="q"><b>${esc(q.provider)}</b> · استُخدم ${q.used_today}${q.limit_today?" من "+q.limit_today:""} ${esc(q.unit)}${left!==null?" · المتبقي "+left:""}${q.reset_at?" · يتجدد "+hhmm(q.reset_at):""}</div>`}h+=`</div>`}
 const prows=(await db.prepare("SELECT * FROM promises ORDER BY due_at").all()).results||[];
 const pnow=Date.now();
 const pst=prows.map(r=>pstat(r,pnow));
 const p_open=pst.filter(x=>x.state==="open");
 const p_need=pst.filter(x=>x.needs_nudge);
 if(p_open.length){h+=`<h2>مكتب المتابعة</h2><div class="quota">`+(p_need.length?`<div class="q" style="color:var(--warn)">${p_need.length} وعد مستني تذكير دلوقتي</div>`:"")+p_open.slice(0,6).map(x=>`<div class="q"><b>${esc(x.who)}</b> · ${esc(x.what)} · ${x.overdue?"متأخر "+x.days_late+" يوم":"باقي "+x.due_in+" يوم"} · تذكيرات ${x.nudges}</div>`).join("")+`<div class="q"><a href="/promises">كل الوعود (${p_open.length} مفتوح)</a></div></div>`}
 const dcount=(await db.prepare("SELECT COUNT(*) AS n FROM deliverables").first()).n||0;
 if(dcount){h+=`<h2>المخرجات</h2><div class="quota"><div class="q"><b>${dcount}</b> مخرج مسجّل بعربي وإنجليزي · <a href="/deliverables">افتح المخرجات</a></div></div>`}
 const qs=(await db.prepare("SELECT * FROM quotes ORDER BY created_at DESC LIMIT 4").all()).results||[];
 const qn=(await db.prepare("SELECT COUNT(*) AS n FROM quotes").first()).n||0;
 const phn=(await db.prepare("SELECT COUNT(*) AS n FROM rates WHERE is_placeholder=1").first()).n||0;
 if(qn){h+=`<h2>مكتب التسعير</h2><div class="quota">`+(phn?`<div class="q" style="color:var(--warn)">${phn} بند سعر مبدئي — مش أسعاره الحقيقية لحد ما يبعتها</div>`:"")+qs.map(q=>`<div class="q"><b>${esc(q.client||"—")}</b> · ${esc(q.service)} × ${q.units} · ${q.price_min}–${q.price_max} ج.م · تسليم ${q.delivery_days} يوم</div>`).join("")+`<div class="q"><a href="/quotes">كل العروض (${qn})</a></div></div>`}
 const facts=(await db.prepare("SELECT * FROM facts ORDER BY updated_at DESC LIMIT 12").all()).results||[];
 const evagg=(await db.prepare("SELECT criterion,AVG(score) AS avg_score,COUNT(*) AS n FROM evaluations GROUP BY criterion ORDER BY criterion").all()).results||[];
 const artstat=(await db.prepare("SELECT COUNT(*) AS n, SUM(CASE WHEN state='deleted' THEN 1 ELSE 0 END) AS d FROM artifacts").first())||{};
 if(facts.length){h+=`<h2>الذاكرة</h2><div class="grid">`+facts.map(f=>`<div class="desk"><div class="name">${esc(f.fkey)}</div><div class="sub">${esc(f.value)}</div><div class="prov">النطاق: <b>${esc(f.scope)}</b> · المصدر: <b>${esc(f.source)}</b></div></div>`).join("")+`</div>`}
 if(evagg.length){h+=`<h2>التقييم</h2><div class="quota">`+evagg.map(e=>`<div class="q"><b>${esc(e.criterion)}</b> · متوسط ${Number(e.avg_score).toFixed(2)} من ٥ · ${e.n} تقييم</div>`).join("")+`</div>`}
 h+=`<h2>الأرشيف</h2><div class="quota"><div class="q"><b>${artstat.n||0}</b> ملف مسجّل${artstat.d?` · <span style="color:var(--warn)">${artstat.d} محذوف بسجل</span>`:""} · <a href="/archive">افتح الأرشيف</a></div></div>`;
 const org=(await db.prepare("SELECT * FROM org WHERE active=1").all()).results||[];
 if(org.length){
  const intake=org.filter(x=>x.level==="intake"),mgr=org.filter(x=>x.level==="manager"),leads=org.filter(x=>x.level==="lead"),desks2=org.filter(x=>x.level==="desk"),rev=org.filter(x=>x.level==="reviewer");
  const card2=(x)=>`<div class="desk"><div class="name">${esc(x.name)}</div><div class="sub">${esc(x.role)}</div><div class="prov">الانضباط: <b>${esc(x.discipline)}</b>${x.permission?` · الصلاحية: <b>${esc(x.permission)}</b>`:""}</div></div>`;
  h+=`<div class="job"><h2>هيكل المكتب</h2>`;
  if(intake.length){h+=`<div class="prov" style="border:0">الاستقبال — بيترجم بس، مش بيوزّع</div><div class="grid">`+intake.map(card2).join("")+`</div>`}
  if(mgr.length){h+=`<div class="prov" style="border:0">المدير — بيوزّع على المكاتب ويقرر</div><div class="grid">`+mgr.map(card2).join("")+`</div>`}
  for(const l of leads){h+=`<div class="prov" style="border:0">قائد فريق ${esc(l.discipline)} — ${esc(l.role)}</div><div class="grid">`+card2(l)+desks2.filter(d=>d.reports_to===l.id).map(card2).join("")+`</div>`}
  const free=desks2.filter(d=>!leads.some(l=>l.id===d.reports_to));
  if(free.length){h+=`<div class="prov" style="border:0">مكاتب عامة</div><div class="grid">`+free.map(card2).join("")+`</div>`}
  if(rev.length){h+=`<div class="prov" style="border:0">المراجعة — مستقلة عن الكاتب</div><div class="grid">`+rev.map(card2).join("")+`</div>`}
  h+=`</div>`}
 if(!jobs.length)h+=`<div class="job">مفيش شغل مسجّل لحد الآن.</div>`;
 for(const jb of jobs){
  h+=`<div class="job"><h2>${esc(jb.title)}</h2><div class="meta">${esc(jb.state)} · بدأ ${hhmm(jb.created_at)}</div><div class="grid">`;
  for(const d of desks.filter(x=>x.job_id===jb.id))h+=desk(d);
  h+=`</div>`;
  const ev=evs.filter(x=>x.job_id===jb.id).slice(0,5);
  if(ev.length){h+=`<div class="prov" style="border:0">آخر الأحداث</div><table><tr><th>الوقت</th><th>النوع</th><th>التفاصيل</th></tr>`;for(const e of ev)h+=`<tr><td>${hhmm(e.ts)}</td><td>${esc(e.kind)}</td><td>${esc(e.text)}</td></tr>`;h+=`</table>`}
  h+=`</div>`}
 if(appr.length){h+=`<div class="job"><h2>سجل الموافقات والنشر</h2><table><tr><th>الوقت</th><th>الوجهة</th><th>الإجراء</th><th>الحالة</th><th>البصمة</th><th>النتيجة</th><th>الإصدار</th></tr>`;
  for(const a of appr)h+=`<tr><td>${hhmm(a.ts)}</td><td>${esc(a.destination||"—")}</td><td>${esc(a.action||"—")}</td><td>${esc(a.state||"—")}</td><td>${esc((a.content_hash||"").slice(0,10)||"—")}</td><td>${esc(a.deploy_result||"—")}</td><td>${esc(a.deployed_version||"—")}</td></tr>`;
  h+=`</table></div>`}
 h+=`</div></html>`;
 return new Response(h,{headers:{"content-type":"text/html; charset=utf-8","x-robots-tag":"noindex, nofollow"}})
}};