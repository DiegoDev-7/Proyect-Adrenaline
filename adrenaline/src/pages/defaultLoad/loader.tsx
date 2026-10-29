// Hooks
import { useEffect, useState } from "react"

// Components
import FallingFlowers from "../components/FallingFlowers"


// Configuration of names with delay
const titles = ["Adrenaline", "アドレナリン"]
const activeDuration = 2450
const transitionDuration = 1200


// Loader screen
function Loader() {
  const [titleIndex, setTitleIndex] = useState(0)
  const [titlePhase, setTitlePhase] = useState<"active" | "defuse">("active")

  // Time counter and change the words
  useEffect(() => {
    const timeout = window.setTimeout(() => {
      if (titlePhase === "active") {
        setTitlePhase("defuse")
        return
      }

      setTitleIndex((currentIndex) => (currentIndex + 1) % titles.length)
      setTitlePhase("active")
    }, titlePhase === "active" ? activeDuration : transitionDuration)

    return () => window.clearTimeout(timeout)
  }, [titlePhase])


  return (
    <main className="loader">
      
      {/* Falling flowers */}
      <FallingFlowers />


      {/* On-screen charge indicator */}
      <div className="box_loader_text" aria-live="polite" aria-atomic="true">
        
        <span
          className={`loader-text ${titlePhase}`}
          data-text={titles[titleIndex]}
          key={titleIndex}
        >
          
          {Array.from(titles[titleIndex], (letter, index) => (
            <span
              aria-hidden="true"
              className="loader-letter"
              key={`${letter}-${index}`}
              style={{ animationDelay: `${index * 45}ms` }}
            >
              {letter}
            </span>
          ))}

        </span>

        <span className="sr-only">{titles[titleIndex]}</span>

      </div>

    </main>
  )
}

export default Loader
