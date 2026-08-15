import type { ReactNode } from 'react'
import type { SketchType } from '../types'

const ink = '#1B2A3A'
const brass = '#A66B3E'
const sage = '#6B7A5E'
const bone = '#F5F1E6'
const gold = '#C99B6F'

type Props = {
  type: SketchType
  dark?: boolean
}

export function HouseSketch({ type, dark = false }: Props) {
  const stroke = dark ? bone : ink
  const accent = dark ? gold : brass
  const guide = dark ? bone : sage

  const sketches: Record<SketchType, ReactNode> = {
    gable: (
      <>
        <polygon points="60,150 60,90 150,40 240,90 240,150" fill="none" stroke={stroke} strokeWidth="1.5" />
        <line x1="55" y1="150" x2="245" y2="150" stroke={stroke} strokeWidth="1.5" />
        <rect x="85" y="105" width="26" height="26" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="130" y="105" width="26" height="26" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="185" y="112" width="30" height="38" fill="none" stroke={accent} strokeWidth="1.2" />
        <line x1="150" y1="40" x2="150" y2="150" stroke={guide} strokeWidth="0.6" strokeDasharray="3 3" />
      </>
    ),
    loft: (
      <>
        <rect x="65" y="70" width="170" height="80" fill="none" stroke={stroke} strokeWidth="1.5" />
        <line x1="55" y1="150" x2="245" y2="150" stroke={stroke} strokeWidth="1.5" />
        <rect x="85" y="95" width="24" height="55" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="130" y="95" width="24" height="24" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="170" y="95" width="24" height="24" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="200" y="95" width="24" height="24" fill="none" stroke={accent} strokeWidth="1.2" />
        <line x1="65" y1="70" x2="235" y2="70" stroke={guide} strokeWidth="0.6" strokeDasharray="3 3" />
      </>
    ),
    corner: (
      <>
        <polygon points="150,45 235,90 235,150 65,150 65,90" fill="none" stroke={stroke} strokeWidth="1.5" />
        <rect x="95" y="100" width="22" height="22" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="140" y="100" width="22" height="22" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="185" y="108" width="26" height="42" fill="none" stroke={accent} strokeWidth="1.2" />
        <line x1="65" y1="90" x2="150" y2="45" stroke={guide} strokeWidth="0.6" strokeDasharray="3 3" />
      </>
    ),
    bungalow: (
      <>
        <rect x="70" y="90" width="160" height="60" fill="none" stroke={stroke} strokeWidth="1.5" />
        <line x1="70" y1="90" x2="150" y2="55" stroke={stroke} strokeWidth="1.5" />
        <line x1="150" y1="55" x2="230" y2="90" stroke={stroke} strokeWidth="1.5" />
        <line x1="60" y1="150" x2="240" y2="150" stroke={stroke} strokeWidth="1.5" />
        <rect x="95" y="112" width="22" height="22" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="182" y="105" width="24" height="45" fill="none" stroke={accent} strokeWidth="1.2" />
      </>
    ),
    flat: (
      <>
        <rect x="80" y="60" width="140" height="90" fill="none" stroke={stroke} strokeWidth="1.5" />
        <line x1="70" y1="150" x2="230" y2="150" stroke={stroke} strokeWidth="1.5" />
        <rect x="95" y="75" width="20" height="20" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="140" y="75" width="20" height="20" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="185" y="75" width="20" height="20" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="95" y="112" width="20" height="20" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="140" y="112" width="20" height="38" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="185" y="112" width="20" height="20" fill="none" stroke={accent} strokeWidth="1.2" />
      </>
    ),
    riverside: (
      <>
        <polygon points="150,40 240,95 240,150 60,150 60,95" fill="none" stroke={stroke} strokeWidth="1.5" />
        <rect x="90" y="105" width="24" height="24" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="138" y="105" width="24" height="24" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="186" y="112" width="26" height="38" fill="none" stroke={accent} strokeWidth="1.2" />
        <line x1="150" y1="40" x2="150" y2="150" stroke={guide} strokeWidth="0.6" strokeDasharray="3 3" />
      </>
    ),
    georgian: (
      <>
        <rect x="67.5" y="67.5" width="165" height="112.5" fill="none" stroke={stroke} strokeWidth="1.4" />
        <line x1="67.5" y1="67.5" x2="150" y2="30" stroke={stroke} strokeWidth="1.4" />
        <line x1="150" y1="30" x2="232.5" y2="67.5" stroke={stroke} strokeWidth="1.4" />
        <line x1="52.5" y1="180" x2="247.5" y2="180" stroke={stroke} strokeWidth="1.4" />
        <rect x="90" y="86" width="22" height="22" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="127" y="86" width="22" height="22" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="172" y="86" width="22" height="22" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="135" y="127" width="27" height="52" fill="none" stroke={accent} strokeWidth="1.2" />
        <line x1="150" y1="30" x2="150" y2="67.5" stroke={stroke} strokeWidth="1" strokeDasharray="3 3" />
      </>
    ),
    townhouse: (
      <>
        <rect x="90" y="50" width="50" height="100" fill="none" stroke={stroke} strokeWidth="1.5" />
        <rect x="140" y="40" width="50" height="110" fill="none" stroke={stroke} strokeWidth="1.5" />
        <rect x="190" y="55" width="50" height="95" fill="none" stroke={stroke} strokeWidth="1.5" />
        <line x1="70" y1="150" x2="255" y2="150" stroke={stroke} strokeWidth="1.5" />
        <rect x="155" y="115" width="20" height="35" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="105" y="70" width="18" height="18" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="205" y="75" width="18" height="18" fill="none" stroke={accent} strokeWidth="1.2" />
      </>
    ),
    studio: (
      <>
        <rect x="95" y="80" width="110" height="70" fill="none" stroke={stroke} strokeWidth="1.5" />
        <line x1="80" y1="150" x2="220" y2="150" stroke={stroke} strokeWidth="1.5" />
        <rect x="115" y="100" width="22" height="22" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="160" y="108" width="22" height="42" fill="none" stroke={accent} strokeWidth="1.2" />
      </>
    ),
    family: (
      <>
        <polygon points="55,150 55,95 110,55 165,95 165,150" fill="none" stroke={stroke} strokeWidth="1.5" />
        <rect x="165" y="105" width="70" height="45" fill="none" stroke={stroke} strokeWidth="1.5" />
        <line x1="45" y1="150" x2="250" y2="150" stroke={stroke} strokeWidth="1.5" />
        <rect x="80" y="112" width="22" height="22" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="185" y="115" width="20" height="35" fill="none" stroke={accent} strokeWidth="1.2" />
      </>
    ),
    condo: (
      <>
        <rect x="90" y="40" width="120" height="110" fill="none" stroke={stroke} strokeWidth="1.5" />
        <line x1="75" y1="150" x2="225" y2="150" stroke={stroke} strokeWidth="1.5" />
        <rect x="108" y="55" width="18" height="18" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="141" y="55" width="18" height="18" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="174" y="55" width="18" height="18" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="108" y="85" width="18" height="18" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="141" y="85" width="18" height="18" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="174" y="85" width="18" height="18" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="135" y="118" width="22" height="32" fill="none" stroke={accent} strokeWidth="1.2" />
      </>
    ),
    cottage: (
      <>
        <polygon points="150,48 230,100 230,150 70,150 70,100" fill="none" stroke={stroke} strokeWidth="1.5" />
        <rect x="195" y="78" width="18" height="28" fill="none" stroke={stroke} strokeWidth="1.4" />
        <rect x="100" y="112" width="22" height="22" fill="none" stroke={accent} strokeWidth="1.2" />
        <rect x="145" y="118" width="24" height="32" fill="none" stroke={accent} strokeWidth="1.2" />
        <line x1="60" y1="150" x2="240" y2="150" stroke={stroke} strokeWidth="1.5" />
      </>
    ),
  }

  return (
    <svg viewBox="0 0 300 225" aria-hidden="true">
      {sketches[type]}
    </svg>
  )
}
