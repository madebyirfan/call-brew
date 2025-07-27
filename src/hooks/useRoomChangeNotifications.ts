// hooks/useRoomChangeNotifications.ts
import { useEffect } from 'react'
import PocketBase from 'pocketbase'

const pb = new PocketBase(process.env.NEXT_PUBLIC_POCKETBASE_URL)

export const useRoomChangeNotifications = () => {
  useEffect(() => {
    // Ask for permission to show notifications
    if (Notification.permission !== 'granted') {
      Notification.requestPermission()
    }

    // Subscribe to room collection changes
    const subscribe = async () => {
      await pb.collection('rooms').subscribe('*', (e) => {
        console.log('Room changed:', e)

        if (Notification.permission === 'granted') {
          new Notification('Room Updated', {
            body: `Room "${e.record.name}" has been modified.`,
          })
        }
      })
    }

    subscribe()

    return () => {
      pb.collection('rooms').unsubscribe('*')
    }
  }, [])
}
