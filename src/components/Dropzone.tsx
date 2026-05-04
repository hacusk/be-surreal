import { useState, type DragEvent, type ChangeEvent } from 'react'
import type { ImageState } from '../types'
import styles from './Dropzone.module.css'

interface Props {
  label: string
  value: ImageState | null
  onLoad: (state: ImageState) => void
}

export function Dropzone({ label, value, onLoad }: Props) {
  const [dragging, setDragging] = useState(false)

  function handleFile(file: File | undefined) {
    if (!file || !file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = (e) => {
      const dataUrl = e.target!.result as string
      const img = new Image()
      img.onload = () => onLoad({ dataUrl, image: img })
      img.src = dataUrl
    }
    reader.readAsDataURL(file)
  }

  function onDragOver(e: DragEvent) {
    e.preventDefault()
    setDragging(true)
  }

  function onDragLeave() {
    setDragging(false)
  }

  function onDrop(e: DragEvent) {
    e.preventDefault()
    setDragging(false)
    handleFile(e.dataTransfer.files[0])
  }

  function onChange(e: ChangeEvent<HTMLInputElement>) {
    handleFile(e.target.files?.[0])
  }

  const cls = [
    styles.dropzone,
    dragging && styles.dragover,
    value && styles.hasImage,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <label
      className={cls}
      onDragOver={onDragOver}
      onDragLeave={onDragLeave}
      onDrop={onDrop}
      aria-label={`${label}をアップロード（ドラッグ or クリック）`}
    >
      {value ? (
        <img className={styles.image} src={value.dataUrl} alt={label} />
      ) : (
        <div className={styles.label} aria-hidden="true">
          <strong>{label}</strong>
          ドラッグ or クリック
        </div>
      )}
      <input
        type="file"
        accept="image/*"
        onChange={onChange}
        style={{ display: 'none' }}
      />
    </label>
  )
}
