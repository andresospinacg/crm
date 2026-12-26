// Estilos del kanban por color de columna. Las clases van completas (sin
// armarlas con template strings) para que Tailwind las detecte al compilar.
export const kanbanColors = {
  gray: {
    header: 'bg-gray-100 text-gray-800',
    body: 'bg-gray-50',
    accent: 'border-l-gray-400',
    badge: 'bg-gray-200 text-gray-700',
  },
  blue: {
    header: 'bg-blue-100 text-blue-800',
    body: 'bg-blue-50/60',
    accent: 'border-l-blue-500',
    badge: 'bg-blue-200/70 text-blue-800',
  },
  green: {
    header: 'bg-green-100 text-green-800',
    body: 'bg-green-50/60',
    accent: 'border-l-green-500',
    badge: 'bg-green-200/70 text-green-800',
  },
  red: {
    header: 'bg-red-100 text-red-800',
    body: 'bg-red-50/60',
    accent: 'border-l-red-500',
    badge: 'bg-red-200/70 text-red-800',
  },
  pink: {
    header: 'bg-pink-100 text-pink-800',
    body: 'bg-pink-50/60',
    accent: 'border-l-pink-500',
    badge: 'bg-pink-200/70 text-pink-800',
  },
  orange: {
    header: 'bg-orange-100 text-orange-800',
    body: 'bg-orange-50/60',
    accent: 'border-l-orange-500',
    badge: 'bg-orange-200/70 text-orange-800',
  },
  amber: {
    header: 'bg-amber-100 text-amber-800',
    body: 'bg-amber-50/60',
    accent: 'border-l-amber-500',
    badge: 'bg-amber-200/70 text-amber-800',
  },
  yellow: {
    header: 'bg-yellow-100 text-yellow-800',
    body: 'bg-yellow-50/60',
    accent: 'border-l-yellow-500',
    badge: 'bg-yellow-200/70 text-yellow-800',
  },
  cyan: {
    header: 'bg-cyan-100 text-cyan-800',
    body: 'bg-cyan-50/60',
    accent: 'border-l-cyan-500',
    badge: 'bg-cyan-200/70 text-cyan-800',
  },
  teal: {
    header: 'bg-teal-100 text-teal-800',
    body: 'bg-teal-50/60',
    accent: 'border-l-teal-500',
    badge: 'bg-teal-200/70 text-teal-800',
  },
  violet: {
    header: 'bg-violet-100 text-violet-800',
    body: 'bg-violet-50/60',
    accent: 'border-l-violet-500',
    badge: 'bg-violet-200/70 text-violet-800',
  },
  purple: {
    header: 'bg-purple-100 text-purple-800',
    body: 'bg-purple-50/60',
    accent: 'border-l-purple-500',
    badge: 'bg-purple-200/70 text-purple-800',
  },
  black: {
    header: 'bg-gray-800 text-white',
    body: 'bg-gray-100',
    accent: 'border-l-gray-800',
    badge: 'bg-gray-600 text-white',
  },
}

export function kanbanColor(color) {
  return kanbanColors[color] || kanbanColors.gray
}
