import { useSpring, useTransform, motion, useReducedMotion, useScroll } from 'framer-motion'

const orbs = ['one', 'two', 'three', 'four', 'five', 'six', 'seven']

export default function AuroraBackground({ pointerX, pointerY }) {
  const reduceMotion = useReducedMotion()
  const { scrollY } = useScroll()
  const parallaxX = useSpring(useTransform(pointerX, [-1, 1], [-18, 18]), { stiffness: 55, damping: 22 })
  const parallaxY = useSpring(useTransform(pointerY, [-1, 1], [-12, 12]), { stiffness: 55, damping: 22 })
  const reverseParallaxX = useTransform(parallaxX, (value) => -value * 0.65)
  const reverseParallaxY = useTransform(parallaxY, (value) => -value * 0.65)
  const scrollOpacity = useTransform(scrollY, [0, 620], [1, 0.5], { clamp: true })

  return (
    <motion.div
      aria-hidden="true"
      className="aurora-background pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
      style={{ opacity: reduceMotion ? 1 : scrollOpacity }}
    >
      <motion.div
        className="aurora-blob-layer absolute inset-0"
        style={reduceMotion ? undefined : { x: parallaxX, y: parallaxY }}
      >
        <span className="aurora-blob aurora-blob--sky" />
        <span className="aurora-blob aurora-blob--lavender" />
        <span className="aurora-blob aurora-blob--peach" />
        <span className="aurora-blob aurora-blob--pink" />
        <span className="aurora-blob aurora-blob--white" />
      </motion.div>
      <motion.div
        className="aurora-orb-layer absolute inset-0"
        style={reduceMotion ? undefined : { x: reverseParallaxX, y: reverseParallaxY }}
      >
        {orbs.map((orb) => <span key={orb} className={`aurora-orb aurora-orb--${orb}`} />)}
      </motion.div>
      <div className="aurora-bottom-fade absolute inset-x-0 bottom-0" />
    </motion.div>
  )
}
