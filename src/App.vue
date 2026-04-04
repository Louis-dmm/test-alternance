<script setup>
// Logique JS des boutons (si besoin)
import Button from './components/Button.vue'
</script>

<template>
  <div class="test-alternance">
    <!-- Construction Interface -->
    <h2>Test Alternance - Reprodution de boutons</h2>
    
    <div class="button-container">
      <!-- Boutons -->
      <Button variant="primary">
        Valider
      </Button>
      <Button variant="outline" badge="3">
        Filtrer
      </Button>
      <Button variant="danger">
        Supprimer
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
  /* Centrer les boutons et espacer */
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: center;
  margin-top: 50px;
}
</style>
