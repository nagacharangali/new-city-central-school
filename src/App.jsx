import {lazy,Suspense,useEffect,useRef,useState} from 'react'
import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import {motion,MotionConfig} from 'framer-motion'
import * as d from './data'
gsap.registerPlugin(ScrollTrigger)
const Scene=lazy(()=>import('./Scene'))
const nav=['About','Academics','Campus','Admissions','Life','Faculty','Events','Contact']
const still=matchMedia('(prefers-reduced-motion: reduce)').matches

function Card({children,className=''}){
  return <motion.article className={'glass '+className} whileHover={{rotateX:6,rotateY:-6,y:-6}} style={{transformPerspective:800}}>{children}</motion.article>
}
function Form({title}){
  const [msg,setMsg]=useState('')
  return <form className="glass grid gap-3 max-w-xl" onSubmit={e=>{e.preventDefault();setMsg('This form is not connected yet. Please contact the school office.')}}>
    <h3 className="text-2xl">{title}</h3>
    <input required aria-label="Name" placeholder="Your name"/><input required type="tel" aria-label="Phone" placeholder="Phone number"/>
    <textarea aria-label="Message" placeholder="Class of interest and your question"/>
    <button className="btn main">Send enquiry</button><p role="status">{msg}</p>
  </form>
}
export default function App(){
  const root=useRef(),[open,setOpen]=useState(false)
  useEffect(()=>{
    if(still)return
    const lenis=new Lenis({anchors:true})
    lenis.on('scroll',ScrollTrigger.update)
    const tick=t=>lenis.raf(t*1000)
    gsap.ticker.add(tick)
    const mm=gsap.matchMedia()
    const ctx=gsap.context(()=>{
      gsap.from('.word',{yPercent:110,opacity:0,stagger:.15,duration:1.2,ease:'power4.out'})
      gsap.fromTo('.lit span',{opacity:.15},{opacity:1,stagger:.1,scrollTrigger:{trigger:'.lit',start:'top 80%',end:'bottom 45%',scrub:true}})
      gsap.utils.toArray('.reveal').forEach(el=>gsap.from(el,{clipPath:'inset(20% 20% 20% 20% round 2rem)',scale:1.15,scrollTrigger:{trigger:el,start:'top bottom',end:'center center',scrub:true}}))
      mm.add('(min-width:768px)',()=>{
        const t=document.querySelector('.track'),dist=()=>t.scrollWidth-t.parentElement.clientWidth
        gsap.to(t,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#campus',pin:true,scrub:1,start:'top top',end:()=>'+='+dist(),invalidateOnRefresh:true}})
      })
    },root)
    return ()=>{mm.revert();ctx.revert();gsap.ticker.remove(tick);lenis.destroy()}
  },[])
  return <MotionConfig reducedMotion="user"><div ref={root}>
    <header className="fixed inset-x-0 top-0 z-50 flex flex-wrap justify-between items-center gap-3 px-[6vw] py-4 bg-navy/80 backdrop-blur">
      <a href="#home" className="font-display font-bold">New City Central School</a>
      <button className="lg:hidden" aria-expanded={open} onClick={()=>setOpen(!open)}>Menu</button>
      <nav className={(open?'flex':'hidden')+' w-full flex-col gap-3 lg:flex lg:w-auto lg:flex-row'}>{nav.map(n=><a key={n} href={'#'+n.toLowerCase()} onClick={()=>setOpen(false)} className="hover:text-cyan">{n}</a>)}</nav>
    </header>
    <main>
      <section id="home" className="min-h-screen flex flex-col justify-end overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true"><Suspense fallback={null}><Scene still={still}/></Suspense></div>
        <div className="relative pointer-events-none">
          <h1 className="text-[clamp(2.5rem,8vw,7rem)] font-extrabold uppercase">{["Shaping","tomorrow's","leaders"].map(w=><span key={w} className="word inline-block mr-4">{w}</span>)}</h1>
          <p className="text-xl my-5">Discover. Learn. Innovate. Lead.</p>
          <div className="flex flex-wrap gap-3 pointer-events-auto"><a className="btn" href="#about">Explore our school</a><a className="btn main" href="#admissions">Admissions open</a></div>
        </div>
      </section>
      <section id="about">
        <h2 className="lit max-w-4xl">{'More than education. A future in the making.'.split(' ').map((w,i)=><span key={i}>{w} </span>)}</h2>
        <div className="grid md:grid-cols-3 gap-5">{[['Our mission','To help every child learn with confidence and character.'],['Our vision','A school where curiosity grows into leadership.'],['How we teach','Understanding first, practice next, then real-world use.']].map(([a,b])=><Card key={a}><h3 className="text-xl text-gold mb-2">{a}</h3><p>{b}</p></Card>)}</div>
        <dl className="grid grid-cols-2 md:grid-cols-4 gap-5 mt-10">{['Students','Teachers','Classrooms','Years'].map(s=><div key={s}><dd className="text-4xl font-display text-cyan">[00]</dd><dt>{s}</dt></div>)}</dl>
      </section>
      <section id="academics"><h2>Academic excellence</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{d.academics.map(([a,b])=><Card key={a}><h3 className="text-xl mb-2">{a}</h3><p className="opacity-75">{b}</p></Card>)}</div></section>
      <section id="campus" className="min-h-screen overflow-hidden"><h2>Campus experience</h2><div className="track">{d.campus.map((c,i)=><figure key={c} className="md:w-[40vw] h-[55vh] rounded-3xl flex items-end p-6 text-2xl font-display" style={{background:`linear-gradient(${120+i*35}deg,#2f6bff,#071033 60%,#5b3bb5)`}}><figcaption>{c}<small className="block text-sm font-sans opacity-70">[Add photo]</small></figcaption></figure>)}</div></section>
      <section id="admissions"><h2>Admissions {d.contact.year}</h2><div className="grid lg:grid-cols-2 gap-10"><ol className="grid gap-4">{d.admissions.map(([a,b],i)=><li key={a} className="glass"><h3 className="text-xl text-gold">{i+1}. {a}</h3><p>{b}</p></li>)}</ol><Form title="Apply or enquire"/></div></section>
      <section id="life"><h2>Student life</h2><div className="reveal rounded-3xl h-[60vh] grid place-items-center bg-gradient-to-br from-blue via-navy to-gold text-2xl">[Add a school event photo]</div><ul className="flex flex-wrap gap-3 mt-8">{d.life.map(x=><li key={x} className="btn">{x}</li>)}</ul></section>
      <section id="faculty"><h2>Faculty and leadership</h2><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">{d.people.map(p=><Card key={p}><div className="aspect-square rounded-xl bg-blue/30 mb-4"/><h3>[Name]</h3><p className="text-cyan">{p}</p></Card>)}</div></section>
      <section id="events"><h2>Events and news</h2><div className="grid md:grid-cols-3 gap-5">{d.events.map(e=><Card key={e}><h3 className="text-xl mb-2">{e}</h3><p className="opacity-75">[Date and details]</p></Card>)}</div></section>
      <section id="contact"><h2>Contact us</h2><div className="grid lg:grid-cols-2 gap-10"><address className="not-italic grid gap-3 content-start"><p>{d.contact.address}</p><p>{d.contact.phone}</p><p>{d.contact.email}</p><p>Admissions: {d.contact.phone}</p><p>{d.contact.social.join(', ')} [add links]</p><iframe title="School location map" loading="lazy" className="w-full h-64 rounded-2xl" src="https://maps.google.com/maps?q=New%20City%20Central%20School&output=embed"/></address><Form title="Send us a message"/></div></section>
    </main>
    <footer className="p-[6vw] border-t border-white/10 flex flex-wrap gap-4 justify-between"><span>© 2026 New City Central School</span>{nav.map(n=><a key={n} href={'#'+n.toLowerCase()}>{n}</a>)}</footer>
  </div></MotionConfig>
}
