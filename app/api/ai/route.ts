import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
export const maxDuration = 60;
const KEY=process.env.GEMINI_API_KEY,MODEL=process.env.GEMINI_MODEL||"gemini-2.0-flash";
const U=process.env.NEXT_PUBLIC_SUPABASE_URL,K=process.env.SUPABASE_SERVICE_KEY;
const db=U&&K?createClient(U,K):null;
const SYS="Kamu ahli gizi Indonesia. Jawab dalam bahasa Indonesia yang hangat dan ringkas. Kenali makanan lokal (nasi, tempe, plecing kangkung, ayam taliwang, soto). Beri angka perkiraan, akui ketidakpastian, dan sarankan ke dokter untuk kondisi medis.";
async function ai(parts:any[],json:boolean){
 const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${KEY}`,{method:"POST",headers:{"Content-Type":"application/json"},
 body:JSON.stringify({systemInstruction:{parts:[{text:SYS}]},contents:[{role:"user",parts}],generationConfig:json?{responseMimeType:"application/json"}:{}})});
 if(!r.ok)throw new Error("Layanan AI error "+r.status);
 const d=await r.json();return d.candidates?.[0]?.content?.parts?.[0]?.text??"";
}
export async function POST(req:NextRequest){
 try{
  const b=await req.json();
  if(b.mode==="history"){
   if(!db)return NextResponse.json({rows:[]});
   const {data}=await db.from("meals").select("*").eq("device_id",b.device).order("created_at",{ascending:false}).limit(14);
   return NextResponse.json({rows:data??[]});
  }
  if(!KEY)return NextResponse.json({error:"GEMINI_API_KEY belum diisi"},{status:500});
  if(b.mode==="photo"){
   const t=await ai([{text:'Analisis makanan di foto. Balas JSON: {"makanan":[{"nama":"","porsi":"","kalori":0,"protein_g":0,"karbo_g":0,"lemak_g":0}],"total_kalori":0,"skor":1-10,"catatan":"","saran":""}. Jika bukan makanan, makanan=[] dan jelaskan di catatan.'},{inline_data:{mime_type:b.mime,data:b.image}}],true);
   const j=JSON.parse(t);
   if(db&&j.makanan?.length)await db.from("meals").insert({device_id:b.device,kalori:j.total_kalori,skor:j.skor,ringkasan:j.makanan.map((m:any)=>m.nama).join(", ")});
   return NextResponse.json(j);
  }
  if(b.mode==="plan"){
   const t=await ai([{text:`Buat rencana makan 7 hari. Budget Rp${b.budget}/hari untuk ${b.people} orang. Tujuan: ${b.goal}. Pakai bahan murah dan mudah di pasar Indonesia. Balas JSON: {"hari":[{"hari":"Senin","menu":[{"waktu":"Pagi","menu":"","biaya":0}],"total":0}],"tips":""}`}],true);
   return NextResponse.json(JSON.parse(t));
  }
  if(b.mode==="chat"){
   const h=(b.history||[]).map((m:any)=>`${m.r==="u"?"Pengguna":"Ahli gizi"}: ${m.t}`).join("\n");
   return NextResponse.json({reply:await ai([{text:`${h}\nPengguna: ${b.text}\nAhli gizi:`}],false)});
  }
  return NextResponse.json({error:"mode tidak dikenal"},{status:400});
 }catch(e:any){return NextResponse.json({error:e.message||"Gagal"},{status:500})}
}
