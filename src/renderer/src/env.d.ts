/// <reference types="vite/client" />

interface Window {
  api: {
    minimize: () => void
    maximize: () => void
    close: () => void
    onFocus: (callback: (focused: boolean) => void) => void
  }
}
