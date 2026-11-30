<script setup lang="ts">
import MarkdownIt from 'markdown-it'
import { computed } from 'vue'
import { useChangelogs } from '../data/changelogs'
import Contributors from './Contributors.vue'

const changelogs = useChangelogs()

const firstStableIndex = computed(() =>
  changelogs.value.findIndex(r => /^v\d+/i.test(r.tag_name)),
)

const md = new MarkdownIt()

function renderMarkdown(string: string | null | undefined) {
  const body = string ?? 'No changelog provided.'
  const flavoredString = body
    .split(/---\r\n\r\n### Checksums|---\r\n\r\nMD5/)[0]
    .replace(/(?<=\(|(, ))@(.*?)(?=\)|(, ))/g, '[@$2](https://github.com/$2)')
    .replace(/#(\d+)/g, '[#$1](https://github.com/lumina-tl/lumina/issues/$1)')
    .replace(/^Check out the .*past release notes.* if you're.*$/m, '')
    .replace(
      /https:\/\/github.com\/lumina-tl\/lumina\/releases\/tag\/(.*?)/g,
      '#$1',
    )
    .trim()

  return md.render(flavoredString)
}

const dateFormatter = new Intl.DateTimeFormat('en', {
  dateStyle: 'medium',
})
</script>

<template>
  <div v-for="(release, index) of changelogs" :key="release.tag_name">
    <h2 :id="index === 0 ? 'latest' : release.tag_name">
      <a :href="release.html_url" target="_blank">
        {{ release.tag_name === 'nightly' ? 'Nightly' : release.tag_name.replace(/^v/, '') }}
      </a>
      <Badge v-if="release.tag_name === 'nightly'" type="warning" text="Nightly" />
      <Badge v-else-if="index === firstStableIndex" type="tip" text="Latest Stable" />
      <a
        class="header-anchor"
        :href="index === 0 ? '#latest' : `#${release.tag_name}`"
        :aria-label="`Permalink to &quot;${release.tag_name}&quot;`"
      />
    </h2>
    <time v-if="release.published_at" :datetime="release.published_at">
      {{ dateFormatter.format(new Date(release.published_at)) }}
    </time>
    <div v-html="renderMarkdown(release.body)" />
    <Contributors
      v-if="release.body && release.author?.login"
      :body="release.body"
      :author="release.author.login"
      :tag="release.tag_name"
    />
  </div>
</template>

<style lang="stylus" scoped>
h2 {
  margin-bottom: 0
  display: flex
  align-items: center
  gap: 0.5rem
}

time {
  font-size: 0.875rem
  color: var(--vp-c-text-2)
}
</style>
