import React from 'react'
export default function Alerts({alerts}){
  return (<div style={{background:'#1112', padding:16, borderRadius:12, marginTop:16}}>
    <h3>Alerts</h3>
    {alerts?.length ? alerts.map((a,i)=>(
      <div key={i} style={{padding:8, border:'1px solid #555', borderRadius:8, marginBottom:6}}>
        <b>{a.type}</b> — {a.region} — sev {a.severity} — {a.message}
      </div>
    )): <div style={{opacity:0.7}}>No alerts yet</div>}
  </div>)
}
