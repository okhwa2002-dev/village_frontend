import { defineStore } from "pinia";
import { ref, computed } from "vue";

interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  quantity: number;
  imageUrl: string | null;
}

export const useCartStore = defineStore("cart", () => {
  const items = ref<CartItem[]>([]);

  const totalCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0),
  );

  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0),
  );

  function setItems(newItems: CartItem[]) {
    items.value = newItems;
  }

  function clear() {
    items.value = [];
  }

  return { items, totalCount, totalPrice, setItems, clear };
});
