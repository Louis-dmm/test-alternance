<script setup>
const props = defineProps({
  // 1. La couleur/style du bouton
  variant: {
    type: String,
    default: 'primary' 
  },
  
  // 2. Le nom de l'icône (c'est souvent du texte, ex: 'check', 'trash')
  icon: {
    type: String,
    default: null // Par défaut, il n'y a pas d'icône
  },
  
  // 3. Le chiffre ou texte du badge (ex: le '3' de Filtrer)
  // Ça peut être un String ('3') ou un Number (3)
  badge: {
    type: [String, Number], 
    default: null // Par défaut, il n'y a pas de badge
  },

  iconOnly: {
    type: Boolean,
    default: false
  }
})
</script>
<template>
  <!-- Le HTML du bouton ira ici -->
   <button class="btn" :class="[`btn-${variant}`,{'icon-only':iconOnly}]">
    <!-- Icône du bouton-->
    <span v-if="$slots.icon" class="btn-icon">
        <slot name="icon"></slot>
    </span>
    <!-- Le texte du bouton -->
    <slot></slot>
    <!-- Le badge du bouton ira ici -->
    <span v-if="badge" class="badge">
        {{ badge }}
    </span>
   </button>
</template>
<style scoped>
/* Le CSS du bouton*/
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
    padding: var(--padding-y) 12px ; /* Un padding plus petit pour les boutons qui n'ont que l'icône (Corbeille) */
}
</style>