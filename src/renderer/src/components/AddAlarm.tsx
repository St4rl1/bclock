import { useState } from 'react'
import '../assets/main.css'

const AddAlarm = ({ onClose }) => {
  const [hour, setHour] = useState('10')
  const [minute, setMinute] = useState('00')
  const [days, setDays] = useState<number[]>([])
  const [label, setLabel] = useState('')
  const [sound, setSound] = useState('None')
  const [snooze, setSnooze] = useState(true)

  const allDays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']

  const toggleDay = (i) => {
    setDays((prev) => (prev.includes(i) ? prev.filter((d) => d !== i) : [...prev, i]))
  }

  const handleHourChange = (e) => setHour(e.target.value)
  const handleMinuteChange = (e) => setMinute(e.target.value)

  const handleHourBlur = () => {
    const val = Math.min(23, Math.max(0, parseInt(hour) || 0))
    setHour(String(val).padStart(2, '0'))
  }

  const handleMinuteBlur = () => {
    const val = Math.min(59, Math.max(0, parseInt(minute) || 0))
    setMinute(String(val).padStart(2, '0'))
  }

  const handleSave = async () => {
    const newAlarm = {
      id: crypto.randomUUID(),
      hour: parseInt(hour) || 0,
      minute: parseInt(minute) || 0,
      repeat: {
        mon: days.includes(0),
        tue: days.includes(1),
        wed: days.includes(2),
        thu: days.includes(3),
        fri: days.includes(4),
        sat: days.includes(5),
        sun: days.includes(6)
      },
      label: label || 'Alarm',
      sound,
      snooze,
      enabled: true
    }

    const existing = await window.api.getAlarms()
    await window.api.saveAlarms([...existing, newAlarm])
    onClose()
  }

  return (
    <div className="popup-overlay" onClick={onClose}>
      <div className="popup" onClick={(e) => e.stopPropagation()}>
        <div className="time-display">
          <div className="time">
            <input
              type="number"
              value={hour}
              onChange={handleHourChange}
              onBlur={handleHourBlur}
              onFocus={(e) => e.target.select()}
              onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
              min={0}
              max={23}
            />
            <span>:</span>
            <input
              type="number"
              value={minute}
              onChange={handleMinuteChange}
              onBlur={handleMinuteBlur}
              onFocus={(e) => e.target.select()}
              onKeyDown={(e) => e.key === 'Enter' && (e.target as HTMLInputElement).blur()}
              min={0}
              max={59}
            />
          </div>
        </div>

        <div className="row">
          <span>Repeat:</span>
          <div className="days">
            {allDays.map((d, i) => (
              <button
                key={i}
                className={days.includes(i) ? 'active' : ''}
                onClick={() => toggleDay(i)}
              >
                {d}
              </button>
            ))}
          </div>
        </div>

        <div className="row">
          <span>Label:</span>
          <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="Alarm" />
        </div>

        <div className="row">
          <span>Sound:</span>
          <select value={sound} onChange={(e) => setSound(e.target.value)}>
            <option>None</option>
          </select>
        </div>

        <label className="snooze-row">
          <input type="checkbox" checked={snooze} onChange={(e) => setSnooze(e.target.checked)} />
          <span className="custom-checkbox">
            {snooze && (
              <svg
                width="9"
                height="9"
                viewBox="-0.5 -0.5 9 9"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g filter="url(#filter0_d_28_19)">
                  <path
                    d="M1.25 4.75008L3.5 7.25008L7.75 0.750084"
                    stroke="white"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </g>
                <defs>
                  <filter
                    id="filter0_d_28_19"
                    x="0"
                    y="0"
                    width="9.00009"
                    height="9.00008"
                    filterUnits="userSpaceOnUse"
                    colorInterpolationFilters="sRGB"
                  >
                    <feFlood floodOpacity="0" result="BackgroundImageFix" />
                    <feColorMatrix
                      in="SourceAlpha"
                      type="matrix"
                      values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                      result="hardAlpha"
                    />
                    <feOffset dy="0.5" />
                    <feGaussianBlur stdDeviation="0.25" />
                    <feColorMatrix
                      type="matrix"
                      values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.2 0"
                    />
                    <feBlend
                      mode="normal"
                      in2="BackgroundImageFix"
                      result="effect1_dropShadow_28_19"
                    />
                    <feBlend
                      mode="normal"
                      in="SourceGraphic"
                      in2="effect1_dropShadow_28_19"
                      result="shape"
                    />
                  </filter>
                </defs>
              </svg>
            )}
          </span>
          Snooze
        </label>

        <div className="actions">
          <button onClick={onClose}>Cancel</button>
          <button className="save" onClick={handleSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddAlarm
