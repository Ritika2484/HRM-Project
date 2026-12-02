import { lazy, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom'
import { StartupLoader } from './components/Brand.jsx'
import { AchievementCelebrations } from './components/Celebrations.jsx'
import Shell from './components/Shell.jsx'
import { KudosProvider } from './context/KudosContext.jsx'
import '@fontsource-variable/inter'
import '@fontsource-variable/plus-jakarta-sans'
import './styles.css'
import './experience.css'

const Dashboard = lazy(() => import('./pages/Dashboard.jsx'))
const GiveRecognition = lazy(() => import('./pages/GiveRecognition.jsx'))
const RecognitionWall = lazy(() => import('./pages/RecognitionWall.jsx'))
const Achievements = lazy(() => import('./pages/Achievements.jsx'))
const Rewards = lazy(() => import('./pages/Rewards.jsx'))
const HrOverview = lazy(() => import('./pages/HrOverview.jsx'))
const HrNominations = lazy(() => import('./pages/HrAdmin.jsx').then((module) => ({ default: module.HrNominations })))
const HrEmployees = lazy(() => import('./pages/HrAdmin.jsx').then((module) => ({ default: module.HrEmployees })))
const HrSettings = lazy(() => import('./pages/HrAdmin.jsx').then((module) => ({ default: module.HrSettings })))
const HrAnalytics = lazy(() => import('./pages/HrAnalytics.jsx'))
const About = lazy(() => import('./pages/About.jsx'))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
      <KudosProvider>
        <StartupLoader>
          <Routes>
            <Route element={<Shell key="employee" />}>
              <Route index element={<Dashboard />} />
              <Route path="give" element={<GiveRecognition />} />
              <Route path="wall" element={<RecognitionWall />} />
              <Route path="achievements" element={<Achievements />} />
              <Route path="rewards" element={<Rewards />} />
              <Route path="about" element={<About />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
            <Route path="hr" element={<Shell key="hr" />}>
              <Route index element={<HrOverview />} />
              <Route path="nominations" element={<HrNominations />} />
              <Route path="employees" element={<HrEmployees />} />
              <Route path="analytics" element={<HrAnalytics />} />
              <Route path="settings" element={<HrSettings />} />
              <Route path="*" element={<Navigate to="/hr" replace />} />
            </Route>
          </Routes>
          <AchievementCelebrations />
        </StartupLoader>
      </KudosProvider>
    </HashRouter>
  </StrictMode>,
)
