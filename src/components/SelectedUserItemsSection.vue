<template>
  <div class="top-left">
    <div class="selected-items">
      <SelectedItem
        v-for="item in selectedItems"
        :key="item.id"
        :name="item.name"
        @remove="$emit('item-remove', item)"
      />
      <div v-if="selectedItems.length === 0" class="empty-message">
        No items selected
      </div>
    </div>
    <div class="selected-counter">
      selected: {{ selectedItems.length }} / {{ maxItems }}
    </div>
  </div>
</template>

<script setup>
import SelectedItem from './SelectedItem.vue'

defineProps({
  selectedItems: {
    type: Array,
    required: true
  },
  maxItems: {
    type: Number,
    required: true
  }
})

defineEmits(['item-remove'])
</script>

<style scoped lang="scss">
.top-left {
  flex: 1;
  border: 3px solid #34495e;
  border-radius: 12px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: #ffffff;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);

  .selected-items {
    display: flex;
    gap: 12px;
    flex-wrap: wrap;
  }

  .empty-message {
    width: 100%;
    text-align: center;
    padding: 20px;
    color: #95a5a6;
    font-style: italic;
    font-size: 14px;
  }

  .selected-counter {
    text-align: center;
    font-size: 15px;
    margin-top: auto;
    padding: 10px;
    background: #ecf0f1;
    border-radius: 6px;
    font-weight: 600;
    color: #2c3e50;
  }

  @media (max-width: 768px) {
    padding: 16px;
    gap: 12px;

    .selected-items {
      gap: 10px;
      min-height: 50px;
    }

    .empty-message {
      padding: 16px;
      font-size: 13px;
    }

    .selected-counter {
      font-size: 14px;
      padding: 8px;
    }
  }

  @media (max-width: 480px) {
    padding: 12px;
    gap: 10px;

    .selected-items {
      gap: 8px;
      min-height: 40px;
    }

    .empty-message {
      padding: 12px;
      font-size: 12px;
    }

    .selected-counter {
      font-size: 12px;
      padding: 6px;
    }
  }
}
</style>
