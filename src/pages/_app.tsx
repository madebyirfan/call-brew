// pages/_app.tsx or wherever you initialize global logic
import type { AppProps } from 'next/app'
import { useRoomChangeNotifications } from '@/hooks/useRoomChangeNotifications'

function MyApp({ Component, pageProps }: AppProps) {
  useRoomChangeNotifications()

  return <Component {...pageProps} />
}

export default MyApp
