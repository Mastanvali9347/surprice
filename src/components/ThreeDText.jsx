import { motion } from 'framer-motion'

export default function ThreeDText({ children, className = '', style = {}, depth = 8, color = '#fff' }) {
  const layers = Array.from({ length: depth }, (_, index) => ({
    id: index,
    offset: index * 1.2,
    opacity: 0.12 + index * 0.03,
  }))

  return (
    <motion.div
      className={`relative inline-block ${className}`.trim()}
      style={{ position: 'relative', display: 'inline-block', ...style }}
      initial={{ opacity: 0, y: 24, rotateX: 45 }}
      animate={{ opacity: 1, y: 0, rotateX: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      {layers.map((layer) => (
        <span
          key={layer.id}
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: `${layer.offset}px`,
            top: `${layer.offset}px`,
            color: color,
            opacity: layer.opacity,
            filter: 'blur(0.4px)',
            zIndex: 0,
            pointerEvents: 'none',
          }}
        >
          {children}
        </span>
      ))}
      <span style={{ position: 'relative', zIndex: 2, display: 'inline-block' }}>{children}</span>
    </motion.div>
  )
}
