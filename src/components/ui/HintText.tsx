import { useEffect, useState } from 'react'
import { useCampfireStore } from '@/store/campfire'

export function HintText() {
  const [visible, setVisible] = useState(true)
  const isInsideTent = useCampfireStore((s) => s.isInsideTent)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
    }, 8000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div
      className={`absolute bottom-6 left-1/2 -translate-x-1/2 z-20 transition-opacity duration-1000 ${
        visible ? 'opacity-80' : 'opacity-0'
      }`}
    >
      <div className="flex flex-col items-center gap-2 px-4 py-3 rounded-xl backdrop-blur-md bg-black/30 border border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
          <span className="text-sm text-orange-100/90 font-light tracking-wide">
            点击空地添加木柴 · 拖拽物品摆放位置
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-sm text-amber-100/80 font-light tracking-wide">
            {isInsideTent ? '点击帐篷门帘出去' : '点击帐篷门帘进入'}
          </span>
        </div>
      </div>
    </div>
  )
}
