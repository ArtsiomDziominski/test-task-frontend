<template>
  <div class="app">
    <div class="top-section">
      <SelectedUserItemsSection
        :selected-items="selectedUserItems"
        :max-items="maxSelectedUserItems"
        @item-remove="removeUserItem"
      />
      <SelectedAvailableItemSection
        :selected-item="selectedAvailableItem"
        @item-remove="removeAvailableItem"
      />
    </div>

    <div class="bottom-section">
      <UserItemsList
        :items="userItems"
        :is-selected="isUserItemSelected"
        @item-click="toggleUserItem"
      />
      <AvailableItemsList
        :items="availableItems"
        :selected-item="selectedAvailableItem"
        @item-click="selectAvailableItem"
      />
    </div>
  </div>
</template>

<script setup>
import { useItems } from './composables/useItems'
import { useItemSelection } from './composables/useItemSelection'
import SelectedUserItemsSection from './components/SelectedUserItemsSection.vue'
import SelectedAvailableItemSection from './components/SelectedAvailableItemSection.vue'
import UserItemsList from './components/UserItemsList.vue'
import AvailableItemsList from './components/AvailableItemsList.vue'

const { userItems, availableItems } = useItems()

const {
  selectedUserItems,
  selectedAvailableItem,
  isUserItemSelected,
  toggleUserItem,
  selectAvailableItem,
  removeUserItem,
  removeAvailableItem,
  maxSelectedUserItems
} = useItemSelection(userItems)
</script>

<style scoped lang="scss">
.app {
  display: flex;
  flex-direction: column;
  gap: 24px;
  max-width: 1400px;
  height: calc(100vh - 40px);
  margin: 0 auto;

  .top-section {
    display: flex;
    gap: 24px;
    height: 220px;
  }

  .bottom-section {
    display: flex;
    gap: 24px;
    flex: 1;
    min-height: 400px;
  }

  @media (max-width: 768px) {
    gap: 16px;
    height: auto;
    min-height: 100vh;

    .top-section {
      flex-direction: column;
      height: auto;
      gap: 16px;
    }

    .bottom-section {
      flex-direction: column;
      gap: 16px;
      min-height: auto;
    }
  }

  @media (max-width: 480px) {
    gap: 12px;

    .top-section {
      gap: 12px;
    }

    .bottom-section {
      gap: 12px;
    }
  }
}
</style>
