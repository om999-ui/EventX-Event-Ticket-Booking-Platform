import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import NProgress from "nprogress"
import "nprogress/nprogress.css"

function NavigationProgress() {
  const location = useLocation()

  useEffect(() => {
    NProgress.start()

    const timer = setTimeout(() => {
      NProgress.done()
    }, 250)

    return () => {
      clearTimeout(timer)
      NProgress.done()
    }
  }, [location.pathname])

  return null
}

export default NavigationProgress