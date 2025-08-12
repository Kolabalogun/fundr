import { configureStore } from '@reduxjs/toolkit'
import toggleSidebarReducer from './features/toggleSidebar'

export const store = () => {
  return configureStore({
    reducer: {
      toggleSidebar: toggleSidebarReducer,
    },
  })
}

export type AppStore = ReturnType<typeof store>
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']