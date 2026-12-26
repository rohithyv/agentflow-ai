import {useState,useEffect,Fragment} from 'react'
import {createRoot} from 'react-dom/client'
import {Workflow, ShieldCheck, BrainCircuit, Bug, CodeXml, ScanEye, ArrowRight, Play, Download, FileCode2, Activity, Check, FlaskConical, Cpu, GitCompare, RotateCcw} from 'lucide-react'
import {roles, samples, demo, run, type State} from './workflow'
import {load} from './live'
import './style.css'

const icons = [BrainCircuit,Bug,CodeXml,ScanEye]
const labels = ['Define tasks','Find defects','Propose fix','Review changes']
function save(name:string,text:string){
  const a=document.createElement('a')
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}))
  a.download=name
  a.click()
  setTimeout(()=>URL.revokeObjectURL(a.href),1000)
}

function Code({text,other}:{text:string,other:string}){
  const lines=other.split('\n')
  return <pre>{text.split('\n').map((line,i)=><div key={i} className={lines.includes(line)?'':'changed'}><span>{i+1}</span>{line||' '}</div>)}</pre>
}

function App(){
  const [live,setLive]=useState(false), [gpu,setGpu]=useState('Checking WebGPU…')
  const [source,setSource]=useState(samples[0].source), [result,setResult]=useState<State>()
  const [busy,setBusy]=useState(false), [error,setError]=useState(''), [approved,setApproved]=useState(false)
  const [progress,setProgress]=useState<number>()
  const index=samples.findIndex(s=>s.source===source)
  useEffect(()=>{
    const gpuApi=(navigator as Navigator & {gpu?:{requestAdapter():Promise<unknown>}}).gpu
    if (!gpuApi) setGpu('WebGPU unavailable in this browser.')
    else gpuApi.requestAdapter().then(a=>setGpu(a?'':'No compatible GPU found.')).catch(()=>setGpu('GPU access denied.'))
    void analyze()
  },[])
  function reset(){setResult(undefined);setError('');setApproved(false)}
  async function analyze(input=source){
    reset();setBusy(true)
    try {
      const agent=live?await load(setProgress):demo
      setProgress(undefined)
      setResult(await run(input,agent,setResult))
    } catch(e){setError(String(e));setResult(undefined)}
    finally {setProgress(undefined);setBusy(false)}
  }
  const done=result?.status==='complete', blocked=result?.status==='blocked'
  const mode=live?'Live AI':'Sample demo'
  const report = result && ['AgentFlow AI • '+mode,'Original syntax: '+(result.originalIssue||'No parser errors'),
    ...result.steps.map(s=>s.role+' — '+(s.role==='Developer'?s.issue||'No parser errors':s.text)),
    'Static analysis only. No Python executed.'].join('\n\n')
  return <>
    <header><nav><b className="logo"><i><Workflow/></i>AgentFlow <em>AI</em></b><small><ShieldCheck/> Runs in your browser</small></nav></header>
    <main>
      <section className="bar"><div><h1>Code review workspace</h1><p>Four agents inspect, repair and review your Python code.</p></div>
        <div className="toggle">{[false,true].map(v=><button key={String(v)} disabled={busy} className={live===v?'selected':''} onClick={()=>{if(v!==live){reset();setLive(v)}}}>{v?<Cpu/>:<FlaskConical/>}{v?'Live AI':'Sample demo'}</button>)}</div>
      </section>
      <section className="flow">{roles.map((role,i)=>{
        const Icon=icons[i], active=result?.active===role
        return <Fragment key={role}>{i>0&&<ArrowRight/>}<article className={'r'+i+(active?' active':'')}><i><Icon/></i><div><b>{role}</b><p>{labels[i]}</p></div>
        {result?.steps.some(s=>s.role===role&&!s.issue)&&<Check className="ok"/>}</article></Fragment>
      })}</section>
      <section className="grid">
        <article><h2><FileCode2/>Python input<button className="right" disabled={busy} title="Reset sample" onClick={()=>{reset();setSource(samples[Math.max(index,0)].source)}}><RotateCcw/></button></h2>
        <select aria-label="Sample bug" disabled={busy} value={index} onChange={e=>{const input=samples[+e.target.value].source;reset();setSource(input);if(!live)void analyze(input)}}>
          <option disabled value={-1}>Custom code</option>{samples.map((s,i)=><option value={i} key={i}>{s.title}</option>)}</select>
        <div className="editor"><pre id="lines">{source.split('\n').map((_,i)=>i+1).join('\n')}</pre>
        <textarea aria-label="Python code" spellCheck={false} disabled={busy} value={source} onScroll={e=>document.getElementById('lines')!.scrollTop=e.currentTarget.scrollTop} wrap="off" onChange={e=>{reset();setSource(e.target.value)}}/></div>
        <footer><p>{live?gpu||'Qwen2.5-Coder 0.5B · Model downloads on first run (~1 GB GPU memory).':index<0?'Switch to Live AI for custom code.':'Preset results · No model required'}</p>
        <button className="primary" disabled={busy||!source.trim()||(live?!!gpu:index<0)} onClick={()=>analyze()}><Play/>{busy?'Running…':live?'Run live AI':'Run demo'}</button></footer>
        {progress!==undefined&&<footer>Loading model {Math.round(progress*100)}%<progress value={progress} max="1"/></footer>}
        </article>
        <article><h2><Activity/>Agent timeline <small className={'right '+(done?'ok':blocked||error?'bad':'')}>{done?'Complete':blocked?'Blocked':busy?'Running':error?'Failed':'Ready'}</small></h2>
        {error&&<p className="bad notice">{error} Try the sample demo.</p>}
        <div className="timeline">{(result?.steps||[]).map((s,i)=><div key={i} className={'r'+roles.indexOf(s.role)}><b>{s.role}{i===3&&s.role==='Developer'?' · Retry':''}</b>
          <p className={s.issue?'bad':''}>{s.role==='Developer'?s.issue||'Proposed fix passed the Python syntax check.':s.text}</p></div>)}
          {!result?.steps.length&&!error&&<p>{busy?'Preparing agents…':'Run a review to see each agent’s findings.'}</p>}
          {result?.active&&<p>{result.active} is working…</p>}
        </div>
        <footer><p>Static checks only · Python never runs</p><button disabled={!report||busy} onClick={()=>report&&save('analysis.txt',report)}><Download/>Report</button></footer>
        </article>
      </section>
      {result&&(done||blocked)&&<article className="compare"><h2><GitCompare/>Code comparison <small className="right">{mode}</small></h2>
      <div className="grid">{[result.source,result.code].map((text,i)=><div key={i}><h3>{i?'Proposed fix':'Original'}<small className={(i?blocked:result.originalIssue)?'bad':'ok'}>{(i?result.steps.at(-1)?.issue:result.originalIssue)||'Syntax passed'}</small></h3><Code text={text} other={i?result.source:result.code}/></div>)}</div>
      <footer>{done?<label><input type="checkbox" checked={approved} onChange={e=>setApproved(e.target.checked)}/> I reviewed and approve this fix</label>:<p className="bad">Retry failed. Export blocked.</p>}
      <button className="primary" disabled={!done||!approved} onClick={()=>save('corrected.py',result.code)}><Download/>Download .py</button></footer></article>}
    </main></>
}
createRoot(document.getElementById('root')!).render(<App/>)
