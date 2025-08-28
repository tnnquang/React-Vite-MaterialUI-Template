import type { PayloadAction } from '@reduxjs/toolkit'
import { call, put, takeEvery } from 'redux-saga/effects'

import { loginStart, registerStart } from '../actions/auth-actions'
import { authSlice } from '../slices/auth-slice'
import { uiSlice } from '../slices/ui-slice'

interface User {
  id: string
  email: string
  name: string
  role: string
}

// Mock API functions - replace with your actual API
const authAPI = {
  login: async (credentials: { email: string; password: string }) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    if (credentials.email === 'admin@example.com' && credentials.password === 'password') {
      return {
        user: {
          id: '1',
          email: credentials.email,
          name: 'Admin User',
          role: 'admin'
        },
        token: 'mock-jwt-token'
      }
    }
    throw new Error('Invalid credentials')
  },

  register: async (userData: { email: string; password: string; name: string }) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    return {
      user: {
        id: Date.now().toString(),
        email: userData.email,
        name: userData.name,
        role: 'user'
      },
      token: 'mock-jwt-token'
    }
  }
}

function* loginSaga(action: PayloadAction<{ email: string; password: string }>) {
  try {
    yield put(uiSlice.actions.setLoading(true))

    const response: { user: User; token: string } = yield call(authAPI.login, action.payload)

    yield put(authSlice.actions.loginSuccess(response))
    yield put(
      uiSlice.actions.addNotification({
        type: 'success',
        message: 'Login successful!'
      })
    )
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Login failed'
    yield put(authSlice.actions.loginFailure(errorMessage))
    yield put(
      uiSlice.actions.addNotification({
        type: 'error',
        message: errorMessage
      })
    )
  } finally {
    yield put(uiSlice.actions.setLoading(false))
  }
}

function* registerSaga(action: PayloadAction<{ email: string; password: string; name: string }>) {
  try {
    yield put(uiSlice.actions.setLoading(true))

    const response: { user: User; token: string } = yield call(authAPI.register, action.payload)

    yield put(authSlice.actions.registerSuccess(response))
    yield put(
      uiSlice.actions.addNotification({
        type: 'success',
        message: 'Registration successful!'
      })
    )
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Registration failed'
    yield put(authSlice.actions.registerFailure(errorMessage))
    yield put(
      uiSlice.actions.addNotification({
        type: 'error',
        message: errorMessage
      })
    )
  } finally {
    yield put(uiSlice.actions.setLoading(false))
  }
}

export function* authSaga() {
  yield takeEvery(loginStart.type, loginSaga)
  yield takeEvery(registerStart.type, registerSaga)
}
