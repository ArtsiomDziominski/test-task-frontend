<template>
  <div class="bottom-right">
    <div class="items-header">
      <ItemBox
        v-for="item in items"
        :key="item.id"
        :name="item.name"
        :is-active="selectedItem?.id === item.id"
        @click="$emit('item-click', item)"
      />
    </div>
  </div>
</template>

<script setup>
import ItemBox from './ItemBox.vue'

defineProps({
  items: {
    type: Array,
    required: true
  },
  selectedItem: {
    type: Object,
    default: null
  }
})

defineEmits(['item-click'])
</script>

<style scoped lang="scss">
.bottom-right {
  flex: 1;
  border: 3px solid #34495e;
  border-radius: 12px;
  display: flex;
  flex-direction: column;
  background: #ffffff;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  overflow: hidden;

  .items-header {
    display: flex;
    gap: 12px;
    padding: 20px;
    flex-wrap: wrap;
  }

  @media (max-width: 768px) {
    min-height: auto;

    .items-header {
      padding: 16px;
      gap: 10px;
    }
  }

  @media (max-width: 480px) {
    .items-header {
      padding: 12px;
      gap: 8px;
    }
  }
}
</style>
