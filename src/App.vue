<script setup>
import Button from './components/Button.vue'
import { PhCheck, PhFaders, PhGear, PhTrash } from '@phosphor-icons/vue'
</script>
<template>
  <div class="test-alternance">
    <h2>Test Alternance - Reprodution de boutons</h2>
    
    <div class="button-container">
      <Button variant="primary" aria-label="Valider cet élément">
        <template #lefticon>
          <PhCheck :size="18" weight="bold" />
        </template>
        Valider
      </Button>
      <Button variant="outline" badge="3" aria-label="Filtrer cet élément">
        <template #lefticon>
          <PhFaders :size="18" weight="bold" />
        </template>
        Filtrer
      </Button>
      <div class="btn-group">
        <Button variant="danger" aria-label="Supprimer cet élément">
          Supprimer
        </Button>
        <Button variant="danger" iconOnly aria-label="Modifier cet élément">
          <template #lefticon>
            <PhGear :size="18" weight="bold" />
          </template>
        </Button>
      </div>
      <Button variant="outline" iconOnly aria-label="Corbeille">
          <template #lefticon>
            <PhTrash :size="18" weight="bold" />
          </template>
      </Button> 
    </div>
  </div>
</template>

<style scoped>
.test-alternance {
  padding: 40px;
  background-color: #f5f5f5;
  min-height: 100vh;
}

.button-container {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
  margin-top: 50px;
  flex-wrap: wrap;
}

.btn-group {
  display: flex;
}

.btn-group > :first-child{
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
}

.btn-group > :last-child{
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-left: 1px solid var(--color-danger-dark);
}
</style>
