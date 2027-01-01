import { argon2id } from 'hash-wasm'

const profiles = [
  { profile: 'OWASP 19 MiB / t=2 / p=1', memorySize: 19456, iterations: 2, parallelism: 1 },
  { profile: 'OWASP 46 MiB / t=1 / p=1', memorySize: 47104, iterations: 1, parallelism: 1 },
  { profile: 'OWASP 12 MiB / t=3 / p=1', memorySize: 12288, iterations: 3, parallelism: 1 },
  { profile: 'OWASP 9 MiB / t=4 / p=1', memorySize: 9216, iterations: 4, parallelism: 1 },
  { profile: 'OWASP 7 MiB / t=5 / p=1', memorySize: 7168, iterations: 5, parallelism: 1 }
]

const median = (values) => {
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[Math.floor(sorted.length / 2)]
}
const percentile95 = (values) => {
  const sorted = [...values].sort((a, b) => a - b)
  return sorted[Math.max(0, Math.ceil(sorted.length * 0.95) - 1)]
}

self.onmessage = async ({ data }) => {
  try {
    const samples = Math.min(5, Math.max(5, Number(data.samples) || 5))
    const password = 'AVENTURIO-KDF-BENCHMARK-DUMMY-ONLY'
    for (let index = 0; index < profiles.length; index += 1) {
      const profile = profiles[index]
      self.postMessage({ type: 'status', message: `Testing ${index + 1}/${profiles.length}: ${profile.profile}` })
      const durations = []
      for (let sample = 0; sample < samples + 1; sample += 1) {
        const salt = crypto.getRandomValues(new Uint8Array(16))
        const start = performance.now()
        await argon2id({
          password,
          salt,
          parallelism: profile.parallelism,
          iterations: profile.iterations,
          memorySize: profile.memorySize,
          hashLength: 32,
          outputType: 'binary'
        })
        const duration = performance.now() - start
        if (sample > 0) durations.push(duration)
      }
      const result = {
        profile: profile.profile,
        memoryKiB: profile.memorySize,
        iterations: profile.iterations,
        parallelism: profile.parallelism,
        samples: durations.length,
        medianMs: Math.round(median(durations)),
        p95Ms: Math.round(percentile95(durations))
      }
      self.postMessage({ type: 'result', result })
    }
    self.postMessage({ type: 'done' })
  } catch (error) {
    self.postMessage({ type: 'fatal', message: error instanceof Error ? error.message : String(error) })
  }
}
