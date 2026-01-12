<template>
  <div class="selected-item-wrapper">
    <div class="selected-item-content">
      {{ name }}
    </div>
    <RemoveButton @click="$emit('remove')" />
  </div>
</template>

<script setup>
import RemoveButton from './RemoveButton.vue'

defineProps({
  name: {
    type: String,
    required: true
  }
})

defineEmits(['remove'])
</script>

<style scoped lang="scss">
.selected-item-wrapper {
  position: relative;
  display: inline-block;

  .selected-item-content {
    border: 2px solid #34495e;
    border-radius: 8px;
    padding: 10px 16px;
    min-width: 90px;
    text-align: center;
    background: #f8f9fa;
    font-weight: 500;
    font-size: 13px;
    color: #2c3e50;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);

    @media (max-width: 768px) {
      padding: 8px 12px;
      min-width: 80px;
      font-size: 12px;
    }

    @media (max-width: 480px) {
      padding: 6px 10px;
      font-size: 11px;
      flex: 1;
      min-width: calc(50% - 4px);
    }
  }
}
</style>

