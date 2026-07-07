import { Routes, Route, Navigate } from 'react-router-dom'
import ProtectedRoute from './ProtectedRoute'
import Layout from '../components/layout/Layout'

import Login from '../pages/Auth/Login'
import Register from '../pages/Auth/Register'
import Dashboard from '../pages/Dashboard/Dashboard'
import Search from '../pages/Search/Search'
import UserDetails from '../pages/UserDetails/UserDetails'
import RepositoryDetails from '../pages/RepositoryDetails/RepositoryDetails'
import Favorites from '../pages/Favorites/Favorites'
import Collections from '../pages/Collections/Collections'
import Notifications from '../pages/Notifications/Notifications'
import Settings from '../pages/Settings/Settings'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
        element={
          <ProtectedRoute>
            <Layout />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/search" element={<Search />} />
        <Route path="/users/:username" element={<UserDetails />} />
        <Route path="/repos/:owner/:repo" element={<RepositoryDetails />} />
        <Route path="/favorites" element={<Favorites />} />
        <Route path="/collections" element={<Collections />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/settings" element={<Settings />} />
      </Route>

      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="*" element={<Navigate to="/dashboard" replace />} />
    </Routes>
  )
}
