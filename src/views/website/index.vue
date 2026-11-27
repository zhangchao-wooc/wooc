<template>
  <div class="website">
    <nav class="category-nav" aria-label="网站分类">
      <button
        v-for="(category, index) in config"
        :key="category.type"
        type="button"
        :aria-controls="`website-category-${index}`"
        :aria-current="activeCategory === index ? 'location' : undefined"
        @click="jumpToCategory(index)"
      >
        {{ category.type }}
      </button>
    </nav>

    <div ref="content" class="category-content" @scroll.passive="updateActiveCategory">
      <section
        v-for="(category, index) in config"
        :id="`website-category-${index}`"
        :key="category.type"
        class="category"
      >
        <h2>{{ category.type }}</h2>
        <div class="website-grid">
          <a
            v-for="site in category.list"
            :key="site.url"
            :href="site.url"
            target="_blank"
            rel="noopener"
          >
            <img :src="site.img" alt="" width="32" height="32" loading="lazy" />
            <span>{{ site.title }}</span>
          </a>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import config from "./website";

const content = ref<HTMLDivElement>();
const activeCategory = ref(0);

function jumpToCategory(index: number) {
  const panel = content.value!;
  const section = panel.children[index] as HTMLElement;
  panel.scrollTo({ top: section.offsetTop });
  activeCategory.value = index;
}

function updateActiveCategory() {
  const panel = content.value!;
  const sections = Array.from(panel.children) as HTMLElement[];
  for (let index = sections.length - 1; index >= 0; index--) {
    if (sections[index].offsetTop <= panel.scrollTop + 1) {
      activeCategory.value = index;
      break;
    }
  }
}
</script>

<style scoped>
.website {
  display: grid;
  grid-template-columns: 160px minmax(0, 1fr);
  gap: 24px;
  width: min(100%, 1120px);
  height: 100%;
  margin-inline: auto;
  padding-inline: 20px;
  box-sizing: border-box;
  color: var(--g-primary-text);
}

.category-nav {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-height: 0;
  overflow: auto;
  padding-block: 12px;
  border-inline-end: 1px solid var(--g-border-color-1);
  padding-inline-end: 12px;
}

.category-nav button {
  flex-shrink: 0;
  padding: 9px 12px;
  border: 1px solid transparent;
  border-radius: 6px;
  background: transparent;
  color: var(--g-primary-text-6);
  font-size: 14px;
  text-align: start;
  cursor: pointer;
}

.category-nav button:hover,
.category-nav button[aria-current] {
  background: var(--g-surface);
  color: var(--g-primary-text);
}

.category-nav button[aria-current] {
  border-color: var(--g-border-color-1);
  font-weight: 600;
}

.category-content {
  position: relative;
  min-height: 0;
  overflow-y: auto;
  padding-inline: 2px 6px;
}

.category {
  padding-block: 12px 20px;
}

.category:last-child {
  min-height: 100%;
  box-sizing: border-box;
}

.category h2 {
  margin: 0 0 12px;
  font-size: 18px;
}

.website-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 112px), 1fr));
  gap: 10px;
}

.website-grid a {
  display: grid;
  justify-items: center;
  align-content: center;
  gap: 8px;
  min-height: 80px;
  padding: 8px;
  box-sizing: border-box;
  border: 1px solid var(--g-border-color-1);
  border-radius: 8px;
  background: var(--g-surface);
  color: var(--g-primary-text);
  font-size: 13px;
  line-height: 1.3;
  text-align: center;
  overflow-wrap: anywhere;
}

.website-grid a:hover {
  border-color: var(--g-primary-text-6);
}

.website-grid img {
  object-fit: contain;
}

@media (max-width: 640px) {
  .website {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: auto minmax(0, 1fr);
    gap: 0;
    padding-inline: 12px;
  }

  .category-nav {
    flex-direction: row;
    padding: 4px 2px 8px;
    border-inline-end: 0;
    border-bottom: 1px solid var(--g-border-color-1);
  }

  .category-nav button {
    min-height: 40px;
    white-space: nowrap;
  }

  .category-content {
    padding-inline: 2px;
  }

  .website-grid {
    grid-template-columns: repeat(auto-fill, minmax(min(100%, 88px), 1fr));
    gap: 8px;
  }
}
</style>
