'use client'
import {useState,useEffect} from 'react'
import {fortune} from './fortune.mjs'
const today=()=>new Date().toLocaleDateString('sv-SE')
function Cookie(){
 return <svg viewBox="0 0 340 215" aria-hidden="true">
 <ellipse cx="169" cy="198" rx="77" ry="8" fill="#dfb583" opacity=".38"/>
 <g stroke="#56281e" strokeWidth="5" strokeLinejoin="round">
 <path fill="#fffdf4" d="M200 88l109 -31 -4 24 14 17 -106 26z"/>
 <path fill="#bd5925" d="M65 135Q165 5 256 109L194 181Q181 193 161 172Z"/>
 <path fill="#ffbd4e" d="M157 24C99 23 63 67 47 125Q39 156 68 166L125 184Q142 189 145 169L151 127Q154 100 166 119L205 170Q217 184 232 169L267 126Q280 112 265 89Q219 18 157 24Z"/>
 <path fill="#ed852b" d="M154 113Q167 84 192 112L232 151 258 120Q267 108 266 92Q281 112 267 126L232 169Q217 184 205 170L166 119Q160 109 154 113Z" stroke="none"/>
 <path d="M74 103Q87 67 116 55" stroke="#ffe599" strokeWidth="11" strokeLinecap="round" fill="none"/>
 <path d="M126 92q9 13 18 0" fill="none" strokeLinecap="round"/>
 </g>
 <g fill="#50251d"><ellipse cx="105" cy="89" rx="5" ry="8"/><ellipse cx="161" cy="82" rx="5" ry="8"/></g>
 <g fill="#ff8060"><ellipse cx="94" cy="106" rx="11" ry="6"/><ellipse cx="177" cy="98" rx="11" ry="6"/></g>
 {[[37,62],[261,28],[298,158]].map(([x,y])=><path key={x} transform={'translate('+x+' '+y+')'} fill="#ffbf30" stroke="#682e1b" strokeWidth="3" d="M0 -16Q2 -2 13 0Q2 2 0 16Q-2 2 -13 0Q-2 -2 0 -16Z"/>)}
 </svg>
}
export default function Home(){
 const [day,setDay]=useState('')
 const [result,setResult]=useState(null)
 useEffect(()=>{setDay(today())},[])
 function open(e){
  e.preventDefault()
  const data=new FormData(e.currentTarget)
  const name=data.get('nickname').trim()
  const date=today()
  setDay(date)
  setResult({name,...fortune(date+'|'+name.normalize()+'|'+data.get('birth'))})
 }
 return <><header><b>✿ Lucky Cookie</b><time>{day.replaceAll('-',' . ')}</time></header>
 <main><Cookie/>
 {result?<section aria-live="polite">
 <h1>{result.name}님의 운세</h1><p>{result.message}</p>
 <article>{['연애운','금전운','학업운'].map((label,i)=><div key={label}>{label}<strong>{'★'.repeat(result.scores[i])}{'☆'.repeat(5-result.scores[i])}</strong></div>)}
 <aside>{['행운의 숫자','행운의 색','행운의 음식'].map((label,i)=><span key={label}>{label}<b>{result.lucky[i]}</b></span>)}</aside>
 <button onClick={()=>{setDay(today());setResult(null)}}>다시 하기</button></article></section>:
 <section><h1>오늘의 <em>포춘쿠키</em></h1><p>쿠키를 열어 오늘의 행운을 확인해 보세요!</p>
 <form onSubmit={open}><label>이름<input name="nickname" required pattern=".*\S.*" maxLength={12} placeholder="이름 또는 별명"/></label>
 <label>생년월일<input name="birth" required type="date" min="1900-01-01" max={day}/></label>
 <button>포춘쿠키 열기　✦</button></form></section>}
 <footer>입력한 정보는 저장되지 않아요.</footer></main></>
}
