<template>
  <div class="relative">
    <div :class="[
      'rounded-xl p-8 text-center transform transition-all duration-300',
      variant === 'gradient' ? 'bg-linear-to-br from-purple-500 to-indigo-600 text-white shadow-2xl' : 'bg-white shadow-lg'
    ]">
      <!-- Título -->
      <h2 :class="[
        'text-sm font-medium mb-2',
        variant === 'gradient' ? 'text-purple-100' : 'text-gray-500'
      ]">
        {{ title }}
      </h2>

      <!-- Balance -->
      <div class="mb-4">
        <p :class="[
          'text-5xl font-bold mb-1',
          variant === 'gradient' ? 'text-white' : 'text-gray-800'
        ]">
          {{ displayBalance }}
        </p>
        <p v-if="showDecimals" :class="[
          'text-lg',
          variant === 'gradient' ? 'text-purple-100' : 'text-gray-500'
        ]">
          {{ decimals }}
        </p>
      </div>

      <!-- Info adicional -->
      <div v-if="subtitle" :class="[
        'text-sm',
        variant === 'gradient' ? 'text-purple-100' : 'text-gray-600'
      ]">
        {{ subtitle }}
      </div>

      <!-- Slot para contenido adicional -->
      <div v-if="$slots.actions" class="mt-6">
        <slot name="actions"></slot>
      </div>
    </div>

    <!-- Badge de cambio (opcional) -->
    <div v-if="change" 
         :class="[
           'absolute top-4 right-4 px-3 py-1 rounded-full text-sm font-semibold',
           changeClass
         ]">
      {{ change > 0 ? '+' : '' }}{{ change }}%
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  balance: {
    type: Number,
    default: 0
  },
  title: {
    type: String,
    default: 'Saldo Disponible'
  },
  subtitle: {
    type: String,
    default: ''
  },
  variant: {
    type: String,
    default: 'gradient', // 'gradient' | 'simple'
    validator: (value) => ['gradient', 'simple'].includes(value)
  },
  showDecimals: {
    type: Boolean,
    default: false
  },
  change: {
    type: Number,
    default: null
  }
});

const displayBalance = computed(() => {
  const parts = props.balance.toLocaleString('es-CO', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).split(',');
  
  return `$${parts[0]}`;
});

const decimals = computed(() => {
  const formatted = props.balance.toFixed(2);
  const parts = formatted.split('.');
  return parts[1] ? `.${parts[1]} COP` : '.00 COP';
});

const changeClass = computed(() => {
  if (props.change === null) return '';
  if (props.change > 0) return 'bg-green-100 text-green-700';
  if (props.change < 0) return 'bg-red-100 text-red-700';
  return 'bg-gray-100 text-gray-700';
});
</script>
