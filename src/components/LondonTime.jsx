import { useEffect, useState } from 'react'
import { MapPin } from 'lucide-react'
const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Europe/London',
  hour: '2-digit',
  minute: '2-digit',
  timeZoneName: 'short',
})
export default function LondonTime() {
  const [time, setTime] = useState('')
  useEffect(() => {
    const update = () => setTime(clock.format(new Date()))
    update()
    const id = setInterval(update, 10000)
    return () => clearInterval(id)
  }, [])
  return (
    <div className="city">
      <MapPin size={16} /> London, UK{' '}
      {time && (
        <>
          <i />
          {time}
        </>
      )}
    </div>
  )
}
