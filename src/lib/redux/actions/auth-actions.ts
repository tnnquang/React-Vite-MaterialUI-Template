import { createAction } from '@reduxjs/toolkit'

// Action creators for sagas
export const loginStart = createAction<{ email: string; password: string }>('auth/loginStart')
export const registerStart = createAction<{ email: string; password: string; name: string }>('auth/registerStart')
