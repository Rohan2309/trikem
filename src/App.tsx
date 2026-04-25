
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "./store/useStore";
import logo from "./assets/logo.jpg";
import hero from "./assets/bodybuilder.jpg";
import fire from "./assets/firepro.jpg";
import immu from "./assets/immukem.png";
import tri from "./assets/triprotein2.png";

const products:any={
 fire:{name:"FIRE PRO Whey Gold",img:fire,tag:"Elite Performance Protein",points:["28g protein per scoop","WPC + WPI blend","Low carb / low fat","Sugar free formula","Electrolytes for hydration","Probiotics for gut health","Fast post-workout recovery"]},
 immu:{name:"IMMUKEM",img:immu,tag:"Daily Immunity Defense",points:["Vitamin A, C, E, B6, D3","Zinc + Selenium support","Tulsi, Amla, Giloy blend","Ashwagandha vitality support","Antioxidant protection","Supports active lifestyles","Daily wellness support"]},
 tri:{name:"Triprotein",img:tri,tag:"Nutrition With Immunity",points:["16g protein per serving","Colostrum support","13 vitamins","10 minerals","18 amino acids","Gluten free","Zero added sugar","Water soluble formula"]}
}

export default function App(){
 const {active,setActive}:any = useStore();
 const [open,setOpen]=useState(false);
 const keys=Object.keys(products);
 useEffect(()=>{
   const t=setInterval(()=>{
    const i=(keys.indexOf(active)+1)%keys.length;
    setActive(keys[i]);
   },4000);
   return ()=>clearInterval(t);
 },[active]);
 const p=products[active];

 return <div className="min-h-screen bg-black text-white">
<header className="sticky top-0 z-50 bg-black/70 backdrop-blur border-b border-white/10">
<div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
<img src={logo} className="h-12 md:h-14 object-contain"/>
<a href="https://wa.me/919830715270" target="_blank" className="bg-green-500 text-black px-5 py-2 rounded-full font-bold">WhatsApp</a>
</div>
</header>

<section className="relative overflow-hidden">
<img src={hero} className="absolute inset-0 w-full h-full object-cover opacity-20"/>
<div className="absolute inset-0 bg-gradient-to-r from-black via-black/90 to-transparent"/>
<div className="relative max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-10 items-center">
<div>
<p className="uppercase tracking-[0.35em] text-red-500 text-sm">Care That Never Quits</p>
<h1 className="text-5xl md:text-7xl font-black mt-4 leading-tight">Fuel Strength.<br/>Build Results.</h1>
<p className="mt-5 text-zinc-300 max-w-xl text-lg">Premium healthcare and sports nutrition solutions engineered for performance, recovery and wellness.</p>
<div className="mt-8 flex gap-4 flex-wrap">
<a href="#products" className="bg-red-600 px-6 py-3 rounded-full font-bold">Explore Products</a>
<a href="#contact" className="border border-white/20 px-6 py-3 rounded-full">Contact</a>
</div>
</div>
<motion.img key={active} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} src={p.img} className="w-full max-w-md mx-auto drop-shadow-2xl rounded-3xl"/>
</div>
</section>

<section id="products" className="max-w-7xl mx-auto px-4 py-20">
<h2 className="text-4xl md:text-5xl font-black text-center">Featured Products</h2>
<p className="text-center text-zinc-400 mt-3">Tap any product to view complete highlights</p>
<div className="flex flex-wrap justify-center gap-3 mt-8">
{keys.map((k:any)=><button key={k} onClick={()=>setActive(k)} className={`px-5 py-3 rounded-full font-semibold transition ${active===k?'bg-red-600':'bg-white/10 hover:bg-white/20'}`}>{products[k].name}</button>)}
</div>

<div className="grid md:grid-cols-2 gap-10 items-center mt-12">
<motion.img key={active+"img"} initial={{opacity:0,scale:.9}} animate={{opacity:1,scale:1}} src={p.img} onClick={()=>setOpen(true)} className="cursor-pointer rounded-3xl w-full max-w-md mx-auto border border-white/10"/>
<div>
<p className="text-red-500 uppercase tracking-widest">{p.tag}</p>
<h3 className="text-4xl md:text-5xl font-black mt-3">{p.name}</h3>
<ul className="mt-6 space-y-3">
{p.points.slice(0,5).map((x:string)=><li key={x} className="text-zinc-200">✓ {x}</li>)}
</ul>
<button onClick={()=>setOpen(true)} className="mt-8 bg-white text-black px-6 py-3 rounded-full font-bold">View Full Details</button>
</div>
</div>
</section>

<section className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-6">
{["Trusted Since 2018","Premium Formulations","Performance Driven"].map((t)=>(
<div key={t} className="rounded-3xl p-8 bg-white/5 border border-white/10 hover:border-red-500 transition">
<h4 className="text-2xl font-black">{t}</h4>
<p className="text-zinc-400 mt-3">Committed to quality, innovation and customer-focused wellness solutions.</p>
</div>
))}
</section>

<section className="max-w-7xl mx-auto px-4 py-20 grid md:grid-cols-2 gap-6">
<div className="rounded-3xl p-8 bg-white/5 border border-white/10">
<h4 className="text-2xl font-black">Kolkata Head Office</h4>
<p className="mt-4 text-zinc-300">255/31 N.S.C Bose Road, Kolkata - 700047</p>
</div>
<div className="rounded-3xl p-8 bg-white/5 border border-white/10">
<h4 className="text-2xl font-black">Howrah Branch Office</h4>
<p className="mt-4 text-zinc-300">17A College Road, Block C, Flat 202, Howrah - 711103</p>
</div>
</section>

<section className="max-w-7xl mx-auto px-4 pb-20">
<div className="rounded-3xl overflow-hidden border border-white/10">
<iframe className="w-full h-[380px]" src="https://www.google.com/maps?q=Howrah%20College%20Road&output=embed"></iframe>
</div>
</section>

<section id="contact" className="max-w-3xl mx-auto px-4 pb-24">
<div className="rounded-3xl p-8 bg-gradient-to-r from-red-600 to-orange-500 text-black">
<h4 className="text-4xl font-black">Send Inquiry</h4>
<form action="mailto:firepro.nutrition@gmail.com" method="post" encType="text/plain" className="space-y-4 mt-6">
<input className="w-full p-4 rounded-xl" placeholder="Name"/>
<input className="w-full p-4 rounded-xl" placeholder="Email"/>
<textarea className="w-full p-4 rounded-xl h-32" placeholder="Message"></textarea>
<button className="bg-black text-white px-6 py-3 rounded-full font-bold">Send</button>
</form>
</div>
</section>

<AnimatePresence>
{open && <motion.div initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4" onClick={()=>setOpen(false)}>
<motion.div initial={{scale:.9}} animate={{scale:1}} exit={{scale:.9}} className="bg-zinc-950 border border-white/10 rounded-3xl max-w-2xl w-full p-6" onClick={(e)=>e.stopPropagation()}>
<div className="grid md:grid-cols-2 gap-6 items-center">
<img src={p.img} className="rounded-2xl w-full"/>
<div>
<p className="text-red-500 uppercase">{p.tag}</p>
<h3 className="text-3xl font-black mt-2">{p.name}</h3>
<ul className="mt-5 space-y-2">{p.points.map((x:string)=><li key={x}>✓ {x}</li>)}</ul>
<button onClick={()=>setOpen(false)} className="mt-6 bg-white text-black px-5 py-2 rounded-full font-bold">Close</button>
</div>
</div>
</motion.div>
</motion.div>}
</AnimatePresence>

<a href="https://wa.me/919830715270" target="_blank" className="fixed bottom-6 right-6 bg-green-500 text-black px-5 py-4 rounded-full font-black shadow-2xl">Order Now</a>

</div>
}
