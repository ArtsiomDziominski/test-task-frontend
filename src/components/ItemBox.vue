<template>
  <div
    class="item-box"
    :class="{ active: isActive }"
    @click="$emit('click')"
  >
    {{ name }}
  </div>
</template>

<script setup>
defineProps({
  name: {
    type: String,
    required: true
  },
  isActive: {
    type: Boolean,
    default: false
  }
})

defineEmits(['click'])
</script>

<style scoped lang="scss">
.item-box {
  border: 2px solid #2c3e50;
  border-radius: 8px;
  padding: 12px 18px;
  cursor: pointer;
  user-select: none;
  background: #ffffff;
  transition: all 0.3s ease;
  min-width: 90px;
  text-align: center;
  font-weight: 500;
  font-size: 14px;
  color: #2c3e50;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  touch-action: manipulation;

  &:hover {
    background: #ecf0f1;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    border-color: #3498db;
  }

  &.active {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #ffffff;
    border-color: #667eea;
    box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
    transform: translateY(-2px);
  }

  @media (max-width: 768px) {
    padding: 14px 16px;
    min-width: 100px;
    font-size: 13px;
  }

  @media (max-width: 480px) {
    padding: 12px 14px;
    font-size: 12px;
    flex: 1;
    min-width: calc(50% - 6px);

    &:hover {
      transform: none;
    }

    &.active {
      transform: none;
    }
  }
}
</style>
