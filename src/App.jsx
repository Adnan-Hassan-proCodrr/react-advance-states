import React from 'react'
import Counter from './components/Counter'
import ToggleText from './components/ToggleText'
import InputTracker from './components/InputTracker'
import ThemeSwitcher from './components/ThemeSwitcher'
import Dashboard from './components/Dashboard'

const App = () => {
  return (
    <>
    <ThemeSwitcher/>
      <Counter/>
      <hr />
      <ToggleText />
      <hr />
      <InputTracker/>
      <hr />
      <Dashboard/>
    </>
  )
}

export default App
