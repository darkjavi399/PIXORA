import React from 'react'
import { Button } from './components/Button'

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4">
      <h1 className="text-4xl font-bold mb-8">PIXORA</h1>
      <p className="text-lg text-gray-600 mb-8">Convierta archivos de manera rápida y sencilla.</p>
      <div className="flex space-x-4">
        <Button variant="default">PDF a JPG</Button>
        <Button variant="outline">PDF a PNG</Button>
        <Button variant="ghost">PDF a WebP</Button>
      </div>
    </div>
  )
}

export default App