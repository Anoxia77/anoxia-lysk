import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { Character } from '@/types/character'
import { DEFAULT_CHARS } from '@/utils/constants'

const STORAGE_KEY = 'lysk_chars'

export const useCharacterStore = defineStore('character', () => {
  const characters = ref<Character[]>([])

  // Initialize from localStorage or defaults
  function init() {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      try {
        characters.value = JSON.parse(stored)
      } catch {
        characters.value = JSON.parse(JSON.stringify(DEFAULT_CHARS))
      }
    } else {
      characters.value = JSON.parse(JSON.stringify(DEFAULT_CHARS))
    }
  }

  // Save to localStorage
  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(characters.value))
  }

  // Get character by ID
  function getCharacter(id: string): Character | undefined {
    return characters.value.find(c => c.id === id)
  }

  // Update character
  function updateCharacter(id: string, updates: Partial<Character>) {
    const index = characters.value.findIndex(c => c.id === id)
    if (index !== -1) {
      characters.value[index] = { ...characters.value[index], ...updates }
      save()
    }
  }

  // Reset character to default
  function resetCharacter(id: string) {
    const defaultChar = DEFAULT_CHARS.find(c => c.id === id)
    const index = characters.value.findIndex(c => c.id === id)
    if (defaultChar && index !== -1) {
      characters.value[index] = JSON.parse(JSON.stringify(defaultChar))
      save()
    }
  }

  // Reset all characters
  function resetAll() {
    characters.value = JSON.parse(JSON.stringify(DEFAULT_CHARS))
    save()
  }

  return {
    characters,
    init,
    save,
    getCharacter,
    updateCharacter,
    resetCharacter,
    resetAll
  }
})
