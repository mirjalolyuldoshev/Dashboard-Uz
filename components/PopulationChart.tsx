"use client"; 
import {Area,AreaChart,CartesianGrid,ResponsiveContainer,Tooltip,XAxis,YAxis} from "recharts"; 
import type {PopulationPoint} from "@/lib/types"; 
import {formatCompact,formatPopulation} from "@/lib/population"; 

export default function PopulationChart({data}:{data:PopulationPoint[]}){
        return <div className="h-[420px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data} margin={{top:16,right:12,left:0,bottom:4}}>
                <defs>
                    <linearGradient id="fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2563eb" stopOpacity={.25}/>
                        <stop offset="100%" stopColor="#2563eb" stopOpacity={.02}/>
                    </linearGradient>
                </defs>
                
                <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" vertical={false}/>
                    <XAxis dataKey="year" tickLine={false} axisLine={false}/>
                    <YAxis tickFormatter={formatCompact} tickLine={false} axisLine={false}/>
                    <Tooltip formatter={(v)=>[formatPopulation(Number(v)),"Population"]} labelFormatter={l=>`Year: ${l}`}/>
                    <Area type="monotone" dataKey="population" stroke="#2563eb" strokeWidth={3} fill="url(#fill)" dot={{r:2}}/>
                </AreaChart>
            </ResponsiveContainer>
            </div>
}