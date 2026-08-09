import type {LucideIcon} from "lucide-react"; 
export default function StatCard({
    label,value,helper,icon:Icon}:{label:string;value:string;helper:string;icon:LucideIcon}){
        return <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-soft transition hover:-translate-y-0.5">
            <div className="flex justify-between">
                <div>
                    <p className="text-sm text-slate-500">{label}</p>
                    <p className="mt-2 text-2xl font-bold text-slate-950">{value}</p>
                    <p className="mt-1 text-xs text-slate-400">{helper}</p>
                </div>
                <div className="rounded-xl bg-slate-100 p-2.5 text-slate-700"><Icon size={20}/></div>
            </div></article>}