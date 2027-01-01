const device = document.querySelector('#device')
const runButton = document.querySelector('#run')
const stopButton = document.querySelector('#stop')
const status = document.querySelector('#status')
const results = document.querySelector('#results')
const report = document.querySelector('#report')

const deviceInfo = {
  userAgent: navigator.userAgent,
  platform: navigator.platform || 'unknown',
  hardwareConcurrency: navigator.hardwareConcurrency || null,
  deviceMemoryGiB: navigator.deviceMemory || null,
  screen: `${screen.width}x${screen.height} @ ${devicePixelRatio}x`,
  language: navigator.language
}
device.textContent = `Device: ${deviceInfo.platform}; logical CPU cores: ${deviceInfo.hardwareConcurrency ?? 'unknown'}; reported RAM: ${deviceInfo.deviceMemoryGiB ?? 'not exposed'} GiB; screen: ${deviceInfo.screen}`

let worker
let completed = []

function renderRow(result) {
  const row = document.createElement('tr')
  for (const value of [result.profile, result.medianMs == null ? '—' : `${result.medianMs} ms`, result.p95Ms == null ? '—' : `${result.p95Ms} ms`, result.error ? 'FAILED' : 'OK']) {
    const cell = document.createElement('td')
    cell.textContent = value
    row.append(cell)
  }
  results.append(row)
}

runButton.addEventListener('click', () => {
  if (worker) return
  completed = []
  results.replaceChildren()
  report.textContent = 'Benchmark running…'
  runButton.disabled = true
  stopButton.disabled = false
  status.textContent = 'Starting isolated Web Worker…'
  worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' })
  worker.onmessage = ({ data }) => {
    if (data.type === 'status') status.textContent = data.message
    if (data.type === 'result') {
      completed.push(data.result)
      renderRow(data.result)
      status.textContent = `Completed ${completed.length}/5 profiles.`
    }
    if (data.type === 'done') {
      const output = { device: deviceInfo, completedAt: new Date().toISOString(), results: completed }
      report.textContent = JSON.stringify(output, null, 2)
      status.textContent = 'Finished. Copy the local report if you want to record these results.'
      finish()
    }
    if (data.type === 'fatal') {
      status.textContent = `Benchmark stopped: ${data.message}`
      finish()
    }
  }
  worker.onerror = (event) => {
    status.textContent = `Worker error: ${event.message}`
    finish()
  }
  worker.postMessage({ samples: 5 })
})

stopButton.addEventListener('click', () => {
  if (worker) {
    worker.terminate()
    worker = undefined
    status.textContent = 'Stopped by user. Partial results are shown; they are not a complete benchmark.'
    report.textContent = JSON.stringify({ device: deviceInfo, incomplete: true, results: completed }, null, 2)
    finish()
  }
})

function finish() {
  worker?.terminate()
  worker = undefined
  runButton.disabled = false
  stopButton.disabled = true
}
