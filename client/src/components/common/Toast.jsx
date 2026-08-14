import { useEffect } from "react"

function Toast({
  message,
  type = "success",
  onClose,
}) {
  useEffect(() => {
    if (!message) return

    const timer = setTimeout(() => {
      onClose()
    }, 3500)

    return () => clearTimeout(timer)
  }, [message, onClose])

  if (!message) {
    return null
  }

  const styles = {
    success: {
      icon: "✓",
      border: "border-green-500/20",
      background: "bg-green-500/10",
      text: "text-green-400",
    },

    error: {
      icon: "✕",
      border: "border-red-500/20",
      background: "bg-red-500/10",
      text: "text-red-400",
    },

    warning: {
      icon: "!",
      border: "border-yellow-500/20",
      background: "bg-yellow-500/10",
      text: "text-yellow-400",
    },

    info: {
      icon: "i",
      border: "border-blue-500/20",
      background: "bg-blue-500/10",
      text: "text-blue-400",
    },
  }

  const style = styles[type] || styles.success

  return (
    <div className="fixed top-6 right-6 z-[9999] animate-[slideIn_0.3s_ease-out]">
      <div
        className={`flex items-center gap-3 min-w-[300px] max-w-md px-4 py-3 rounded-xl border backdrop-blur-xl shadow-2xl ${style.border} ${style.background}`}
      >

        <div
          className={`w-7 h-7 rounded-full border border-current flex items-center justify-center text-sm font-bold ${style.text}`}
        >
          {style.icon}
        </div>

        <p className={`flex-1 text-sm font-medium ${style.text}`}>
          {message}
        </p>

        <button
          type="button"
          onClick={onClose}
          className="text-gray-500 hover:text-white transition text-lg"
        >
          ×
        </button>

      </div>
    </div>
  )
}

export default Toast