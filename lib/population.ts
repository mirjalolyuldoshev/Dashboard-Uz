export function formatPopulation(v:number){    
    return new Intl.NumberFormat("en-US").format(v)
} 

export function formatCompact(v:number){
    return new Intl.NumberFormat("en-US",{notation:"compact",maximumFractionDigits:1}).format(v)
}