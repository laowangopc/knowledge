import DefaultTheme from 'vitepress/theme'
import { h, nextTick, onMounted, onUnmounted, watch } from 'vue'
import { useRoute } from 'vitepress'
import '@fontsource-variable/geist'
import './custom.css'

const MotionLayout = {
  name: 'MotionLayout',
  setup() {
    const route = useRoute()
    let motionContext
    let motionPreference
    let runId = 0

    const clearMotion = () => {
      runId += 1
      motionContext?.revert()
      motionContext = undefined
    }

    const setupMotion = async () => {
      clearMotion()
      const currentRun = runId
      await nextTick()

      const reducedMotion = motionPreference ?? window.matchMedia('(prefers-reduced-motion: reduce)')
      if (route.path !== '/' || reducedMotion.matches) return

      const [gsapModule, scrollTriggerModule] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger')
      ])
      if (currentRun !== runId || route.path !== '/') return

      const gsap = gsapModule.gsap ?? gsapModule.default
      const ScrollTrigger = scrollTriggerModule.ScrollTrigger ?? scrollTriggerModule.default
      gsap.registerPlugin(ScrollTrigger)

      const scope = document.querySelector('.home-hero')?.closest('.VPDoc') ?? document.body
      motionContext = gsap.context(() => {
        gsap.from('.home-hero__copy > *', {
          y: 18,
          opacity: 0,
          duration: 0.68,
          stagger: 0.07,
          ease: 'power3.out'
        })

        gsap.from('.home-hero__media', {
          scale: 0.94,
          opacity: 0,
          duration: 0.82,
          ease: 'power3.out'
        })

        gsap.from('.flow-step', {
          y: 28,
          scale: 0.99,
          opacity: 0.86,
          stagger: 0.08,
          duration: 0.58,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.flow',
            start: 'top 82%',
            once: true
          }
        })

        gsap.utils.toArray('.motion-visual img').forEach((image) => {
          gsap.fromTo(image, {
            scale: 0.92,
            opacity: 0.68
          }, {
            scale: 1,
            opacity: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: image.closest('.motion-visual'),
              start: 'top 92%',
              end: 'center 48%',
              scrub: 0.45
            }
          })
        })

        gsap.from('.showcase-card', {
          y: 26,
          scale: 0.99,
          opacity: 0.86,
          stagger: 0.055,
          duration: 0.54,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.showcase-grid',
            start: 'top 86%',
            once: true
          }
        })
      }, scope)
    }

    const mountMotion = () => {
      motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
      motionPreference.addEventListener('change', setupMotion)
      setupMotion()
    }

    onMounted(mountMotion)
    watch(() => route.path, setupMotion)
    onUnmounted(() => {
      motionPreference?.removeEventListener('change', setupMotion)
      clearMotion()
    })

    return () => h(DefaultTheme.Layout)
  }
}

export default {
  ...DefaultTheme,
  Layout: MotionLayout
}
