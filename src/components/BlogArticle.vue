<template>
  <div class="blog-article" :class="{ 'has-outline': headings.length }">
    <div ref="body" class="article-body"><slot /></div>
    <details v-if="headings.length" ref="outline" class="article-outline" :open="openByDefault">
      <summary>文章目录</summary>
      <nav aria-label="文章目录">
        <a
          v-for="heading in headings"
          :key="heading.id"
          :href="`#${encodeURIComponent(heading.id)}`"
          :aria-current="activeId === heading.id ? 'location' : undefined"
          :style="{ paddingInlineStart: `${8 + (heading.level - firstLevel) * 12}px` }"
          @pointerenter="scheduleTooltip($event, heading.text)"
          @pointerleave="hideTooltip"
          @click.prevent="jumpToHeading(heading)"
        >
          {{ heading.text }}
        </a>
      </nav>
    </details>
    <Teleport to="body">
      <div v-if="tooltip" class="outline-tooltip" :style="tooltip.position" aria-hidden="true">
        {{ tooltip.text }}
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from "vue";

const narrowScreen = "(max-width: 960px)";
const body = ref<HTMLDivElement>();
const outline = ref<HTMLDetailsElement>();
const openByDefault = ref(false);
const activeId = ref("");
const tooltip = ref<{ text: string; position: { left: string; top: string } }>();
let tooltipTimer: number | undefined;
const headings = ref<{ id: string; text: string; level: number; element: HTMLElement }[]>([]);
const firstLevel = computed(() => Math.min(...headings.value.map(({ level }) => level)));
let scrollArea: HTMLElement | null;
let resizeObserver: ResizeObserver;

onMounted(() => {
  openByDefault.value = !window.matchMedia(narrowScreen).matches;
  const sections = body.value!.querySelectorAll<HTMLElement>(".markdown-body :is(h2, h3, h4, h5, h6)");
  headings.value = Array.from(sections, (element, index) => {
    element.id ||= `article-section-${index + 1}`;
    return {
      id: element.id,
      text: element.textContent?.trim() ?? "",
      level: Number(element.tagName.slice(1)),
      element,
    };
  }).filter(({ text }) => text);

  scrollArea = body.value!.closest("main");
  scrollArea?.addEventListener("scroll", updateActiveHeading, { passive: true });
  window.addEventListener("scroll", hideTooltip, { capture: true, passive: true });
  window.addEventListener("resize", hideTooltip);
  resizeObserver = new ResizeObserver(updateActiveHeading);
  resizeObserver.observe(body.value!);
  if (scrollArea) resizeObserver.observe(scrollArea);
  updateActiveHeading();
});

onUnmounted(() => {
  scrollArea?.removeEventListener("scroll", updateActiveHeading);
  resizeObserver?.disconnect();
  window.removeEventListener("scroll", hideTooltip, true);
  window.removeEventListener("resize", hideTooltip);
  hideTooltip();
});

function hideTooltip() {
  window.clearTimeout(tooltipTimer);
  tooltip.value = undefined;
}

function scheduleTooltip(event: PointerEvent, text: string) {
  hideTooltip();
  const link = event.currentTarget as HTMLAnchorElement;
  if (event.pointerType === "touch" || link.scrollWidth <= link.clientWidth) return;
  tooltipTimer = window.setTimeout(() => {
    const bounds = link.getBoundingClientRect();
    tooltip.value = {
      text,
      position: {
        left: `${Math.max(8, Math.min(bounds.left, window.innerWidth - 288))}px`,
        top: `${Math.min(bounds.bottom + 6, window.innerHeight - 108)}px`,
      },
    };
  }, 2000);
}

function updateActiveHeading() {
  if (!scrollArea || !headings.value.length) return;
  const offset = window.matchMedia(narrowScreen).matches ? 52 : 12;
  const readingLine = scrollArea.getBoundingClientRect().top + offset + 8;
  let current = headings.value[0];
  for (const heading of headings.value) {
    if (heading.element.getBoundingClientRect().top > readingLine) break;
    current = heading;
  }
  if (scrollArea.scrollTop > 0 && scrollArea.scrollHeight - scrollArea.clientHeight - scrollArea.scrollTop <= 1) {
    current = headings.value[headings.value.length - 1];
  }
  activeId.value = current.id;
}

watch(activeId, () => {
  const nav = outline.value?.querySelector("nav");
  const link = nav?.querySelector('[aria-current="location"]');
  if (!nav || !link || !outline.value?.open) return;
  const viewport = nav.getBoundingClientRect();
  const item = link.getBoundingClientRect();
  if (item.top < viewport.top) nav.scrollTop += item.top - viewport.top;
  if (item.bottom > viewport.bottom) nav.scrollTop += item.bottom - viewport.bottom;
}, { flush: "post" });

function jumpToHeading({ id, element }: (typeof headings.value)[number]) {
  hideTooltip();
  if (outline.value && window.matchMedia(narrowScreen).matches) {
    outline.value.open = false;
  }
  element.tabIndex = -1;
  element.focus({ preventScroll: true });
  element.scrollIntoView({ block: "start" });
  activeId.value = id;
}
</script>

<style scoped>
.has-outline {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(180px, 224px);
  align-items: start;
  gap: 24px;
  max-width: 1170px;
  margin-inline: auto;
  padding-inline: 16px;
}

.article-body {
  min-width: 0;
}

.article-body :deep(.markdown-body :is(h2, h3, h4, h5, h6)) {
  scroll-margin-top: 12px;
}

.article-outline {
  position: sticky;
  top: 50%;
  transform: translateY(-50%);
  padding: 10px 12px;
  border: 1px solid var(--g-border-color-1);
  border-radius: 8px;
  background: var(--g-surface);
  color: var(--g-primary-text);
  font-size: 14px;
}

.article-outline summary {
  cursor: pointer;
  font-weight: 600;
}

.article-outline nav {
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  max-height: 55vh;
  margin-top: 8px;
  overflow: auto;
  overscroll-behavior: contain;
}

.article-outline a {
  padding: 5px 8px;
  border-inline-start: 2px solid transparent;
  border-radius: 4px;
  color: var(--g-primary-text-6);
  line-height: 1.4;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.article-outline a:hover,
.article-outline a:focus-visible {
  color: var(--g-primary-text);
  text-decoration: underline;
}

.article-outline a[aria-current="location"] {
  border-inline-start-color: var(--article-heading);
  background: color-mix(in srgb, var(--article-heading) 13%, transparent);
  color: var(--article-heading);
  font-weight: 600;
}

.outline-tooltip {
  position: fixed;
  z-index: 101;
  box-sizing: border-box;
  max-width: min(280px, calc(100vw - 16px));
  padding: 8px 10px;
  border: 1px solid var(--g-border-color-1);
  border-radius: 6px;
  background: var(--g-surface);
  box-shadow: var(--g-box-shadow-1);
  color: var(--g-primary-text);
  font-size: 13px;
  line-height: 1.4;
  overflow-wrap: anywhere;
  pointer-events: none;
}

@media (max-width: 960px) {
  .has-outline {
    grid-template-columns: minmax(0, 1fr);
    gap: 0;
    padding-inline: 8px;
  }

  .article-outline {
    grid-row: 1;
    z-index: 1;
    top: 0;
    transform: none;
    margin-top: 12px;
  }

  .article-body :deep(.markdown-body :is(h2, h3, h4, h5, h6)) {
    scroll-margin-top: 52px;
  }
}
</style>
