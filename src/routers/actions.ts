import { redirect } from 'react-router-dom'
import type { ActionFunction } from 'react-router-dom'

// Example action for login form
export const loginAction: ActionFunction = async ({ request }) => {
  const formData = await request.formData()
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  try {
    // Simulate API call
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    })

    if (!response.ok) {
      throw new Error('Invalid credentials')
    }

    const data = await response.json()

    // Store token
    localStorage.setItem('token', data.token)

    // Redirect to dashboard
    return redirect('/dashboard')
  } catch (error) {
    // Return error to be handled by the component
    return {
      error: error instanceof Error ? error.message : 'Login failed'
    }
  }
}

// Example action for logout
export const logoutAction: ActionFunction = async () => {
  localStorage.removeItem('token')
  return redirect('/auth/login')
}
