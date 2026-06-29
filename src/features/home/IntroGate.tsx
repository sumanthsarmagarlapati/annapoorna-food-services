import { useCallback, useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Leaf, ArrowRight, Fish } from '@phosphor-icons/react'
import { useUiStore } from '@/store/uiStore'
import type { VegType } from '@/types'
import s from './IntroGate.module.css'

export default function IntroGate() {
  const navigate     = useNavigate()
  const setMode      = useUiStore((st) => st.setMode)
  const setIntroSeen = useUiStore((st) => st.setIntroSeen)
  const innerRef = useRef<HTMLDivElement>(null)
  const [exiting, setExiting]         = useState(false)
  const [secondsLeft, setSecondsLeft] = useState(10)

  // Scale the inner content to fill any viewport, same logic as DesignFrame
  useEffect(() => {
    const fit = () => {
      const el = innerRef.current
      if (!el) return
      // scale by width; cap at 1 so we don't blow up on small screens
      const scale = Math.min(window.innerWidth / 1440, window.innerHeight / 900)
      el.style.transform       = `scale(${scale})`
      el.style.transformOrigin = 'center center'
    }
    fit()
    window.addEventListener('resize', fit)
    return () => window.removeEventListener('resize', fit)
  }, [])

  const enter = useCallback(
    (mode: VegType) => {
      setExiting(true)
      setMode(mode)
      setIntroSeen(true)
      try { localStorage.setItem('apn_intro', '1') } catch {}
      setTimeout(() => navigate('/store'), 520)
    },
    [setMode, setIntroSeen, navigate],
  )

  const skip = useCallback(() => {
    setMode('veg')
    setIntroSeen(true)
    try { localStorage.setItem('apn_intro', '1') } catch {}
    navigate('/store')
  }, [setMode, setIntroSeen, navigate])

  // 10-second auto-redirect + countdown
  useEffect(() => {
    const autoTimer  = setTimeout(() => enter('veg'), 10_000)
    const tickTimer  = setInterval(
      () => setSecondsLeft((n) => Math.max(0, n - 1)),
      1_000,
    )
    return () => { clearTimeout(autoTimer); clearInterval(tickTimer) }
  }, [enter])

  return (
    <div className={`${s.overlay} ${exiting ? s.exiting : ''}`}>
      {/* inner: scaled to fill any viewport */}
      <div ref={innerRef} className={s.inner}>

        {/* Steaming seal */}
        <div className={s.sealWrap}>
          <span className={`${s.steam} ${s.steamL}`} />
          <span className={`${s.steam} ${s.steamC}`} />
          <span className={`${s.steam} ${s.steamR}`} />
          <img
            src="/designs/assets/logo-seal.jpeg"
            alt="Annapoorna"
            className={s.seal}
          />
        </div>

        {/* Brand */}
        <div className={s.brandName}>Annapoorna<span>.</span></div>
        <div className={s.tagline}>Homemade. Authentic. Delivered fresh.</div>

        {/* Prompt */}
        <div className={s.label}>Which kitchen are you visiting?</div>

        {/* Choice cards */}
        <div className={s.cards}>

          {/* Veg */}
          <div className={s.cardVeg} onClick={() => enter('veg')}>
            <div className={s.iconCircleVeg}><Leaf weight="fill" size={30} /></div>
            <div className={s.cardHead}>
              <span className={s.vegMark}><span className={s.vegDot} /></span>
              <span className={s.cardTitleVeg}>Veg Kitchen</span>
            </div>
            <div className={s.cardDescVeg}>
              Pickles · Sweets · Karam · Podulu<br />
              100% pure veg, no preservatives
            </div>
            <div className={s.btnVeg}>
              Step inside <ArrowRight size={16} />
            </div>
          </div>

          {/* Non-Veg */}
          <div className={s.cardNv} onClick={() => enter('nonveg')}>
            <div className={s.iconCircleNv}><Fish weight="fill" size={30} /></div>
            <div className={s.cardHead}>
              <span className={s.nvMark}><span className={s.nvDot} /></span>
              <span className={s.cardTitleNv}>Non-Veg Kitchen</span>
            </div>
            <div className={s.cardDescNv}>
              Chicken · Mutton · Seafood<br />
              By certified partner kitchens
            </div>
            <div className={s.btnNv}>
              Step inside <ArrowRight size={16} />
            </div>
          </div>

        </div>

        {/* Skip / auto countdown */}
        <div className={s.skip} onClick={skip}>
          Not sure? We'll open the Veg store for you in {secondsLeft}s — or skip now ›
        </div>

      </div>
    </div>
  )
}
