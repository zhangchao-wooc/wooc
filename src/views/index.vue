<template>
  <div class="home">
    <h2 aria-label="Thinking...">Thinking<span ref="dots" aria-hidden="true"><span>.</span><span>.</span><span>.</span></span></h2>
  </div>
</template>

<script setup lang="ts">
import { onMounted, onUnmounted, ref } from "vue";
import { gsap } from "gsap";

const dots = ref<HTMLSpanElement>();
const motion = gsap.matchMedia();

onMounted(() => {
  motion.add("(prefers-reduced-motion: no-preference)", () => {
    const points = dots.value!.children;
    gsap.timeline({ repeat: -1, repeatDelay: 0.28 })
      .fromTo(points, { opacity: 0 }, { opacity: 1, duration: 0.32, stagger: 0.23 })
      .to(points, { opacity: 0, duration: 0.28, stagger: 0.1 }, "+=0.48");
  });
});

onUnmounted(() => motion.revert());
</script>

<style scoped>
.home {
  min-height: 100%;
  display: grid;
  place-items: center;
  color: var(--g-primary-text);
}

.home h2 {
  margin: 0;
  font-size: 24px;
  font-weight: 500;
}
</style>
