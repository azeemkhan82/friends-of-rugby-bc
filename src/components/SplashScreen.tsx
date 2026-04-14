import { useState, useEffect } from "react"
import { ShaderAnimation } from "@/components/ui/shader-animation"

export function SplashScreen({ onComplete }: { onComplete: () => void }) {
  const [fadeOut, setFadeOut] = useState(false)

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setFadeOut(true)
    }, 3000)

    const removeTimer = setTimeout(() => {
      onComplete()
    }, 3800)

    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(removeTimer)
    }
  }, [onComplete])

  const handleClick = () => {
    setFadeOut(true)
    setTimeout(onComplete, 800)
  }

  return (
    <div
      className={`fixed inset-0 z-[9999] cursor-pointer transition-opacity duration-700 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
      onClick={handleClick}
    >
      <ShaderAnimation />
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <img
          src="/logo.png"
          alt="Friends of Rugby BC"
          className="w-24 h-24 md:w-32 md:h-32 object-contain mb-6 drop-shadow-2xl"
        />
        <span className="text-center text-5xl md:text-7xl leading-none font-semibold tracking-widest text-white drop-shadow-2xl font-heading">
          FRIENDS OF RUGBY BC
        </span>
        <p className="mt-4 text-sm text-white/60 uppercase tracking-widest">
          Click anywhere or wait to enter
        </p>
      </div>
    </div>
  )
}
