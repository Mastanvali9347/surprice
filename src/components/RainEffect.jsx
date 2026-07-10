import { useMemo } from 'react'
import './RainEffect.css'

export default function RainEffect({ count = 70, intensity = 'medium' }) {
  const drops = useMemo(
    () =>
      Array.from({ length: count }, (_, index) => ({
        id: index,
        left: `${(index * 37) % 100}%`,
        delay: `${Math.random() * 2}s`,
        duration: `${0.8 + Math.random() * 1.3}s`,
        width: `${0.8 + Math.random() * 1.4}px`,
        height: `${8 + Math.random() * 10}px`,
        opacity: 0.12 + Math.random() * 0.24,
      })),
    [count]
  )

  return (
    <div className={`rain-layer rain-${intensity}`} aria-hidden="true">
      {drops.map((drop) => (
        <span
          key={drop.id}
          className="rain-drop"
          style={{
            left: drop.left,
            animationDelay: drop.delay,
            animationDuration: drop.duration,
            width: drop.width,
            height: drop.height,
            opacity: drop.opacity,
          }}
        />
      ))}
    </div>
  )
}
