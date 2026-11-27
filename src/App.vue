<script setup lang="ts">
import Layout from "@/layout/index.vue";
import BlogArticle from "@/components/BlogArticle.vue";
import { useHead } from "@unhead/vue";
import { useRoute } from "vue-router";
import { pageSeo } from "@/seo";
import blog from "@/blog/data.json";

const route = useRoute();
useHead(() => pageSeo(route.path, blog.data));
</script>

<template>
  <Layout>
    <RouterView v-slot="{ Component, route }">
      <BlogArticle v-if="route.path.startsWith('/blog/')" :key="route.path">
        <component :is="Component" />
      </BlogArticle>
      <component :is="Component" v-else />
    </RouterView>
  </Layout>
</template>

<style scoped></style>
