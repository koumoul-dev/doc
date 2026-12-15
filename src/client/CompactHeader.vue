<template>
  <div class="compact-header">
    <div class="compact-text">
      <h1 v-if="frontmatter.title" class="compact-title">{{ frontmatter.title }}</h1>
      <p v-if="frontmatter.description" class="compact-description">{{ frontmatter.description }}</p>
      <p v-if="frontmatter.warning" class="compact-warning">{{ frontmatter.warning }}</p>
    </div>
    <div v-if="hasLogo || versionLine" class="compact-aside">
      <img v-if="hasLogo" class="compact-logo" :src="logoUrl" alt="Logo">
      <span v-if="versionLine" class="compact-version">{{ versionLine }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { Frontmatter } from '../types.ts'
import { config } from 'virtual:doc-config'
import { formatDate } from './format-date.ts'

const { frontmatter } = defineProps<{ frontmatter: Frontmatter }>()
const hasLogo = config.hasLogo
const logoUrl = '/@doc-theme-logo'

const versionLine = computed(() => {
  const date = formatDate(frontmatter.date)
  if (frontmatter.version && date) return `Version ${frontmatter.version} du ${date}`
  if (frontmatter.version) return `Version ${frontmatter.version}`
  return date
})
</script>

<style scoped>
/* Bottom spacing is padding, not margin: pagination measures the box height */
.compact-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 32px;
  padding-bottom: 0.4em;
}

.compact-text {
  flex: 1;
  min-width: 0;
}

.compact-title {
  font-size: 1.8em;
  line-height: 1.25;
  margin: 0;
}

.compact-aside {
  flex: none;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}

.compact-version {
  font-size: 0.9em;
}

.compact-description {
  margin: 0.5em 0 0;
}

.compact-warning {
  margin: 0.8em 0 0;
  border: 1px solid #D50000;
  color: #D50000;
  padding: 0.4em 0.8em;
  border-radius: 4px;
}

.compact-logo {
  max-width: 150px;
  max-height: 60px;
  object-fit: contain;
}
</style>
