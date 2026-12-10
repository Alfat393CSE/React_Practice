// import { useState } from 'react'
import Card from "./components/Card";

function App() {
  return (
    <div className="flex flex-wrap justify-center items-center flex-col w-full bg-gray-500 min-h-screen">
      <h1>Tailwind and Props </h1>
      <br />
      <Card
        name="Cat image"
        image="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSICmPX7HVrXVG2gS_IWLY_caJf42RHkS3GgaBlU_cUAQ&s=10"
        alt="Featured content"
      />
      <Card />
    </div>
  );
}

export default App;
