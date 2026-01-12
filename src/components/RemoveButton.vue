<template>
  <button
    class="remove-button"
    @click.stop="$emit('click')"
    aria-label="Remove item"
  >
    ×
  </button>
</template>

<script setup>
defineEmits(['click'])
</script>

<style scoped lang="scss">
.remove-button {
  position: absolute;
  top: -8px;
  right: -8px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  border: 2px solid #e74c3c;
  background: #ffffff;
  color: #e74c3c;
  font-size: 18px;
  font-weight: bold;
  line-height: 1;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  z-index: 10;
  padding: 0;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);

  &:hover {
    background: #e74c3c;
    color: #ffffff;
    transform: scale(1.1);
    box-shadow: 0 3px 6px rgba(231, 76, 60, 0.4);
  }

  &:active {
    transform: scale(0.95);
  }

  @media (max-width: 768px) {
    width: 22px;
    height: 22px;
    font-size: 16px;
    top: -6px;
    right: -6px;
  }

  @media (max-width: 480px) {
    width: 20px;
    height: 20px;
    font-size: 14px;
    top: -5px;
    right: -5px;
  }
}
</style>
