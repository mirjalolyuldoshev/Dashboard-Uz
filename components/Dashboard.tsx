 "use client";
import {useEffect,useMemo,useState} from "react"; 
import {CalendarRange,Download,Info,LineChart,Users,TrendingUp,Database} from "lucide-react"; 
import PopulationChart from "./PopulationChart"; import StatCard from "./StatCard"; 
import {formatPopulation} from "@/lib/population"; import type {PopulationResponse} from "@/lib/types";

type Mode="all"|"2000"|"2010"|"custom";
export default function Dashboard(){
    const[p,setP]=useState<PopulationResponse|null>(null),[err,setErr]=useState(""),[loading,setLoading]=useState(true),[mode,setMode]=useState<Mode>("all"),[from,setFrom]=useState(1991),[to,setTo]=useState(2026),[exporting,setExporting]=useState(false);
        useEffect(()=>{
            fetch("/api/population").then(r=>{if(!r.ok)throw Error();return r.json()}).then(setP).catch(()=>setErr("Ma'lumotlarni yuklashda xatolik yuz berdi.")).finally(()=>setLoading(false))},[]);
            const range=mode==="all"?[1991,2026]:mode==="2000"?[2000,2026]:mode==="2010"?[2010,2026]:[Math.min(from,to),Math.max(from,to)]; const filtered=useMemo(()=>p?.data.filter(x=>x.year>=range[0]&&x.year<=range[1])??[],[p,range]); const initial=p?.data[0]?.population??0,current=p?.data.at(-1)?.population??0,growth=current-initial,pct=initial?growth/initial*100:0;
            async function pdf(){const el=document.getElementById("report");if(!el)return;setExporting(true);try{const[{default:html2canvas},{jsPDF}]=await Promise.all([import("html2canvas"),import("jspdf")]);const c=await html2canvas(el,{scale:2,backgroundColor:"#fff"});const pdf=new jsPDF("p","mm","a4"),w=190,h=c.height*190/c.width;pdf.addImage(c.toDataURL("image/png"),"PNG",10,10,w,h);pdf.save("uzbekistan-population-1991-2026.pdf")}finally{setExporting(false)}}
        
        return <main className="min-h-screen">
            <header className="border-b bg-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-5">
                    <div>
                        <p className="text-xs font-bold uppercase tracking-[.2em] text-blue-600">Analytics Dashboard</p>
                        <h1 className="text-2xl font-bold sm:text-3xl">Uzbekistan Population Dynamics</h1>
                        <p className="text-sm text-slate-500">O‘zbekiston aholisi dinamikasi · 1991–2026</p>
                    </div>
                    <button onClick={pdf} disabled={loading||exporting} className="flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-50">
                        <Download size={17}/>{exporting?"Tayyorlanmoqda...":"PDF yuklab olish"}
                    </button>
                </div>
            </header>

        <div id="report" className="mx-auto max-w-7xl px-4 py-7">
            <section className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <StatCard label="Population" value={loading?"—":formatPopulation(current)} helper="2026" icon={Users}/>
                <StatCard label="Initial Population" value={loading?"—":formatPopulation(initial)} helper="1991" icon={Database}/>
                <StatCard label="Total Growth" value={loading?"—":`+${formatPopulation(growth)}`} helper="1991–2026" icon={TrendingUp}/>
                <StatCard label="Growth %" value={loading?"—":`+${pct.toFixed(1)}%`} helper="1991-yildan beri" icon={LineChart}/>
            </section>

        <section className="rounded-2xl border bg-white p-5 shadow-soft sm:p-7">
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
                <div>
                    <div className="flex items-center gap-2 text-slate-400">
                        <CalendarRange size={17}/>
                        <span className="text-xs font-semibold uppercase tracking-wider">Period filter</span>
                    </div>
                    
                    <h2 className="mt-2 text-xl font-bold">Population growth</h2>
                    <p className="text-sm text-slate-500">Tanlangan davr: {range[0]}–{range[1]}</p>
                </div>
                
                <div className="flex flex-wrap gap-2">{([["all","1991–2026"],["2000","2000–2026"],["2010","2010–2026"],["custom","Custom"]] as const).map(([v,l])=>
                    <button key={v} onClick={()=>setMode(v)} className={`rounded-lg border px-3 py-2 text-sm font-semibold ${mode===v?"border-blue-600 bg-blue-600 text-white":"bg-white text-slate-600"}`}>{l}</button>)}    
                </div>    
            </div>
            
            {mode==="custom"&&
                <div className="mt-5 flex gap-4 rounded-xl bg-slate-50 p-4">
                    <label>From 
                        <input className="ml-2 w-24 rounded-lg border px-3 py-2" type="number" min="1991" max="2026" value={from} onChange={e=>setFrom(Number(e.target.value))}/>
                    </label>
                    
                    <label>To 
                        <input className="ml-2 w-24 rounded-lg border px-3 py-2" type="number" min="1991" max="2026" value={to} onChange={e=>setTo(Number(e.target.value))}/>
                    </label>
                    
                </div>
                
                }<div className="mt-6">{loading?
                <div className="flex h-[420px] items-center justify-center text-slate-500">Ma’lumotlar yuklanmoqda...</div>
                    :err?
                <div className="flex h-[420px] items-center justify-center text-red-600">{err}</div>
                    :filtered.length?<PopulationChart data={filtered}/>:
                    <div className="flex h-[420px] items-center justify-center text-slate-500">Ma’lumot topilmadi.</div>
                }</div>
                
                </section>
                <div className="mt-5 flex gap-3 rounded-2xl border bg-white p-5 text-sm text-slate-500">
                    <Info size={18} className="shrink-0 text-blue-600"/>
                    <p>Test uchun Mock API ishlatilgan: <b>/api/population</b>. Ma’lumotlar UI/API demonstratsiyasi uchun approximate mock dataset.</p>
                </div>
            </div>
        </main>}