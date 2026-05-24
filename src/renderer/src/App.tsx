import { Routes, Route, Navigate, useNavigate, useLocation } from 'react-router-dom'
import closeIcon from './assets/close.svg'
import minimizeIcon from './assets/minimize.svg'
import maximizeIcon from './assets/maximize.svg'
import { useEffect, useState } from 'react'
import Alarms from '@renderer/components/Alarms'
import Timers from '@renderer/components/Timers'
import Stopwatch from '@renderer/components/Stopwatch'

function App(): React.JSX.Element {
  const [focused, setFocused] = useState(true)
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    window.api.onFocus((f) => setFocused(f))
  }, [])

  return (
    <>
      <section className="main">
        <nav>
          <div className="traffic-lights-buttons">
            <button
              className={focused ? 'close' : 'close-inactive'}
              onClick={() => window.api.close()}
            >
              <img src={closeIcon} />
            </button>
            <button
              className={focused ? 'minimize' : 'minimize-inactive'}
              onClick={() => window.api.minimize()}
            >
              <img src={minimizeIcon} />
            </button>
            <button
              className={focused ? 'maximize' : 'maximize-inactive'}
              onClick={() => window.api.maximize()}
            >
              <img src={maximizeIcon} />
            </button>
          </div>
          <div className="nav-buttons">
            <button
              className={`alarms${location.pathname === '/alarms' ? ' active' : ''}${focused ? '' : ' inactive'}`}
              onClick={() => navigate('/alarms')}
            >
              Alarms
            </button>
            <button
              className={`stopwatch${location.pathname === '/stopwatch' ? ' active' : ''}${focused ? '' : ' inactive'}`}
              onClick={() => navigate('/stopwatch')}
            >
              Stopwatch
            </button>
            <button
              className={`timers${location.pathname === '/timers' ? ' active' : ''}${focused ? '' : ' inactive'}`}
              onClick={() => navigate('/timers')}
            >
              Timers
            </button>
          </div>
        </nav>
      </section>

      <Routes>
        <Route path="*" element={<Navigate to="/alarms" replace />} />
        <Route path="/alarms" element={<Alarms />} />
        <Route path="/stopwatch" element={<Stopwatch />} />
        <Route path="/timers" element={<Timers />} />
      </Routes>
    </>
  )
}

export default App
