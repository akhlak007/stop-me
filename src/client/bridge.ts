// Connects the game page to Reddit: opening a mode in the expanded (full-screen) view and opening the thread.
import {navigateTo, requestExpandedMode} from '@devvit/web/client'

type Bridge = {
  expand(event: MouseEvent, entry: string): void
  openThread(postId: string | null): void
}

const bridge: Bridge = {
  expand(event, entry) {
    try {
      requestExpandedMode(event, entry)
    } catch (err) {
      console.error('expand failed', err)
    }
  },
  openThread(postId) {
    if (postId && /^[a-z0-9]+$/.test(postId))
      navigateTo(`https://www.reddit.com/comments/${postId}`)
  },
}

;(window as unknown as {mistReddit: Bridge}).mistReddit = bridge
