import cheering from '../assets/Mascot/Cheering.svg'
import curious from '../assets/Mascot/Curious.svg'
import flapping from '../assets/Mascot/Flapping.svg'
import flying from '../assets/Mascot/Flying.svg'
import love from '../assets/Mascot/Love.svg'
import peeking from '../assets/Mascot/Peeking.svg'
import reading from '../assets/Mascot/Reading.svg'
import sitting from '../assets/Mascot/Sitting.svg'
import sleeping from '../assets/Mascot/Sleeping.svg'
import thinking from '../assets/Mascot/Thinking.svg'
import walking from '../assets/Mascot/Walking.svg'
import welcoming from '../assets/Mascot/Welcoming.svg'
import working from '../assets/Mascot/Working.svg'
import writing from '../assets/Mascot/Writing.svg'
import mainLogo from '../assets/Mascot/mainlogo.svg'

/**
 * Reusable Raven mascot.
 *
 * Usage:
 *   <Mascot pose="reading" flip size="lg" />
 *   <Mascot pose="welcoming" size="md" className="mx-auto" />
 *
 * Props:
 * - pose: which SVG (see POSES keys below)
 * - flip: mirror horizontally so the mascot faces the opposite way
 * - size: sm | md | lg | xl  (or pass your own width class via className)
 * - className: extra Tailwind classes
 * - alt: accessible label
 */
export const MASCOT_POSES = {
  cheering,
  curious,
  flapping,
  flying,
  love,
  peeking,
  reading,
  sitting,
  sleeping,
  thinking,
  walking,
  welcoming,
  working,
  writing,
  mainlogo: mainLogo,
}

const SIZE = {
  sm: 'w-28 md:w-36',
  md: 'w-40 md:w-52',
  lg: 'w-48 md:w-64',
  xl: 'w-56 md:w-72 lg:w-80',
}

export default function Mascot({
  pose = 'reading',
  flip = false,
  size = 'md',
  className = '',
  alt,
}) {
  const src = MASCOT_POSES[pose]
  if (!src) return null

  const widthClass = SIZE[size] ?? ''

  return (
    <img
      src={src}
      alt={alt ?? `Raven mascot, ${pose}`}
      draggable={false}
      className={[
        'pointer-events-none select-none object-contain drop-shadow-sm',
        widthClass,
        flip ? '-scale-x-100' : '',
        className,
      ].filter(Boolean).join(' ')}
    />
  )
}
