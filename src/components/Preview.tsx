import { useState, useEffect, type CSSProperties } from 'react'
import type { ImageState, Position } from '../types'
import { currentTimeStr } from '../utils/time'
import styles from './Preview.module.css'

interface Props {
  main: ImageState | null
  sub: ImageState | null
  position: Position
}

const MARGIN_V = `calc(20 / 1560 * 100%)`
const MARGIN_H = `calc(20 / 1170 * 100%)`

const POSITIONS: Record<Position, CSSProperties> = {
  tl: { top: MARGIN_V, left: MARGIN_H },
  tr: { top: MARGIN_V, right: MARGIN_H },
  bl: { bottom: MARGIN_V, left: MARGIN_H },
  br: { bottom: MARGIN_V, right: MARGIN_H },
}

export function Preview({ main, sub, position }: Props) {
  const [time, setTime] = useState(currentTimeStr)

  useEffect(() => {
    const id = setInterval(() => setTime(currentTimeStr()), 30_000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className={styles.preview} role="img" aria-label="合成プレビュー">
      {main && sub ? (
        <>
          <img className={styles.main} src={main.dataUrl} alt="メイン画像" />
          <div
            className={styles.sub}
            style={{
              ...POSITIONS[position],
              aspectRatio: `${sub.image.naturalWidth} / ${sub.image.naturalHeight}`,
            }}
          >
            <img src={sub.dataUrl} alt="サブ画像" />
          </div>
          <div className={styles.logo} aria-hidden="true">BeSurreal.</div>
          <div className={styles.time} aria-hidden="true">{time}</div>
        </>
      ) : (
        <div className={styles.empty}>画像を2枚アップロードしてください</div>
      )}
    </div>
  )
}
