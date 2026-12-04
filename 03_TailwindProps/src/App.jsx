// import { useState } from 'react'
import './App.css'
import Card from './components/Card'

function App() {


  return (
    <>
      {/* <h1 className="text-5xl bg-green-500 p-3 rounded-3xl"> Hello World</h1> */}
      <Card teaName="milk tea" city="Dhaka" />
      <Card />
    </>
  )
}

export default App
