import { ref, computed } from 'vue'

export function useItemSelection(userItems, maxSelectedUserItems = 6) {
  const selectedUserItemIds = ref([])
  const selectedAvailableItem = ref(null)

  const selectedUserItems = computed(() => {
    return selectedUserItemIds.value
      .map(id => userItems.value.find(item => item.id === id))
      .filter(Boolean)
  })

  const isUserItemSelected = (id) => {
    return selectedUserItemIds.value.includes(id)
  }

  const toggleUserItem = (item) => {
    const index = selectedUserItemIds.value.indexOf(item.id)
    
    if (index > -1) {
      selectedUserItemIds.value.splice(index, 1)
    } else {
      if (selectedUserItemIds.value.length < maxSelectedUserItems) {
        selectedUserItemIds.value.push(item.id)
      }
    }
  }

  const selectAvailableItem = (item) => {
    if (selectedAvailableItem.value?.id === item.id) {
      selectedAvailableItem.value = null
    } else {
      selectedAvailableItem.value = item
    }
  }

  const removeUserItem = (item) => {
    const index = selectedUserItemIds.value.indexOf(item.id)
    if (index > -1) {
      selectedUserItemIds.value.splice(index, 1)
    }
  }

  const removeAvailableItem = () => {
    selectedAvailableItem.value = null
  }

  return {
    selectedUserItemIds,
    selectedAvailableItem,
    selectedUserItems,
    isUserItemSelected,
    toggleUserItem,
    selectAvailableItem,
    removeUserItem,
    removeAvailableItem,
    maxSelectedUserItems
  }
}
