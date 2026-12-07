<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, shallowRef, watch } from 'vue'
import { useData, useRoute, useRouter } from 'vitepress'
import MiniSearch from 'minisearch'
import indexes from '@localSearchIndex'

const { localeIndex } = useData()
const route = useRoute()
const router = useRouter()
const chinese = computed(() => localeIndex.value === 'zh')
const input = ref<HTMLInputElement>()
const results = ref<HTMLElement>()
const query = ref('')
const term = computed(() => query.value.trim())
const index = shallowRef<MiniSearch>()
const failed = ref(false)
const hits = computed(() => term.value ? (index.value?.search(term.value, { prefix: true, fuzzy: .2, boost: { title: 4, text: 2 } }) ?? []).slice(0, 14) : [])

// Read the same language-specific index as VitePress's mobile search.
watch([localeIndex, () => !!term.value], async ([locale, needed], _, cleanup) => {
  if (!needed || index.value) return
  failed.value = false
  let current = true
  cleanup(() => { current = false })
  try {
    const json = (await indexes[locale]()).default
    if (current) index.value = MiniSearch.loadJSON(json, { fields: ['title', 'titles', 'text'], storeFields: ['title', 'titles'] })
  } catch { if (current) failed.value = true }
})
watch(localeIndex, () => { index.value = undefined; failed.value = false; query.value = '' }, { flush: 'sync' })
watch(() => route.path, () => { query.value = '' })

function shortcut(e: KeyboardEvent) {
  if (!window.matchMedia('(min-width: 960px)').matches || e.isComposing) return
  const editing = (e.target as HTMLElement)?.closest('input,textarea,[contenteditable=true]')
  if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !editing)) {
    e.preventDefault()
    e.stopImmediatePropagation()
    input.value?.focus()
  }
}
function titleParts(title: string) {
  const pos = title.toLowerCase().indexOf(term.value.toLowerCase())
  return pos < 0 ? [title] : [title.slice(0, pos), title.slice(pos, pos + term.value.length), title.slice(pos + term.value.length)]
}
function focusResult() { results.value?.querySelector('a')?.focus() }
function first(e: KeyboardEvent) {
  if (!e.isComposing && hits.value.length) { router.go(hits.value[0].id); query.value = '' }
}
onMounted(() => window.addEventListener('keydown', shortcut, true))
onUnmounted(() => window.removeEventListener('keydown', shortcut, true))
</script>

<template>
  <section class="rail-search" :data-active="!!term" :aria-label="chinese ? '搜索文档' : 'Search documentation'">
    <div v-if="term" ref="results" class="rail-results">
      <p role="status">{{ failed ? (chinese ? '搜索不可用' : 'Search unavailable') : !index ? (chinese ? '搜索中…' : 'Searching…') : hits.length ? (chinese ? '搜索结果' : 'Search results') : (chinese ? '未找到结果' : 'No results') }}</p>
      <a v-for="hit in hits" :key="hit.id" :href="hit.id" @click="query = ''">
        <small v-if="hit.titles.length">{{ hit.titles.join(' / ') }}</small>
        <span><template v-for="(part, i) in titleParts(hit.title)" :key="i"><mark v-if="i === 1">{{ part }}</mark><template v-else>{{ part }}</template></template></span>
      </a>
    </div>
    <label class="rail-field">
      <span aria-hidden="true" class="vpi-search"></span>
      <input ref="input" v-model="query" type="search" :placeholder="chinese ? '搜索文档…' : 'Search the docs…'"
        :aria-label="chinese ? '搜索文档' : 'Search the docs'" @keydown.esc.prevent="query = ''" @keydown.enter.prevent="first" @keydown.down.prevent="focusResult">
      <kbd aria-hidden="true">/</kbd>
    </label>
  </section>
</template>
