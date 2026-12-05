import { NavLink, Route, Routes } from 'react-router-dom'
import { Shell, Side, Main } from './layout'
import { Dashboard } from './pages/Dashboard'
import { Partners } from './pages/Partners'
import { Settings } from './pages/Settings'

export function App() {
  return (
    <Shell>
      <Side>
        <strong style={{ fontSize: 18, marginBottom: 16 }}>Partner portal</strong>
        <NavLink to="/" end>Dashboard</NavLink>
        <NavLink to="/partners">Partners</NavLink>
        <NavLink to="/settings">Settings</NavLink>
      </Side>
      <Main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/partners" element={<Partners />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </Main>
    </Shell>
  )
}
