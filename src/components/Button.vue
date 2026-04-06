<script setup>
import { PhSpinner } from '@phosphor-icons/vue'
const props = defineProps({
  variant: {
    type: String,
    default: 'primary' 
  },
  
  icon: {
    type: String,
    default: null
  },
  
  badge: {
    type: [String, Number], 
    default: null
  },

  iconOnly: {
    type: Boolean,
    default: false
  },

  disabled: {
    type: Boolean,
    default: false
  },

  size: {
    type: String,
    default: 'medium'
  },

  fullwidth: {
    type: Boolean,
    default: false
  },

  loading: {
    type: Boolean,
    default: false
  }
})
</script>
<template>
  <!-- Le HTML du bouton -->
   <button type="button" class="btn" :class="[`btn-${variant}`,{'icon-only':iconOnly}, `btn-${size}`,{'fullwidth':fullwidth}]" :disabled="disabled||loading">
    <!-- Icône du bouton -->
    <span v-if="loading" class="btn-icon loading">
        <PhSpinner class="spin-animation" :size="18" weight="bold"/>
    </span>
    <span v-else-if="$slots.lefticon" class="btn-icon">
        <slot name="lefticon"></slot>
    </span>
    <!-- Le texte du bouton -->
    <slot></slot>
    <!-- Le badge du bouton -->
    <span v-if="badge" class="badge">
        {{ badge }}
    </span>
    <span v-if="$slots.righticon" class="btn-icon">
        <slot name="righticon"></slot>
    </span>
   </button>
</template>
<style scoped>
.btn {
    display: inline-flex; /*"Comporte-toi comme un mot dans une phrase (inline) pour te placer à côté de tes copains, mais à l'intérieur, utilise la magie de Flexbox pour aligner parfaitement mon icône et mon texte."*/
    align-items: center;
    justify-content: center;
    gap:8px;
    padding: var(--padding-y) var(--padding-x);
    border-radius: var(--radius-button);
    border: none;
    cursor: pointer;
}
.btn-primary {
    background-color: var(--color-primary);
    color:var(--color-white);
}
.btn-primary:hover{
    background-color: var(--color-primary-hover);
}
.badge{
    background-color: var(--color-bg-badge);
    color: var(--color-text-main);
    padding: 2px 6px;
    border-radius: 16px;
    font-size: 12px;
}
.btn-outline {
    background-color: var(--color-white);
    color: var(--color-text-secondary);
    border: 1px solid var(--color-border);
    box-shadow: var(--shadow-xs);
}
.btn-outline:hover {
    border-color: var(--color-border-hover);
}
.btn-danger {
    background-color: var(--color-danger);
    color: var(--color-white);
}
.btn-danger:hover {
    background-color: var(--color-danger-hover);
}
.btn-icon {
    display: flex;
    align-items: center;
}
.btn.icon-only {
    padding: var(--padding-y) 12px ;
}
.btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}
.btn:focus-visible{
    outline : none;
    box-shadow: var(--focus-ring);
}
.btn-small {
    padding : 6px 10px;
    font-size: 12px;
}
.btn-large{
    padding: 12px 20px;
    font-size: 16px;
}
.btn.fullwidth {
    width: 100%;
}
.spin-animation {
    animation: spin 1s linear infinite;
}
@keyframes spin {
    from { transform: rotate(0deg); }
    to { transform: rotate(360deg); }
}
</style>