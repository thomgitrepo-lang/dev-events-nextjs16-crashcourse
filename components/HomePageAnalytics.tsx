'use client'

import { useEffect } from "react"
import posthog from "posthog-js"

const HomePageAnalytics = () => {
  useEffect(() => {
    // Synchronize with the external PostHog system to record funnel entry
    posthog.capture('home_page_viewed', {
      page: 'home',
    })
  }, [])

  return null
}

export default HomePageAnalytics
