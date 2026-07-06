export interface Alarm {
  id: string
  hour: number
  minute: number
  repeat: {
    mon: boolean
    tue: boolean
    wed: boolean
    thu: boolean
    fri: boolean
    sat: boolean
    sun: boolean
  }
  label: string
  sound: string
  snooze: boolean
  enabled: boolean
}
