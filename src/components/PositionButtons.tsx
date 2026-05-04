import type { Position } from '../types'
import styles from './PositionButtons.module.css'

const OPTIONS: { pos: Position; label: string }[] = [
  { pos: 'tl', label: '左上' },
  { pos: 'tr', label: '右上' },
  { pos: 'bl', label: '左下' },
  { pos: 'br', label: '右下' },
]

interface Props {
  value: Position
  onChange: (pos: Position) => void
}

export function PositionButtons({ value, onChange }: Props) {
  return (
    <div className={styles.group}>
      <div className="section-title" id="position-label">小窓の位置</div>
      <div className={styles.buttons} role="group" aria-labelledby="position-label">
        {OPTIONS.map(({ pos, label }) => (
          <button
            key={pos}
            type="button"
            className={`${styles.button}${value === pos ? ` ${styles.active}` : ''}`}
            aria-pressed={value === pos}
            onClick={() => onChange(pos)}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}
