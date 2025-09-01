import React from "react";
import { MapContainer, TileLayer, CircleMarker, Popup, useMap } from 'react-leaflet'
import { useEffect, useMemo } from 'react'
import { magColor, magRadius } from '../utils/magnitudeColor'

function FitBounds({ points }) {
  const map = useMap()
  useEffect(() => {
    if (!points?.length) return
    const latlngs = points.map(p => [p.coords[0], p.coords[1]])
    const bounds = L.latLngBounds(latlngs)
    map.fitBounds(bounds, { padding: [40, 40] })
  }, [points, map])
  return null
}

export default function MapView({ quakes, autoFitKey }) {
  const initialCenter = useMemo(() => [20, 0], [])

  return (
    <div className="h-[70vh] md:h-[72vh] w-full overflow-hidden rounded-2xl border border-zinc-700 shadow-soft">
      <MapContainer center={initialCenter} zoom={2} scrollWheelZoom={true} className="h-full">
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {quakes.map(q => (
          <CircleMarker
            key={q.id}
            center={[q.coords[0], q.coords[1]]}
            radius={magRadius(q.mag)}
            pathOptions={{ color: magColor(q.mag), fillColor: magColor(q.mag), fillOpacity: 0.6 }}
            stroke
            weight={1}
          >
            <Popup>
              <div className="text-sm">
                <div className="font-semibold">M{q.mag.toFixed(1)} — {q.place || 'Unknown location'}</div>
                <div className="text-xs text-zinc-600">Depth: {q.depth?.toFixed?.(1) ?? '—'} km</div>
                <div className="text-xs text-zinc-600">{new Date(q.time).toLocaleString()}</div>
                <a className="text-xs text-blue-600 underline" href={q.url} target="_blank" rel="noreferrer">USGS details</a>
              </div>
            </Popup>
          </CircleMarker>
        ))}

        {autoFitKey ? <FitBounds points={quakes} /> : null}
      </MapContainer>
    </div>
  )
}
