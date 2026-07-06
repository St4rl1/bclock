import { useState, useEffect } from 'react'
import closeIcon from '@renderer/assets/close.svg'
import { Alarm } from '../types'

const ALL_DAYS = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su']
const DAY_KEYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']

const AlarmCard = ({ alarm, onToggle, onDelete }) => {
  const anyRepeat = DAY_KEYS.some((k) => alarm.repeat[k])

  const repeatLabel = (() => {
    if (!anyRepeat) return 'Never'

    const active = DAY_KEYS.filter((k) => alarm.repeat[k])

    if (active.length === 7) return 'Every Day'

    const isWeekdays =
      ['mon', 'tue', 'wed', 'thu', 'fri'].every((k) => alarm.repeat[k]) &&
      !alarm.repeat.sat &&
      !alarm.repeat.sun
    if (isWeekdays) return 'Weekdays'

    const isWeekends = alarm.repeat.sat && alarm.repeat.sun && active.length === 2
    if (isWeekends) return 'Weekends'

    return active.map((k) => ALL_DAYS[DAY_KEYS.indexOf(k)]).join(', ')
  })()

  return (
    <div className={`alarm-card${alarm.enabled ? '' : ' disabled'}`}>
      <div className="alarm-delete">
        <button className="alarm-delete-button" onClick={() => onDelete(alarm.id)}>
          <img src={closeIcon} />
        </button>
      </div>
      <div className="alarm-time">
        {String(alarm.hour).padStart(2, '0')}:{String(alarm.minute).padStart(2, '0')}
      </div>
      <div className="alarm-label">{alarm.label}</div>

      <div className="alarm-repeat">Repeat: {repeatLabel}</div>
      <div className="alarm-sound">Sound: {alarm.sound}</div>

      <div className="alarm-card-footer">
        <button
          className={`alarm-toggle${alarm.enabled ? ' on' : ' off'}`}
          onClick={() => onToggle(alarm.id)}
          aria-label="Toggle alarm"
        />
      </div>
    </div>
  )
}

const Alarms = () => {
  const [alarms, setAlarms] = useState<Alarm[]>([])

  useEffect(() => {
    window.api.getAlarms().then(setAlarms)
    window.api.onAlarmsChanged(() => {
      window.api.getAlarms().then(setAlarms)
    })
  }, [])

  const handleDelete = async (id) => {
    const updated = alarms.filter((a) => a.id !== id)
    await window.api.saveAlarms(updated)
    setAlarms(updated)
  }

  const handleToggle = (id) => {
    setAlarms((prev) => prev.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a)))
  }

  return (
    <div className="alarm-list">
      {alarms.map((alarm) => (
        <AlarmCard key={alarm.id} alarm={alarm} onToggle={handleToggle} onDelete={handleDelete} />
      ))}
    </div>
  )
}

export default Alarms
