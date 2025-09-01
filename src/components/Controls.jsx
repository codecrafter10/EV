import React from "react";
import { useEffect, useState } from 'react'
export default function Controls({ minMag, setMinMag, loading, onRefresh, onFit, lastUpdated }) {
  const [localMag, setLocalMag] = useState(minMag)

  useEffect(() => setLocalMag(minMag), [minMag])

  return (
    <div className="w-full max-w-5xl mx-auto px-4">
      <div className="bg-zinc-800/60 backdrop-blur rounded-2xl p-4 shadow-soft border border-zinc-700">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1">
            <label className="text-sm text-zinc-300">
              Minimum magnitude: <span className="font-semibold">{minMag.toFixed(1)}</span>
            </label>
            <input
              type="range"
              min={0}
              max={7}
              step={0.1}
              value={localMag}
              onChange={(e) => setLocalMag(parseFloat(e.target.value))}
              onMouseUp={() => setMinMag(localMag)}
              onTouchEnd={() => setMinMag(localMag)}
              className="w-full"
            />
            <p className="text-xs text-zinc-400 mt-1">Drag to filter markers by magnitude.</p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onRefresh}
              disabled={loading}
              className="px-4 py-2 rounded-xl bg-zinc-100 text-zinc-900 font-medium hover:bg-white disabled:opacity-60"
            >
              {loading ? 'Refreshing…' : 'Refresh'}
            </button>

            <button
              onClick={onFit}
              className="px-4 py-2 rounded-xl bg-zinc-700 text-zinc-100 font-medium hover:bg-zinc-600"
            >
              Fit to data
            </button>
          </div>
        </div>
        <div className="mt-2 text-xs text-zinc-400">
          Last updated: {lastUpdated ? new Date(lastUpdated).toLocaleString() : '—'}
        </div>
      </div>
    </div>
  )
}
