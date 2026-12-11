import { configureStore } from '@reduxjs/toolkit'
import counterReducer from "../slices/counter/counterSlice"
import { count } from 'node:console'

export const store = configureStore({
  reducer: {
    counter : counterReducer
  }
})