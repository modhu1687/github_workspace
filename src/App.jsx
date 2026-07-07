import { AuthProvider } from './context/AuthContext'
import { SettingsProvider } from './context/SettingsContext'
import { FavoritesProvider } from './context/FavoritesContext'
import { CollectionsProvider } from './context/CollectionsContext'
import { NotificationsProvider } from './context/NotificationsContext'
import { ActivityProvider } from './context/ActivityContext'
import AppRoutes from './routes'
import './App.css'

function App() {
  return (
    <SettingsProvider>
      <AuthProvider>
        <NotificationsProvider>
          <FavoritesProvider>
            <CollectionsProvider>
              <ActivityProvider>
                <AppRoutes />
              </ActivityProvider>
            </CollectionsProvider>
          </FavoritesProvider>
        </NotificationsProvider>
      </AuthProvider>
    </SettingsProvider>
  )
}

export default App
