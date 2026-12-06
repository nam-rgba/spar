import { useEffect, useRef } from "react"


interface KeyDownConfig {
    shortcut: string;
    onKey: () => void;
}

export const useKeyDo = <T>(config: KeyDownConfig) => {
    const ref = useRef<T>(null)
    const { shortcut, onKey } = config

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === shortcut && e.ctrlKey) {
                e.preventDefault()
                onKey();
            }
        }
        document.addEventListener('keydown', handleKeyDown)
        return () => {
            document.removeEventListener('keydown', handleKeyDown)
        }
    }, [])

    return { ref };

}