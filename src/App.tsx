import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

//section headers -- type is enum
type tabKey = "tasks" | "hobbies" | "rewards" | "stats" | "log";

const TABS: { key: tabKey, label: string }[] = [
  { key: "tasks", label: "Tasks" },
  { key: "hobbies", label: "Hobbies" },
  { key: "rewards", label: "Rewards" },
  { key: "stats", label: "Stats" },
  { key: "log", label: "Log" },
];

function App() {
  return (
    <div>ignore</div>
  )
}

export default App
