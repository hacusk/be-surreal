import { useState } from 'react'
import { Dropzone } from './components/Dropzone'
import { Preview } from './components/Preview'
import { PositionButtons } from './components/PositionButtons'
import { download } from './hooks/useCompositor'
import type { ImageState, Position } from './types'
import styles from './App.module.css'

export default function App() {
  const [main, setMain] = useState<ImageState | null>(null)
  const [sub, setSub] = useState<ImageState | null>(null)
  const [position, setPosition] = useState<Position>('tl')

  const ready = main !== null && sub !== null

  function handleDownload() {
    download(main!, sub!, position)
  }

  return (
    <div className={styles.app}>
      <header>
        <h1>BeSurreal.</h1>
        <p>2枚の画像から、あの様式美をどうぞ。</p>
      </header>

      <main>
        <section className={styles.dropzones} aria-label="画像のアップロード">
          <Dropzone label="メイン画像" value={main} onLoad={setMain} />
          <Dropzone label="サブ画像" value={sub} onLoad={setSub} />
        </section>

        <section className={styles.previewSection} aria-label="プレビュー">
          <div className="section-title" aria-hidden="true">プレビュー</div>
          <Preview main={main} sub={sub} position={position} />
        </section>

        <section className={styles.controls} aria-label="設定とダウンロード">
          <PositionButtons value={position} onChange={setPosition} />
          <button
            type="button"
            className={styles.downloadBtn}
            disabled={!ready}
            onClick={handleDownload}
          >
            ダウンロード
          </button>
        </section>
      </main>
    </div>
  )
}
