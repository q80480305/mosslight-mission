const KEY='sprout-island-v1';
export type Save={stars:number;completed:string[];learned:string[];sound:boolean;lastDaily:string;seen:Record<string,string[]>};
export const fresh=():Save=>({stars:0,completed:[],learned:[],sound:true,lastDaily:'',seen:{}});
export function load():Save{try{const stored=JSON.parse(localStorage.getItem(KEY)||'{}');return {...fresh(),...stored,seen:stored.seen||{}}}catch{return fresh()}}
export function save(data:Save){localStorage.setItem(KEY,JSON.stringify(data))}
