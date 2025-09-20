import {useEffect,useState} from 'react'
export default function Countdown({target}){
  const [t,setT]=useState({d:0,h:0,m:0,s:0})
  useEffect(()=>{
    const tick=()=>{
      const now=new Date(), end=new Date(target)
      let diff=end-now; if(diff<0) diff=0
      const d=Math.floor(diff/(1000*60*60*24))
      const h=Math.floor(diff/(1000*60*60)%24)
      const m=Math.floor(diff/(1000*60)%60)
      const s=Math.floor(diff/1000%60)
      setT({d,h,m,s})
    }
    tick(); const id=setInterval(tick,1000); return()=>clearInterval(id)
  },[target])
  return <div className='countdown'><div><strong>{t.d}</strong><span>gün</span></div><div><strong>{t.h}</strong><span>saat</span></div><div><strong>{t.m}</strong><span>dakika</span></div><div><strong>{t.s}</strong><span>saniye</span></div></div>
}