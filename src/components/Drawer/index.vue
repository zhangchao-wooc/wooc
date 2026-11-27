<template>
  <Transition name="drawer" appear @enter="showDrawer" @after-leave="hideDrawer">
    <dialog
      v-show="open"
      class="drawer"
      :class="{ 'drawer-unmasked': !mask }"
      :aria-labelledby="$slots.header || !title ? undefined : titleId"
      :aria-label="$slots.header || !title ? title || 'Dialog' : undefined"
      @cancel.prevent="emit('close')"
      @click.self="closeFromBackdrop"
    >
      <div class="drawer-header">
        <slot name="header">
          <h2 v-if="title" :id="titleId">{{ title }}</h2>
          <button type="button" aria-label="Close dialog" autofocus @click="emit('close')">×</button>
        </slot>
      </div>
      <div class="drawer-section"><slot /></div>
      <div v-if="$slots.footer" class="drawer-footer"><slot name="footer" /></div>
    </dialog>
  </Transition>
</template>

<script setup lang="ts">
import { useId } from "vue";

const props = withDefaults(defineProps<{
  open?: boolean;
  mask?: boolean;
  direction?: string;
  title?: string;
}>(), {
  open: false,
  mask: true,
  direction: "bottom",
  title: "",
});
const emit = defineEmits<{ close: [] }>();
const titleId = useId();

function showDrawer(element: Element) {
  const dialog = element as HTMLDialogElement;
  if (!dialog.open) dialog.showModal();
}

function hideDrawer(element: Element) {
  (element as HTMLDialogElement).close();
}

function closeFromBackdrop(event: MouseEvent) {
  const bounds = (event.currentTarget as HTMLDialogElement).getBoundingClientRect();
  if (props.mask && (event.clientY < bounds.top || event.clientX < bounds.left || event.clientX > bounds.right)) {
    emit("close");
  }
}
</script>

<style scoped>
.drawer {
  position: fixed;
  inset: auto 0 0;
  box-sizing: border-box;
  width: min(680px, 100% - 24px);
  max-height: 80vh;
  max-height: 80dvh;
  margin: 0 auto;
  padding: 0;
  border: 1px solid var(--g-border-color-1);
  border-radius: 16px 16px 0 0;
  background: var(--g-surface);
  color: var(--g-primary-text);
  box-shadow: var(--g-box-shadow-2);
  overflow: hidden;
}

.drawer[open] {
  display: flex;
  flex-direction: column;
}

.drawer::backdrop {
  background: var(--g-overlay);
  backdrop-filter: blur(3px);
}

.drawer-unmasked::backdrop {
  background: transparent;
  backdrop-filter: none;
}

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 20px;
  border-bottom: 1px solid var(--g-border-color-1);
}

.drawer-header h2 {
  margin: 0;
  font-size: 18px;
}

.drawer-header button {
  margin-inline-start: auto;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid var(--g-border-color-1);
  border-radius: 50%;
  background: transparent;
  color: var(--g-primary-text);
  font-size: 22px;
  cursor: pointer;
}

.drawer-header button:hover {
  background: var(--g-border-color-1);
}

.drawer-section,
.drawer-footer {
  padding: 16px 20px calc(16px + env(safe-area-inset-bottom, 0px));
}

.drawer-section {
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
}

.drawer-enter-active,
.drawer-leave-active {
  transition: transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 220ms ease;
}

.drawer-enter-active::backdrop,
.drawer-leave-active::backdrop {
  transition: opacity 220ms ease;
}

.drawer-enter-from,
.drawer-leave-to {
  transform: translateY(28px);
  opacity: 0;
}

.drawer-enter-from::backdrop,
.drawer-leave-to::backdrop {
  opacity: 0;
}

@media (prefers-reduced-motion: reduce) {
  .drawer-enter-active,
  .drawer-leave-active,
  .drawer-enter-active::backdrop,
  .drawer-leave-active::backdrop {
    transition: none;
  }
}
</style>
