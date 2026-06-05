<template lang="pug">
div.file-upload
  div.file-list(v-if="files.length")
    div.file-item(v-for="f in files" :key="f.id")
      img.file-thumb(v-if="isImage(f)" :src="fileUrl(f.fileUrl)" :alt="f.originalName")
      span.file-thumb.file-thumb--icon(v-else)
        span.i-lucide-file.text-xl.text-gray-400
      div.file-meta
        span.file-name {{ f.originalName }}
        span.file-size {{ formatSize(f.fileSize) }}
      button.file-remove(type="button" @click="removeFile(f.id)")
        span.i-lucide-x

  label.file-add(:class="{ 'is-busy': uploading }")
    input(type="file" :accept="accept" :multiple="multiple" :disabled="uploading" @change="onSelect" hidden)
    span.i-lucide-upload.mr-1
    | {{ uploading ? '업로드 중...' : '파일 선택' }}

  div.file-error(v-if="uploadError") {{ uploadError }}
</template>

<script>
import { createFileGroup, deleteFile, fetchFiles, fileUrl, uploadFiles } from '@/api/fileApi'

export default {
  name: 'FileUpload',
  props: {
    modelValue: { type: String, default: null },
    refType: { type: String, default: 'VILLAGE' },
    accept: { type: String, default: 'image/*' },
    multiple: { type: Boolean, default: false },
  },
  watch: {
    modelValue(val) {
      if (val) this.loadFiles()
      else this.files = []
    },
  },
  emits: ['update:modelValue'],
  async mounted() {
    if (this.modelValue) await this.loadFiles()
  },
  data() {
    return {
      files: [],
      uploading: false,
      uploadError: null,
    }
  },
  methods: {
    fileUrl,
    isImage(f) {
      return (f.mimeType || '').startsWith('image/')
    },
    formatSize(bytes) {
      if (!bytes) return ''
      if (bytes < 1024) return `${bytes} B`
      if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
      return `${(bytes / 1024 / 1024).toFixed(1)} MB`
    },
    async loadFiles() {
      try {
        this.files = await fetchFiles(this.modelValue)
      } catch (e) {
        this.uploadError = e.message
      }
    },
    async onSelect(event) {
      const picked = Array.from(event.target.files || [])
      if (!picked.length) return
      this.uploading = true
      this.uploadError = null
      try {
        let groupId = this.modelValue
        if (!groupId) {
          const group = await createFileGroup(this.refType)
          groupId = group.id
          this.$emit('update:modelValue', groupId)
        }
        await uploadFiles(groupId, picked)
        this.files = await fetchFiles(groupId)
      } catch (e) {
        this.uploadError = e.message
      } finally {
        this.uploading = false
        event.target.value = ''
      }
    },
    async removeFile(id) {
      try {
        await deleteFile(id)
        this.files = this.files.filter((f) => f.id !== id)
      } catch (e) {
        this.uploadError = e.message
      }
    },
  },
}
</script>

<style scoped>
.file-upload {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.file-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.file-item {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 6px 8px;
  border: 1px solid var(--color-border);
  border-radius: var(--radius-sm);
  background: var(--color-bg-subtle);
}
.file-thumb {
  width: 40px;
  height: 40px;
  object-fit: cover;
  border-radius: var(--radius-sm);
  flex-shrink: 0;
}
.file-thumb--icon {
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg);
  border: 1px solid var(--color-border);
}
.file-meta {
  display: flex;
  flex-direction: column;
  min-width: 0;
  flex: 1;
}
.file-name {
  font-size: 0.8125rem;
  color: var(--color-text);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.file-size {
  font-size: 0.6875rem;
  color: var(--color-text-muted);
}
.file-remove {
  flex-shrink: 0;
  width: 26px;
  height: 26px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: none;
  background: none;
  color: var(--color-text-muted);
  cursor: pointer;
  border-radius: var(--radius-sm);
}
.file-remove:hover {
  background: var(--color-bg);
  color: #ef4444;
}
.file-add {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  height: 34px;
  padding: 0 14px;
  font-size: 0.8125rem;
  border: 1px dashed var(--color-border);
  border-radius: var(--radius-sm);
  color: var(--color-text-muted);
  cursor: pointer;
}
.file-add:hover {
  border-color: var(--color-primary);
  color: var(--color-primary-dark);
}
.file-add.is-busy {
  opacity: 0.6;
  cursor: not-allowed;
}
.file-error {
  font-size: 0.8125rem;
  color: #ef4444;
}
</style>