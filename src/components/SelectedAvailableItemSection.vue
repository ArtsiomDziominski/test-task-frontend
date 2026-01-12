<template>
  <div class="top-right">
    <div class="selected-item" :class="{ empty: !selectedItem }">
      <div class="selected-item-text">Selected item</div>
      <SelectedItem
        v-if="selectedItem"
        :name="selectedItem.name"
        @remove="$emit('item-remove', selectedItem)"
      />
      <div v-else class="no-item-selected">Item not selected</div>
    </div>
  </div>
</template>

<script setup>
import SelectedItem from './SelectedItem.vue'

defineProps({
  selectedItem: {
    type: Object,
    default: null
  }
})

defineEmits(['item-remove'])
</script>

<style scoped lang="scss">
.top-right {
  flex: 1;
  border: 3px solid #34495e;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #ffffff;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

  .selected-item {
    text-align: center;

    &.empty {
      display: flex;
      flex-direction: column;
      gap: 8px;
      opacity: 0.5;
    }

    &-text {
      margin-bottom: 16px;
    }

    .no-item-selected {
      margin-top: 16px;
      color: #7f8c8d;
      font-size: 14px;
    }
  }

  @media (max-width: 768px) {
    padding: 16px;
    min-height: 150px;

    .selected-item :deep(.selected-item-wrapper) {
      margin-top: 12px;
    }
  }

  @media (max-width: 480px) {
    padding: 12px;
    min-height: 120px;

    .selected-item :deep(.selected-item-wrapper) {
      margin-top: 10px;
    }
  }
}
</style>
