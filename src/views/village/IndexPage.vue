<template lang="pug">
div.max-w-3xl.mx-auto.px-4.py-12
  h1.text-3xl.font-bold.mb-8 마을소개

  div.text-center.py-12.text-gray-400(v-if="loading") 불러오는 중...
  div.alert-error(v-else-if="error") {{ error }}

  template(v-else)
    section.mb-12(v-for="content in sections" :key="content.id")
      h2.text-xl.font-bold.mb-4 {{ content.title }}
      .flex.flex-col.gap-3.mb-4(v-if="images(content).length")
        img.rounded-xl.w-full.object-cover(
          v-for="file in images(content)"
          :key="file.id"
          :src="fileUrl(file.fileUrl)"
          :alt="file.originalName || content.title"
        )
      p.text-gray-700.leading-relaxed.whitespace-pre-line(v-if="content.body") {{ content.body }}

    section(v-if="location")
      h2.text-xl.font-bold.mb-4 {{ location.title || '찾아오시는 길' }}
      .rounded-xl.overflow-hidden.mb-3(style="height: 350px")
        iframe(
          :src="mapUrl"
          width="100%"
          height="100%"
          style="border: 0"
          allowfullscreen
          loading="lazy"
          referrerpolicy="no-referrer-when-downgrade"
        )
      p.flex.items-center.gap-2.text-gray-600.text-sm
        span.i-lucide-map-pin.text-green-700
        | {{ location.body }}

    div.text-center.py-12.text-gray-400(v-if="sections.length === 0 && !location") 콘텐츠가 없습니다
</template>

<script>
import { fileUrl } from '@/api/fileApi'
import { fetchContents } from '@/api/villageApi'

export default {
  name: 'VillagePage',
  computed: {
    sections() {
      return this.contents
        .slice()
        .sort((a, b) => a.sortOrder - b.sortOrder)
        .filter((c) => c.section?.toUpperCase() !== 'LOCATION')
    },
    location() {
      return this.contents.find((c) => c.section?.toUpperCase() === 'LOCATION') ?? null
    },
    mapUrl() {
      if (!this.location?.body) return ''
      return `https://maps.google.com/maps?q=${encodeURIComponent(this.location.body)}&output=embed`
    },
  },
  async mounted() {
    this.loading = true
    try {
      this.contents = await fetchContents()
    } catch (e) {
      this.error = e.message
    } finally {
      this.loading = false
    }
  },
  data() {
    return {
      contents: [],
      loading: false,
      error: null,
    }
  },
  methods: {
    fileUrl,
    images(content) {
      return (content.files ?? [])
        .filter((f) => (f.mimeType || '').startsWith('image/'))
        .slice()
        .sort((a, b) => a.sortOrder - b.sortOrder)
    },
  },
}
</script>