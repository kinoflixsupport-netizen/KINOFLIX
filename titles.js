import { json } from "../_lib.js";
const titles=[
{id:"night-shadows",title:"NACHTSCHATTEN",type:"Film",genre:"Mystery · Action",year:2026,age:"16+",description:"Wenn die Lichter der Stadt erlöschen, entdeckt eine junge Ermittlerin eine Wahrheit, die alles verändert.",image:"photo-1519608487953-e999c86e7455",youtubeId:"ysz5S6PUM-U",tag:"KINOFLIX ORIGINAL"},
{id:"bloodhounds",title:"BLOODHOUNDS",type:"Serie",genre:"Action · Drama",year:2023,age:"16+",description:"Zwei junge Boxer geraten in eine gefährliche Welt aus Schulden, Loyalität und Überleben.",image:"photo-1517841905240-472988babdf9",youtubeId:"ysz5S6PUM-U"},
{id:"outer-banks",title:"OUTER BANKS",type:"Serie",genre:"Abenteuer · Drama",year:2024,age:"16+",description:"Eine Gruppe Freunde jagt einem Geheimnis nach, das ihre Heimat für immer verändern könnte.",image:"photo-1500530855697-b586d89ba3ee",youtubeId:"ysz5S6PUM-U"},
{id:"forever-purge",title:"THE FOREVER PURGE",type:"Film",genre:"Thriller · Horror",year:2021,age:"18+",description:"Als eine Nacht ohne Regeln nicht enden will, kämpfen Fremde um einen sicheren Ort.",image:"photo-1509248961158-e54f6934749c",youtubeId:"ysz5S6PUM-U"},
{id:"percy-jackson",title:"PERCY JACKSON",type:"Serie",genre:"Fantasy · Abenteuer",year:2024,age:"12+",description:"Ein junger Held entdeckt eine Welt voller Mythen, Monster und unglaublicher Kräfte.",image:"photo-1518709268805-4e9042af9f23",youtubeId:"ysz5S6PUM-U"},
{id:"sweet-home",title:"SWEET HOME",type:"Serie",genre:"Horror · Fantasy",year:2023,age:"16+",description:"Die Bewohner eines Wohnblocks müssen zusammenhalten, als sich die Welt draußen verändert.",image:"photo-1518837695005-2083093ee35b",youtubeId:"ysz5S6PUM-U"},
{id:"cashero",title:"CASHERO",type:"Serie",genre:"Action · Comedy",year:2025,age:"12+",description:"Ein ganz normaler Mann bekommt plötzlich Kräfte – und eine Menge Probleme.",image:"photo-1500534623283-312aade485b7",youtubeId:"ysz5S6PUM-U"},
{id:"titans",title:"TITANS",type:"Serie",genre:"Action · Sci-Fi",year:2023,age:"16+",description:"Junge Helden schließen sich zusammen und stellen sich einer Bedrohung, die niemand allein besiegen kann.",image:"photo-1470252649378-9c29740c9fa8",youtubeId:"ysz5S6PUM-U"},
{id:"weak-hero",title:"WEAK HERO",type:"Serie",genre:"Action · Drama",year:2022,age:"16+",description:"Ein stiller Schüler setzt Verstand und Mut ein, um sich gegen Gewalt zu behaupten.",image:"photo-1523240795612-9a054b0db644",youtubeId:"ysz5S6PUM-U"}
];
export async function onRequestGet({request}) {
 const q=(new URL(request.url).searchParams.get("q")||"").trim().toLowerCase();
 const type=(new URL(request.url).searchParams.get("type")||"").toLowerCase();
 return json({titles:titles.filter(t=>(!q||(t.title+" "+t.genre+" "+t.description).toLowerCase().includes(q))&&(!type||t.type.toLowerCase()===type))});
}
