import { useCampfireStore } from '@/store/campfire'
import { LogOut } from 'lucide-react'

export function ExitTentButton() {
  const isInsideTent = useCampfireStore((s) => s.isInsideTent)
  const toggleInsideTent = useCampfireStore((s) => s.toggleInsideTent)

  if (!isInsideTent) return null

  const handleExit = () => {
    toggleInsideTent()
  }

  return (
    <button
      onClick={handleExit}
      className="absolute top-6 right-6 z-30 flex items-center gap-2 px-4 py-2.5 rounded-full backdrop-blur-md bg-black/40 border border-orange-200/20 text-orange-100/90 font-light tracking-wide hover:bg-black/50 hover:border-orange-300/30 transition-all duration-300 cursor-pointer group"
    >
      <LogOut className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
      <span className="text-sm">走出帐篷</span>
    </button>
  )
}
