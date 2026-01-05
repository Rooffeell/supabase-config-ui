import { useConfigStore } from '@/lib/config-store'
import { useCallback } from 'react'

/**
 * Custom hook that provides convenient methods for working with the config store
 */
export function useConfig() {
  const store = useConfigStore()
  
  // Convenience method to update nested config values with type safety
  const updateNestedConfig = useCallback((path: string, value: any) => {
    try {
      store.updateConfig(path, value)
    } catch (error) {
      console.error(`Failed to update config at path "${path}":`, error)
    }
  }, [store])
  
  // Convenience method to toggle boolean values
  const toggleConfig = useCallback((path: string) => {
    const currentValue = getNestedValue(store.config, path)
    if (typeof currentValue === 'boolean') {
      store.updateConfig(path, !currentValue)
    }
  }, [store])
  
  // Convenience method to increment/decrement numeric values
  const adjustNumericConfig = useCallback((path: string, delta: number) => {
    const currentValue = getNestedValue(store.config, path)
    if (typeof currentValue === 'number') {
      store.updateConfig(path, Math.max(0, currentValue + delta))
    }
  }, [store])
  
  // Check if a specific section has validation errors
  const hasValidationErrors = useCallback((section?: string) => {
    if (!section) return store.validationErrors.length > 0
    return store.validationErrors.some(error => error.path.startsWith(section))
  }, [store.validationErrors])
  
  // Get validation errors for a specific section
  const getValidationErrors = useCallback((section: string) => {
    return store.validationErrors.filter(error => error.path.startsWith(section))
  }, [store.validationErrors])
  
  // Check if the current section is active
  const isActiveSection = useCallback((section: string) => {
    return store.activeSection === section
  }, [store.activeSection])
  
  return {
    ...store,
    updateNestedConfig,
    toggleConfig,
    adjustNumericConfig,
    hasValidationErrors,
    getValidationErrors,
    isActiveSection
  }
}

// Helper function to get nested value (same as in store)
function getNestedValue(obj: any, path: string): any {
  return path.split('.').reduce((current, key) => current?.[key], obj)
}