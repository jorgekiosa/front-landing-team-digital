<script setup>
import { useToastStore } from '../stores/toast.js';
const toast = useToastStore();

const styles = {
  success: 'border-green-500/40 bg-green-500/10 text-green-200',
  error: 'border-red-500/40 bg-red-500/10 text-red-200',
  info: 'border-ink-600 bg-ink-800 text-bone',
};
</script>

<template>
  <div class="fixed bottom-5 right-5 z-[100] flex flex-col gap-2 w-80 max-w-[90vw]">
    <TransitionGroup name="toast">
      <div
        v-for="t in toast.items"
        :key="t.id"
        :class="['rounded-md border px-4 py-3 text-sm shadow-lg backdrop-blur cursor-pointer', styles[t.type]]"
        @click="toast.dismiss(t.id)"
      >
        {{ t.message }}
      </div>
    </TransitionGroup>
  </div>
</template>

<style scoped>
.toast-enter-active,
.toast-leave-active {
  transition: all 0.3s ease;
}
.toast-enter-from {
  opacity: 0;
  transform: translateX(30px);
}
.toast-leave-to {
  opacity: 0;
}
</style>
