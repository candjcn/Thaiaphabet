<template>
  <div class="space-y-8">
    <PracticePanel :lesson="lesson" />
    <div class="text-center">
      <button @click="$emit('complete')" class="px-8 py-3 bg-(--color-primary) text-white rounded-xl font-bold text-lg hover:bg-(--color-primary-dark) shadow-lg transition-all">继续 →</button>
    </div>
  </div>
</template>
<script setup>
import PracticePanel from './PracticePanel.vue'
defineProps({ lesson: Object })
defineEmits(['complete'])
</script>
