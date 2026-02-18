# Catálogo de Ramos de Rosas 🌹

Una hermosa aplicación web construida con Next.js que muestra un catálogo de ramos de rosas con diferentes cantidades y precios.

## Características

- ✨ Diseño moderno y responsivo con Tailwind CSS
- 🎨 Filtros por color de rosas
- 💰 Ordenamiento por precio (menor a mayor / mayor a menor)
- 📱 Diseño adaptable a móviles, tablets y desktop
- 🌹 Catálogo con 9 ramos diferentes
- 🛒 Botones de "Agregar al carrito" (interfaz)

## Ramos disponibles

El catálogo incluye:
- Ramo Clásico (12 rosas rojas) - $45
- Ramo Romántico (24 rosas rojas) - $85
- Ramo Delicado (6 rosas rosadas) - $28
- Ramo Elegante (12 rosas blancas) - $48
- Ramo Premium (50 rosas rojas) - $165
- Ramo Amarillo (12 rosas amarillas) - $42
- Ramo Combinado (18 rosas mixtas) - $68
- Ramo Mini (3 rosas rosadas) - $18
- Ramo Luxury (100 rosas rojas) - $320

## Instalación

1. Instala las dependencias:
```bash
npm install
```

2. Inicia el servidor de desarrollo:
```bash
npm run dev
```

3. Abre [http://localhost:3000](http://localhost:3000) en tu navegador

## Scripts disponibles

- `npm run dev` - Inicia el servidor de desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm start` - Inicia el servidor de producción
- `npm run lint` - Ejecuta el linter

## Tecnologías utilizadas

- **Next.js 14** - Framework de React
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos y diseño
- **React** - Biblioteca de UI

## Estructura del proyecto

```
catalogo-rosas/
├── app/
│   ├── page.tsx       # Página principal con el catálogo
│   ├── layout.tsx     # Layout principal
│   └── globals.css    # Estilos globales
├── public/            # Archivos estáticos
├── package.json       # Dependencias
├── tsconfig.json      # Configuración de TypeScript
├── tailwind.config.js # Configuración de Tailwind
└── next.config.js     # Configuración de Next.js
```

## Personalización

Puedes personalizar el catálogo editando el array `ramos` en `app/page.tsx`:

```typescript
const ramos: Ramo[] = [
  {
    id: 1,
    nombre: 'Tu Ramo',
    cantidad: 12,
    precio: 50,
    color: 'Rojo',
    descripcion: 'Tu descripción',
    imagen: '🌹'
  },
  // ... más ramos
]
```

## Licencia

Este proyecto es de código abierto y está disponible para uso personal o comercial.
