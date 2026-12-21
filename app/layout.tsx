import "./globals.css";
import Link from "next/link";
import { Fraunces, Instrument_Sans } from "next/font/google";
const h=Fraunces({subsets:["latin"],variable:"--f-head"}),b=Instrument_Sans({subsets:["latin"],variable:"--f-body"});
export const metadata={title:"GiziWise AI",description:"Asisten gizi untuk makanan sehari-hari Indonesia"};
export default function L({children}:{children:React.ReactNode}){return(<html lang="id" className={`${h.variable} ${b.variable}`}><body>
<header className="border-b-2 border-ink"><nav className="max-w-4xl mx-auto flex items-center justify-between p-4"><Link href="/" className="font-head text-2xl font-bold">Gizi<span className="text-chili">Wise</span></Link>
<div className="flex gap-5 text-sm font-semibold"><Link href="/panduan">Panduan</Link><Link href="/coba" className="text-chili">Coba sekarang</Link></div></nav></header>
<main className="max-w-4xl mx-auto p-4">{children}</main>
<footer className="max-w-4xl mx-auto p-4 text-xs border-t border-ink/30 mt-16">Informasi umum, bukan pengganti saran dokter atau ahli gizi.</footer></body></html>)}
