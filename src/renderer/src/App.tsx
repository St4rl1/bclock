import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'
import closeIcon from './assets/close.svg'
import minimizeIcon from './assets/minimize.svg'
import maximizeIcon from './assets/maximize.svg'
import plusActive from './assets/plusActive.svg'
import plusInactive from './assets/plusInactive.svg'
import { useEffect, useState } from 'react'
import Alarms from '@renderer/components/Alarms'
import Timers from '@renderer/components/Timers'
import Stopwatch from '@renderer/components/Stopwatch'
import AddAlarm from '@renderer/components/AddAlarm'

function App(): React.JSX.Element {
  const [showAddAlarm, setShowAddAlarm] = useState(false)

  const [focused, setFocused] = useState(true)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    window.api.onFocus((f) => setFocused(f))
  }, [])

  return (
    <div className={focused ? '' : ' unfocused'}>
      <nav>
        <div className="traffic-lights-buttons">
          <button className="close" onClick={() => window.api.close()}>
            <img src={closeIcon} />
          </button>
          <button className="minimize" onClick={() => window.api.minimize()}>
            <img src={minimizeIcon} />
          </button>
          <button className="maximize" onClick={() => window.api.maximize()}>
            <img src={maximizeIcon} />
          </button>
        </div>
        <div className="nav-buttons">
          <button
            className={`alarms${location.pathname === '/alarms' ? ' active' : ''}`}
            onClick={() => navigate('/alarms')}
          >
            Alarms
          </button>
          <button
            className={`stopwatch${location.pathname === '/stopwatch' ? ' active' : ''}`}
            onClick={() => navigate('/stopwatch')}
          >
            Stopwatch
          </button>
          <button
            className={`timers${location.pathname === '/timers' ? ' active' : ''}`}
            onClick={() => navigate('/timers')}
          >
            Timers
          </button>
        </div>
        <div className="add-button">
          <button onClick={() => setShowAddAlarm(true)}>
            <img className="icon-inactive" src={plusInactive} />
            <img className="icon-active" src={plusActive} />
          </button>
        </div>
      </nav>

      <div style={{ position: 'relative' }}>
        <Routes>
          <Route path="*" element={<Navigate to="/alarms" replace />} />
          <Route path="/alarms" element={<Alarms />} />
          <Route path="/stopwatch" element={<Stopwatch />} />
          <Route path="/timers" element={<Timers />} />
        </Routes>

        {showAddAlarm && <AddAlarm onClose={() => setShowAddAlarm(false)} />}
      </div>
    </div>
  )
}

export default App
