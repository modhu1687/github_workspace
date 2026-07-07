import { useSettings } from '../context/SettingsContext'

export function useTheme() {
  const { settings, resolvedTheme, updateSettings } = useSettings()
  return {
    theme: settings.theme,
    resolvedTheme,
    setTheme: (theme) => updateSettings({ theme }),
  }
}
