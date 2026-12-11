<template>
  <svg class="pointer-events-none absolute h-0 w-0 overflow-hidden" aria-hidden="true" focusable="false">
    <defs>
      <!-- Наследование и реализация: незакрашенный треугольник -->
      <marker
        id="uml-inheritance"
        viewBox="0 0 16 16"
        markerWidth="16"
        markerHeight="16"
        refX="15"
        refY="8"
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path d="M1,2 L15,8 L1,14 Z" fill="#FFFFFF" stroke="#111827" stroke-width="1.5" stroke-linejoin="miter" />
      </marker>
      <!-- Композиция: закрашенный ромб на конце целого (marker-start) -->
      <marker
        id="uml-composition"
        viewBox="0 0 18 12"
        markerWidth="18"
        markerHeight="12"
        refX="1"
        refY="6"
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path d="M1,6 L7,1 L13,6 L7,11 Z" fill="#111827" stroke="#111827" stroke-width="1" />
      </marker>
      <!-- Агрегация: пустой ромб на конце целого (marker-start) -->
      <marker
        id="uml-aggregation"
        viewBox="0 0 18 12"
        markerWidth="18"
        markerHeight="12"
        refX="1"
        refY="6"
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path d="M1,6 L7,1 L13,6 L7,11 Z" fill="#FFFFFF" stroke="#111827" stroke-width="1.5" />
      </marker>
      <!-- Зависимость: открытая стрелка -->
      <marker
        id="uml-arrow-open"
        viewBox="0 0 16 16"
        markerWidth="16"
        markerHeight="16"
        refX="15"
        refY="8"
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path d="M1,2 L15,8 L1,14" fill="none" stroke="#111827" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
      </marker>
      <!-- Синхронное сообщение и навигация: закрашенная стрелка -->
      <marker
        id="uml-arrow-filled"
        viewBox="0 0 16 16"
        markerWidth="16"
        markerHeight="16"
        refX="15"
        refY="8"
        orient="auto"
        markerUnits="userSpaceOnUse"
      >
        <path d="M1,2 L15,8 L1,14 Z" fill="#111827" stroke="#111827" stroke-width="1" />
      </marker>
    </defs>
  </svg>
</template>
