// CATIA acceleration magnitude (m/s²) sampled every 4.5° at 3,000 rpm.
// Only the numeric series is included. The original workbook stays private.
function pistonChart(){
  const acceleration=[
    3947.483, 3944.413, 3933.982, 3916.057, 3889.841, 3854.236, 3807.863, 3749.096, 3676.093,
    3586.847, 3479.242, 3351.118, 3200.354, 3024.946, 2823.107, 2593.358, 2334.626, 2046.331,
    1728.471, 1381.683, 1007.291, 607.327, 184.533, 257.67, 715.234, 1183.556, 1657.576,
    2131.881, 2600.824, 3058.644, 3499.587, 3918.02, 4308.544, 4666.082, 4985.974, 5264.043,
    5496.662, 5680.8, 5814.061, 5894.716, 5921.718, 5894.716, 5814.061, 5680.8, 5496.662,
    5264.043, 4985.974, 4666.082, 4308.544, 3918.02, 3499.587, 3058.644, 2600.824, 2131.881,
    1657.576, 1183.556, 715.234, 257.67, 184.533, 607.327, 1007.291, 1381.683, 1728.471,
    2046.331, 2334.626, 2593.358, 2823.107, 3024.946, 3200.354, 3351.118, 3479.242, 3586.847,
    3676.093, 3749.096, 3807.863, 3854.236, 3889.841, 3916.057, 3933.982, 3944.413, 3947.836
  ]
  const massKg=0.488
  const peak=acceleration.indexOf(Math.max(...acceleration))
  const chart=document.createElement('div')
  chart.className='piston-chart'
  chart.innerHTML=`
    <div class="plot-title"><strong>Acceleration (m/s²)</strong><span>3,000 rpm</span></div>
    <div class="trace">
      <span>6,000</span><span>4,000</span><span>2,000</span><span>0</span>
      <svg viewBox="0 0 360 6000" preserveAspectRatio="none" role="img" aria-label="Acceleration in meters per second squared peaks at 180 degrees and reaches its lowest sampled values at 99 and 261 degrees.">
        <polyline fill="none" stroke="currentColor" stroke-width="2.5" vector-effect="non-scaling-stroke"/>
      </svg>
      <div class="probe"><i></i></div>
    </div>
    <div class="plot-scale" aria-hidden="true"><span>0°</span><span>90°</span><span>180°</span><span>270°</span><span>360°</span></div>
    <input type="range" min="0" max="360" step="4.5" aria-label="Crankshaft angle">
    <dl>
      <div><dt>Crank angle</dt><dd></dd></div>
      <div><dt>Acceleration</dt><dd></dd></div>
      <div><dt>Inertial load</dt><dd></dd></div>
    </dl>
    <div class="plot-title"><span>81 samples · 0.25 ms apart</span><button type="button">Show peak</button></div>`
  const slider=chart.querySelector('input')
  const probe=chart.querySelector('.probe')
  const [angle,acc,load]=chart.querySelectorAll('dd')
  const step=Number(slider.step)
  chart.querySelector('polyline').setAttribute('points',acceleration.map((a,i)=>[i*step,6000-a].join(',')).join(' '))
  function update(){
    const degrees=slider.valueAsNumber
    const a=acceleration[Math.round(degrees/step)]
    probe.style.left=degrees/3.6+'%'
    probe.firstElementChild.style.bottom=a/60+'%'
    angle.textContent=degrees+'°'
    acc.textContent=Math.round(a).toLocaleString('en-US')+' m/s²'
    load.textContent=(a*massKg/1000).toFixed(2)+' kN'
    slider.setAttribute('aria-valuetext',degrees+' degrees, '+acc.textContent+', '+load.textContent)
  }
  function reset(){slider.value=peak*step;update()}
  slider.addEventListener('input',update)
  chart.querySelector('button').onclick=reset
  reset()
  return chart
}
