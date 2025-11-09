import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./styles/general.css"

const TEST_VARIABLE: string = import.meta.env.VITE_TEST_VARIABLE || "__VITE_TEST_VARIABLE__";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <main className="">
      <App />
    </main>
  </StrictMode>,
)

export default function App() {
  return (
    <>
      <div >
        <h1>My Cool App</h1>
        <p>Test Variable: {TEST_VARIABLE}</p>
        <button onClick={async () => {
          try {
            const response = await fetch('http://localhost:3002/api/hello');
            console.log(await response.json());
          } catch (error) {
            console.error('Error:', error);
          }
        }}
        >
          Click Me
        </button>
      </div>
    </>
  )
}

