import React, { useEffect, useState } from 'react'
import Controls from '../components/Controls'
import TimelineChart from '../components/TimelineChart'
import SeverityTable from '../components/SeverityTable'
import MapImpact from '../components/MapImpact'
import Alerts from '../components/Alerts'
import '../components/styles.css'
const API = 'https://lambent-blini-607b09.netlify.app/.netlify/functions/api'

export default function App(){
  const [data, setData] = useState(null)
  const [regions, setRegions] = useState([])
  const [series, setSeries] = useState([])
  const [alerts, setAlerts] = useState([])
  const [selected, setSelected] = useState('USA')
  const [sigma, setSigma] = useState(2.5)

  useEffect(()=>{ (async()=>{
    const r = await fetch(`${API}/sample-data`); const j = await r.json();
    setData(j.data); setSigma(j.threshold_sigma); setRegions(j.data.regions.map(x=>x.iso3)); setSelected(j.data.regions[0].iso3)
  })() },[])

  async function runDetect(){
    const r = await fetch(`${API}/detect`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({data, threshold_sigma: sigma})})
    const j = await r.json()
    setRegions(j.regions)
    const a = await fetch(`${API}/alerts`); const aj = await a.json(); setAlerts(aj.alerts||[])
    runTimeline(selected)
  }

  async function runMap(){
    const r = await fetch(`${API}/heatmap`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({data, threshold_sigma: sigma})})
    const j = await r.json(); setRegions(j.regions)
  }

  async function runTimeline(regionCode){
    setSelected(regionCode)
    const r = await fetch(`${API}/timeline`, {method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({region: regionCode, data})})
    const j = await r.json(); setSeries(j.series)
  }

  return (<div style={{fontFamily:'Inter, system-ui, Arial', padding:24, maxWidth:1200, margin:'0 auto'}}>
    <h1>🌤️ Climate & Renewable Anomaly Detector</h1>
    <p style={{opacity:0.7}}>Detect abnormal generation vs weather-driven expectation. View maps, timelines, severity ranking, and alerts.</p>
    <Controls sigma={sigma} onSigma={setSigma} onDetect={runDetect} onMap={runMap} onRegion={runTimeline} regions={Array.isArray(regions)?regions.map(r=>r.iso3||r):[]} selected={selected} />
    <div className="layout-container">
  <div className="card-block">
    <TimelineChart series={series} />
    <Alerts alerts={alerts} />
  </div>

  <div className="card-block">
    <SeverityTable rows={Array.isArray(regions)?regions.filter(r=>r.impact_index==null):[]} onPick={r=>runTimeline(r.iso3)} />
    <MapImpact data={regions} />
  </div>
</div>

  </div>)
}
