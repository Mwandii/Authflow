# AuthFlow

A simple authentication system built with React and Supabase, featuring sign up, sign in, protected routes, and session-based access control.

---

## Overview

AuthFlow demonstrates a complete authentication lifecycle:

- User registration (Sign Up)
- User login (Sign In)
- Session persistence
- Protected dashboard route
- Secure sign out with redirection

The project focuses on understanding how authentication works in real-world frontend applications, especially route protection and session handling.

---

## Features

- Email & password authentication
- Session-based login state
- Protected routes using a custom Private Route component
- Automatic redirects based on authentication state
- Clean UI built with Tailwind CSS
- Global auth state management using Context API

---

## Tech Stack

- React
- React Router
- Supabase Auth
- Tailwind CSS
- Context API

---

## App Flow

1. User signs up with email and password  
2. User is automatically redirected to the Dashboard  
3. Dashboard is protected — cannot be accessed without authentication  
4. User can sign out and is redirected back to Sign Up  
5. Existing users can sign in and regain access to the Dashboard  

---

## Protected Routes

At first, the dashboard route was publicly accessible via direct URL navigation.

To fix this, a `PrivateRoute` component was implemented to:

- Check if a valid session exists
- Allow access only if authenticated
- Redirect unauthenticated users back to the authentication pages

This ensured proper route-level security instead of relying only on UI logic.

---

## Key Learning

This project helped reinforce an important concept:

> Authentication is not just about logging in users — it’s about controlling access to routes and protecting application state.

---
