<template>
  <div class="layout">
    <header class="layout-header">
      <h1 class="logo"><RouterLink to="/">WOOC</RouterLink></h1>
      <MenuLayout class="layout-header-menu" :menu="menu" />
      <button class="theme-toggle" type="button" :aria-label="themeLabel" :title="themeLabel" @click="toggleTheme">
        <span aria-hidden="true">{{ lightTheme ? "☾" : "☀" }}</span>
      </button>
    </header>
    <main class="layout-section"><slot /></main>
    <footer class="layout-footer">
      <ul class="layout-footer-link">
        <li>
          <RouterLink to="/" class="footer-icon" aria-label="首页" title="首页">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM9 21v-7h6v7" />
            </svg>
          </RouterLink>
        </li>
        <li>
          <a class="footer-icon" href="https://twitter.com/wooc_chao" target="_blank" rel="noopener" aria-label="X 主页" title="X 主页">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3L12 14.5 5.4 22H2.2l7.3-8.4L.8 2h6.5l4.5 6.9L18.9 2Zm-1.1 18h1.8L6.3 3.9h-2L17.8 20Z" />
            </svg>
          </a>
        </li>
        <li>
          <a class="footer-icon" href="https://github.com/zhangchao-wooc" target="_blank" rel="noopener" aria-label="GitHub 主页" title="GitHub 主页">
            <svg viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.38v-1.49c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.88.87 2.34.66.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.66 7.66 0 0 1 4 0c1.53-1.03 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.28.82 2.15 0 3.08-1.87 3.76-3.66 3.96.29.25.55.74.55 1.49v2.31c0 .21.14.46.55.38A8 8 0 0 0 8 0Z" />
            </svg>
          </a>
        </li>
        <li><RouterLink to="/about">关于</RouterLink></li>
        <li>
          <a class="footer-icon" href="mailto:wooc.zhang@gmail.com" aria-label="发送邮件" title="wooc.zhang@gmail.com">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </a>
        </li>
        <li @click="friendsOpen = true" style="cursor: pointer;">友情链接</li>
      </ul>
    </footer>

    <Drawer :open="friendsOpen" title="友情链接" @close="friendsOpen = false">
      <ul class="friends">
        <li v-for="friend in friends" :key="friend.url">
          <a class="friends-item" :href="friend.url" target="_blank" rel="noopener">
            <img :src="friend.avatar" alt="" width="44" height="44" />
            <div class="friends-details">
              <strong>{{ friend.name }}</strong>
              <span>{{ friend.title }}</span>
              <span>{{ friend.desc }}</span>
            </div>
            <span class="friends-arrow" aria-hidden="true">↗</span>
          </a>
        </li>
      </ul>
    </Drawer>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import MenuLayout from "@/components/menu/index.vue";
import Drawer from "@/components/Drawer/index.vue";
import { friends } from "@/data";

const menu = [
  { index: "1", route: "/", label: "首页" },
  { index: "2", route: "/website", label: "网站" },
  { index: "3", route: "/blog", label: "博客" },
  { index: "4", route: "/tools", label: "工具" },
];

const friendsOpen = ref(false);
const lightTheme = ref(document.documentElement.dataset.theme === "light");
const themeLabel = computed(() => lightTheme.value ? "Switch to dark theme" : "Switch to light theme");

function toggleTheme() {
  lightTheme.value = !lightTheme.value;
  const theme = lightTheme.value ? "light" : "dark";
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("wooc-theme", theme);
  } catch {
    // The theme still applies when storage is unavailable.
  }
}
</script>

<style scoped lang="scss">
.layout {
  display: flex;
  flex-direction: column;
  height: 100vh;
  height: 100dvh;
  background-color: var(--g-bg-color);
  transition: background-color 200ms ease, color 200ms ease;
}

.layout-header {
  display: flex;
  align-items: center;
  gap: 14px;
  flex: 0 0 56px;
  padding-inline: 24px;
}

.logo {
  margin: 0;
  font-size: 15px;
}

.logo a {
  color: var(--g-primary-text);
}

.layout-header-menu {
  flex: 1;
}

.theme-toggle,
.friends-trigger {
  border: 1px solid var(--g-border-color-1);
  background: var(--g-surface);
  color: var(--g-primary-text);
  cursor: pointer;
  transition: background-color 180ms ease, border-color 180ms ease;
}

.theme-toggle {
  display: grid;
  place-items: center;
  box-sizing: border-box;
  flex: 0 0 24px;
  height: 24px;
  padding: 0;
  border-radius: 50%;
  font: 15px/1 system-ui, sans-serif;
}

.layout-section {
  flex: 1;
  min-height: 0;
  overflow: auto;
}

.layout-footer {
  padding: 10px 16px calc(10px + env(safe-area-inset-bottom, 0px));
  font-size: 13px;
}

.layout-footer-link {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 4px 16px;
}

.layout-footer-link a {
  display: inline-block;
  padding-block: 6px;
  color: var(--g-primary-text-6);
  transition: color 180ms ease;
}

.layout-footer-link a:hover {
  color: var(--g-primary-text);
}

.layout-footer-link .footer-icon {
  display: grid;
  place-items: center;
  width: 24px;
  height: 28px;
  padding: 0;
}

.footer-icon svg {
  width: 16px;
  height: 16px;
}

.friends-trigger {
  padding: 5px 10px;
  border-radius: 6px;
}

.friends {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 12px;
}

.friends-item {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: start;
  gap: 12px;
  box-sizing: border-box;
  height: 100%;
  padding: 14px;
  border: 1px solid var(--g-border-color-1);
  border-radius: 8px;
  color: var(--g-primary-text);
  transition: border-color 180ms ease, background-color 180ms ease;
}

.friends-item img {
  display: block;
  border-radius: 50%;
  background: var(--g-border-color-1);
  object-fit: cover;
}

.friends-details {
  display: grid;
  gap: 4px;
  font-size: 13px;
  line-height: 1.45;
  overflow-wrap: anywhere;
}

.friends-details strong {
  font-size: 15px;
}

.friends-details span,
.friends-arrow {
  color: var(--g-primary-text-6);
}

.theme-toggle:hover,
.friends-trigger:hover,
.friends-item:hover {
  border-color: var(--g-primary-text-6);
  background: var(--g-border-color-1);
}

@media (max-width: 560px) {
  .layout-header {
    gap: 6px;
    padding-inline: 12px;
  }

  .layout-header-menu :deep(.w-menu-item a) {
    padding-inline: 6px;
  }

  .friends {
    grid-template-columns: minmax(0, 1fr);
  }
}

@media (prefers-reduced-motion: reduce) {
  .layout,
  .theme-toggle,
  .friends-trigger,
  .layout-footer-link a,
  .friends-item {
    transition: none;
  }
}
</style>
