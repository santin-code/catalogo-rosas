'use client'

import { useState } from 'react'

interface Ramo {
  id: number
  nombre: string
  cantidad: number
  precio: number
  color: string
  descripcion: string
  imagen: string
}

const ramos: Ramo[] = [
  {
    id: 1,
    nombre: 'Ramo Clásico',
    cantidad: 12,
    precio: 45,
    color: 'Rojo',
    descripcion: 'Elegante ramo de 12 rosas rojas, perfecto para expresar amor.',
    imagen: '🌹'
  },
  {
    id: 2,
    nombre: 'Ramo Romántico',
    cantidad: 24,
    precio: 85,
    color: 'Rojo',
    descripcion: 'Impresionante ramo de 24 rosas rojas para ocasiones especiales.',
    imagen: '🌹'
  },
  {
    id: 3,
    nombre: 'Ramo Delicado',
    cantidad: 6,
    precio: 3000,
    color: 'Rosa',
    descripcion: 'Tierno ramo de 6 rosas rosadas, ideal para detalles especiales.',
    imagen: '🌸'
  },
  {
    id: 4,
    nombre: 'Ramo Elegante',
    cantidad: 12,
    precio: 48,
    color: 'Blanco',
    descripcion: 'Sofisticado ramo de 12 rosas blancas para eventos especiales.',
    imagen: '🤍'
  },
  {
    id: 5,
    nombre: 'Ramo Premium',
    cantidad: 50,
    precio: 165,
    color: 'Rojo',
    descripcion: 'Espectacular ramo de 50 rosas rojas para grandes celebraciones.',
    imagen: '🌹'
  },
  {
    id: 6,
    nombre: 'Ramo Amarillo',
    cantidad: 12,
    precio: 42,
    color: 'Amarillo',
    descripcion: 'Alegre ramo de 12 rosas amarillas que transmiten amistad y alegría.',
    imagen: '💛'
  },
  {
    id: 7,
    nombre: 'Ramo Combinado',
    cantidad: 18,
    precio: 68,
    color: 'Mixto',
    descripcion: 'Hermoso ramo de 18 rosas en colores variados.',
    imagen: '💐'
  },
  {
    id: 8,
    nombre: 'Ramo Mini',
    cantidad: 3,
    precio: 18,
    color: 'Rosa',
    descripcion: 'Pequeño pero encantador ramo de 3 rosas rosadas.',
    imagen: '🌸'
  },
  {
    id: 9,
    nombre: 'Ramo Luxury',
    cantidad: 100,
    precio: 320,
    color: 'Rojo',
    descripcion: 'Ramo de lujo con 100 rosas rojas para momentos inolvidables.',
    imagen: '🌹'
  }
]

export default function Home() {
  const [filtroColor, setFiltroColor] = useState<string>('Todos')
  const [ordenPrecio, setOrdenPrecio] = useState<string>('ninguno')

  const coloresUnicos = ['Todos', ...Array.from(new Set(ramos.map(r => r.color)))]

  let ramosFiltrados = filtroColor === 'Todos' 
    ? ramos 
    : ramos.filter(r => r.color === filtroColor)

  if (ordenPrecio === 'menor') {
    ramosFiltrados = [...ramosFiltrados].sort((a, b) => a.precio - b.precio)
  } else if (ordenPrecio === 'mayor') {
    ramosFiltrados = [...ramosFiltrados].sort((a, b) => b.precio - a.precio)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-rose-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-4xl font-bold text-rose-600 text-center flex items-center justify-center gap-3">
            <span className="text-5xl">🌹</span>
            Catálogo de Rosas
            <span className="text-5xl">🌹</span>
          </h1>
          <p className="text-center text-gray-600 mt-2">
            Encuentra el ramo perfecto para cada ocasión especial
          </p>
        </div>
      </header>

      {/* Filtros */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filtrar por color:
              </label>
              <select
                value={filtroColor}
                onChange={(e) => setFiltroColor(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              >
                {coloresUnicos.map(color => (
                  <option key={color} value={color}>{color}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ordenar por precio:
              </label>
              <select
                value={ordenPrecio}
                onChange={(e) => setOrdenPrecio(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-rose-500 focus:border-transparent"
              >
                <option value="ninguno">Sin ordenar</option>
                <option value="menor">Menor a mayor</option>
                <option value="mayor">Mayor a menor</option>
              </select>
            </div>
          </div>
        </div>

        {/* Grid de productos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {ramosFiltrados.map(ramo => (
            <div
              key={ramo.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300 transform hover:-translate-y-1"
            >
              <div className="bg-gradient-to-br from-rose-100 to-pink-100 p-12 flex items-center justify-center">
                <span className="text-8xl">{ramo.imagen}</span>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-gray-800">{ramo.nombre}</h3>
                  <span className="px-3 py-1 bg-rose-100 text-rose-700 rounded-full text-sm font-semibold">
                    {ramo.color}
                  </span>
                </div>
                <p className="text-gray-600 text-sm mb-4">{ramo.descripcion}</p>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <svg className="w-5 h-5 text-rose-500" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M10 2a6 6 0 00-6 6v3.586l-.707.707A1 1 0 004 14h12a1 1 0 00.707-1.707L16 11.586V8a6 6 0 00-6-6zM10 18a3 3 0 01-3-3h6a3 3 0 01-3 3z" />
                    </svg>
                    <span className="text-gray-700 font-medium">{ramo.cantidad} rosas</span>
                  </div>
                  <div className="text-3xl font-bold text-rose-600">
                    ${ramo.precio}
                  </div>
                </div>
                <button className="w-full bg-rose-600 hover:bg-rose-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-300 flex items-center justify-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  pedir por whatsapp
                </button>
              </div>
            </div>
          ))}
        </div>

        {ramosFiltrados.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-500 text-lg">No se encontraron ramos con ese filtro</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-white mt-16 border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <p className="text-center text-gray-600">
            🌹 Catálogo de Rosas - Flores frescas para cada ocasión especial
          </p>
        </div>
      </footer>
    </main>
  )
}
