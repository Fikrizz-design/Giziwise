import Link from "next/link";
const S=[["01","Foto piringmu","AI mengenali nasi, lauk, dan sayur lalu menghitung kalori dan gizinya."],["02","Susun rencana makan","Isi budget harian, dapat menu seminggu yang masuk akal di kantong."],["03","Tanya langsung","Konsultasi gizi dalam bahasa sehari-hari, jawabannya mengikuti catatan makanmu."]];
export default function P(){return(<div className="py-10">
<p className="text-chili font-semibold mb-3">Untuk makanan Indonesia, bukan menu bule</p>
<h1 className="font-head text-5xl md:text-7xl font-bold leading-[1.05] max-w-3xl">Tahu isi piringmu, tanpa ribet hitung.</h1>
<p className="mt-6 text-lg max-w-xl">Pecel, soto, plecing kangkung, sampai ayam taliwang. GiziWise membaca fotonya dan menjelaskan gizinya dengan jujur.</p>
<Link href="/coba" className="btn inline-block mt-8">Mulai analisis</Link>
<div className="mt-16 border-t-2 border-ink">{S.map(([n,t,d])=>(<div key={n} className="grid md:grid-cols-[80px_1fr_2fr] gap-2 md:gap-6 py-5 border-b border-ink/30"><span className="font-head text-3xl text-chili">{n}</span><h2 className="font-head text-2xl font-bold">{t}</h2><p>{d}</p></div>))}</div></div>)}
