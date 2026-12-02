/* Kerala Dawn — split Latin text into word spans so sections can stagger them.
   Never use on Malayalam script (render Malayalam intact with lang="ml"). */

export function Words({ text, className = '' }: { text: string; className?: string }) {
  return (
    <>
      {text.split(/\s+/).filter(Boolean).map((w, i, arr) => (
        <span key={`${w}-${i}`} className={`kd-word ${className}`}>
          {w}
          {i < arr.length - 1 ? ' ' : ''}
        </span>
      ))}
    </>
  )
}
