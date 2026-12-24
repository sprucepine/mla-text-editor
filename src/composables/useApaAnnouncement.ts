import { onMounted, onUnmounted, ref, watch } from 'vue'

export function useApaAnnouncement() {
  const open = ref(false)
  let timer: number | undefined

  onMounted(() => {
    if (document.cookie.split('; ').includes('apaSeen=1')) return
    open.value = true
    timer = window.setTimeout(() => (open.value = false), 15_000)
  })

  watch(open, (visible) => {
    if (visible) return
    window.clearTimeout(timer)
    document.cookie = 'apaSeen=1; Max-Age=31536000; Path=/; SameSite=Lax'
  })

  onUnmounted(() => window.clearTimeout(timer))
  return open
}
