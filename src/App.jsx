import React from "react";
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import MapView from './components/MapView'
import Controls from './components/Controls'

const FEED_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson'

export default function App() {
  const [quakes, setQuakes] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [minMag, setMinMag] = useState(2.5)
  const [lastUpdated, setLastUpdated] = useState(null)
  const [autoFitKey, setAutoFitKey] = useState(0)
  const timerRef = useRef(null)

  const fetchQuakes = useCallback(async () => {
    try {
      setLoading(true)
      setError('')
      const res = await fetch(FEED_URL)
      if (!res.ok) throw new Error(`Network error: ${res.status}`)
      const data = await res.json()
      const items = (data.features || []).map(f => {
        const [lon, lat, depth] = f.geometry?.coordinates || []
        return {
          id: f.id,
          mag: f.properties?.mag ?? 0,
          place: f.properties?.place,
          time: f.properties?.time,
          url: f.properties?.url,
          coords: [lat, lon],
          depth,
        }
      }).filter(Boolean)
      setQuakes(items)
      setLastUpdated(Date.now())
    } catch (e) {
      console.error(e)
      setError(e.message || 'Failed to load data')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchQuakes()
    timerRef.current = setInterval(fetchQuakes, 5 * 60 * 1000)
    return () => clearInterval(timerRef.current)
  }, [fetchQuakes])

  const filtered = useMemo(() => quakes.filter(q => (q.mag ?? 0) >= minMag), [quakes, minMag])
  const handleRefresh = () => fetchQuakes()
  const handleFit = () => setAutoFitKey(k => k + 1)

  return (
    <div className="min-h-screen pb-10 bg-gradient-to-b from-zinc-900 to-zinc-950">
      <header className="py-6">
        <div className="max-w-5xl mx-auto px-4">
          <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">🌍 Earthquake Visualizer</h1>
          <p className="text-zinc-400 mt-1">Recent global earthquake activity (USGS all-day feed)</p>
        </div>
      </header>

      <main className="space-y-6">
        <Controls
          minMag={minMag}
          setMinMag={setMinMag}
          loading={loading}
          onRefresh={handleRefresh}
          onFit={handleFit}
          lastUpdated={lastUpdated}
        />

        <div className="max-w-5xl mx-auto px-4 space-y-3">
          {error && (
            <div className="p-3 rounded-xl bg-red-500/10 border border-red-500 text-red-300 text-sm">{error}</div>
          )}

          <div className="flex items-center justify-between text-sm text-zinc-400">
            <div>Total earthquakes: <span className="text-zinc-200 font-medium">{quakes.length}</span></div>
            <div>Showing ≥ <span className="text-zinc-200 font-medium">{minMag.toFixed(1)}</span>: <span className="text-zinc-200 font-medium">{filtered.length}</span></div>
          </div>

          <MapView quakes={filtered} autoFitKey={autoFitKey} />

          <section className="mt-2 grid md:grid-cols-2 gap-3">
            <Legend />
            <Tips />
          </section>
        </div>
      </main>
      
      <footer className="mt-10 text-center text-xs text-zinc-600">
        Built with React, Tailwind & React-Leaflet — Data © USGS
      </footer>
    </div>
  )
}

function Legend() {
  const entries = [
    { label: 'M ≥ 6.5', color: '#7f1d1d' },
    { label: 'M ≥ 5.5', color: '#b91c1c' },
    { label: 'M ≥ 4.5', color: '#dc2626' },
    { label: 'M ≥ 3.5', color: '#ef4444' },
    { label: 'M ≥ 2.5', color: '#f97316' },
    { label: 'M ≥ 1.5', color: '#f59e0b' },
    { label: 'M < 1.5', color: '#22c55e' },
  ]
  return (
    <div className="rounded-2xl border border-zinc-700 p-4 bg-zinc-800/60 backdrop-blur">
      <div className="text-sm font-medium mb-2">Legend</div>
      <div className="flex flex-wrap gap-3">
        {entries.map(e => (
          <div key={e.label} className="flex items-center gap-2 text-xs">
            <span className="inline-block w-3 h-3 rounded-full" style={{ background: e.color }} />
            <span className="text-zinc-300">{e.label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Tips() {
  return (
    <div className="rounded-2xl border border-zinc-700 p-4 bg-zinc-800/60 backdrop-blur text-xs text-zinc-300">
      <div className="text-sm font-medium mb-2">Tips</div>
      <ul className="list-disc pl-5 space-y-1">
        <li>Use the slider to filter earthquakes by magnitude.</li>
        <li>Click a marker to view details and open the USGS page.</li>
        <li>Hit <span className="font-semibold">Fit to data</span> to auto-zoom to visible quakes.</li>
        <li>The data auto-refreshes every 5 minutes — use <span className="font-semibold">Refresh</span> for now.</li>
      </ul>
    </div>
  )
}
