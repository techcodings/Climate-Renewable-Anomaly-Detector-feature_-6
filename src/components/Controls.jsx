import React from 'react'
export default function Controls({sigma, onSigma, onDetect, onMap, onRegion, regions, selected}){
  return (<div style={{background:'#1112', padding:16, borderRadius:12}}>
    <h3>Detector Controls</h3>
    <div style={{display:'flex', gap:12, alignItems:'center', flexWrap:'wrap'}}>
      <label>Threshold σ <input type="number" step="0.1" value={sigma} onChange={e=>onSigma(Number(e.target.value))}/></label>
      <button onClick={onDetect}>Run Detection</button>
      <button onClick={onMap}>Build Heatmap</button>
      <label>Region 
        <select value={selected} onChange={e=>onRegion(e.target.value)}>
          {regions?.map(r=><option key={r} value={r}>{r}</option>)}
        </select>
      </label>
    </div>
  </div>)
}
