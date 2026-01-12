import { ref } from 'vue'
import { USER_ITEMS_DATA, AVAILABLE_ITEMS_DATA } from '../constants/itemsData.js'

export function useItems() {
  const userItems = ref(USER_ITEMS_DATA)
  const availableItems = ref(AVAILABLE_ITEMS_DATA)

  return {
    userItems,
    availableItems
  }
}
