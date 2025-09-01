import React from "react";
export function magColor(m) {
  if (m >= 6.5) return '#7f1d1d'; 
  if (m >= 5.5) return '#b91c1c';
  if (m >= 4.5) return '#dc2626';
  if (m >= 3.5) return '#ef4444';
  if (m >= 2.5) return '#f97316';
  if (m >= 1.5) return '#f59e0b';
  return '#22c55e';
}

export function magRadius(m) {
  return Math.max(3, Math.min(22, m * 4 + 4));
}
