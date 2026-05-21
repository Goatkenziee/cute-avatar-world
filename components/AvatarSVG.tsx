import React from 'react'

export interface AvatarProps {
  gender: 'boy' | 'girl'
  skinTone: string
  hairColor: string
  outfitColor: string
  shirtStyle: 'tshirt' | 'hoodie' | 'dress' | 'jacket'
  pantsColor: string
  accessory: 'none' | 'hat' | 'bow' | 'glasses' | 'crown'
  shoeColor: string
  scale?: number
  eyeColor?: string
  hairStyle?: 'short' | 'long' | 'curly' | 'ponytail' | 'bun'
  blushColor?: string
}

export default function AvatarSVG({
  gender, skinTone, hairColor, outfitColor, shirtStyle, pantsColor,
  accessory, shoeColor, scale = 1,
  eyeColor = '#4A3728',
  hairStyle = gender === 'girl' ? 'long' : 'short',
  blushColor = '#FFB3C1',
}: AvatarProps) {
  const w = 60 * scale
  const h = 90 * scale
  const s = scale

  const hairFront = () => {
    if (hairStyle === 'short' || gender === 'boy') {
      return <ellipse cx={30*s} cy={20*s} rx={14*s} ry={8*s} fill={hairColor} />
    }
    if (hairStyle === 'long') {
      return <>
        <ellipse cx={30*s} cy={20*s} rx={14*s} ry={8*s} fill={hairColor} />
        <rect x={16*s} y={24*s} width={5*s} height={22*s} rx={3*s} fill={hairColor} />
        <rect x={39*s} y={24*s} width={5*s} height={22*s} rx={3*s} fill={hairColor} />
      </>
    }
    if (hairStyle === 'curly') {
      return <>
        <ellipse cx={30*s} cy={18*s} rx={15*s} ry={10*s} fill={hairColor} />
        <circle cx={16*s} cy={24*s} r={5*s} fill={hairColor} />
        <circle cx={44*s} cy={24*s} r={5*s} fill={hairColor} />
      </>
    }
    if (hairStyle === 'ponytail') {
      return <>
        <ellipse cx={30*s} cy={20*s} rx={14*s} ry={8*s} fill={hairColor} />
        <ellipse cx={44*s} cy={26*s} rx={5*s} ry={9*s} fill={hairColor} />
      </>
    }
    if (hairStyle === 'bun') {
      return <>
        <ellipse cx={30*s} cy={22*s} rx={14*s} ry={8*s} fill={hairColor} />
        <circle cx={30*s} cy={12*s} r={7*s} fill={hairColor} />
      </>
    }
    return <ellipse cx={30*s} cy={20*s} rx={14*s} ry={8*s} fill={hairColor} />
  }

  const shirt = () => {
    if (shirtStyle === 'dress') {
      return <path d={`M${18*s},${55*s} L${14*s},${80*s} L${46*s},${80*s} L${42*s},${55*s} Z`} fill={outfitColor} />
    }
    if (shirtStyle === 'hoodie') {
      return <>
        <rect x={16*s} y={55*s} width={28*s} height={22*s} rx={4*s} fill={outfitColor} />
        <circle cx={30*s} cy={57*s} r={3*s} fill={outfitColor} stroke="#fff" strokeWidth={1*s} />
      </>
    }
    if (shirtStyle === 'jacket') {
      return <>
        <rect x={16*s} y={55*s} width={28*s} height={22*s} rx={3*s} fill={outfitColor} />
        <rect x={28*s} y={55*s} width={4*s} height={22*s} fill="rgba(0,0,0,0.15)" />
        <rect x={18*s} y={57*s} width={8*s} height={4*s} rx={2*s} fill="rgba(255,255,255,0.4)" />
      </>
    }
    // tshirt default
    return <rect x={16*s} y={55*s} width={28*s} height={20*s} rx={3*s} fill={outfitColor} />
  }

  const pants = () => {
    if (shirtStyle === 'dress') return null
    return <>
      <rect x={18*s} y={74*s} width={11*s} height={12*s} rx={3*s} fill={pantsColor} />
      <rect x={31*s} y={74*s} width={11*s} height={12*s} rx={3*s} fill={pantsColor} />
    </>
  }

  const shoes = () => (
    <>
      <ellipse cx={23*s} cy={86*s} rx={6*s} ry={3*s} fill={shoeColor} />
      <ellipse cx={37*s} cy={86*s} rx={6*s} ry={3*s} fill={shoeColor} />
    </>
  )

  const acc = () => {
    if (accessory === 'hat') return <rect x={18*s} y={12*s} width={24*s} height={8*s} rx={3*s} fill="#222" />
    if (accessory === 'bow') return <g>
      <ellipse cx={22*s} cy={14*s} rx={5*s} ry={3*s} fill="#FF69B4" />
      <ellipse cx={38*s} cy={14*s} rx={5*s} ry={3*s} fill="#FF69B4" />
      <circle cx={30*s} cy={14*s} r={2*s} fill="#FF1493" />
    </g>
    if (accessory === 'glasses') return <g>
      <circle cx={24*s} cy={30*s} r={4*s} fill="none" stroke="#333" strokeWidth={1.5*s} />
      <circle cx={36*s} cy={30*s} r={4*s} fill="none" stroke="#333" strokeWidth={1.5*s} />
      <line x1={28*s} y1={30*s} x2={32*s} y2={30*s} stroke="#333" strokeWidth={1.5*s} />
    </g>
    if (accessory === 'crown') return <g>
      <polygon points={`${20*s},${15*s} ${24*s},${8*s} ${30*s},${13*s} ${36*s},${8*s} ${40*s},${15*s}`} fill="#FFD700" stroke="#FFA500" strokeWidth={s} />
    </g>
    return null
  }

  return (
    <svg width={w} height={h} viewBox={`0 0 ${60*s} ${90*s}`}>
      {/* Shadow */}
      <ellipse cx={30*s} cy={87*s} rx={14*s} ry={3*s} fill="rgba(0,0,0,0.1)" />
      
      {/* Hair back */}
      {(hairStyle === 'long' || hairStyle === 'ponytail') && gender === 'girl' && (
        <ellipse cx={30*s} cy={30*s} rx={15*s} ry={18*s} fill={hairColor} opacity={0.7} />
      )}

      {/* Body */}
      <rect x={20*s} y={52*s} width={20*s} height={10*s} rx={2*s} fill={skinTone} />

      {/* Shirt/Dress */}
      {shirt()}

      {/* Pants */}
      {pants()}

      {/* Shoes */}
      {shoes()}

      {/* Arms */}
      <rect x={10*s} y={55*s} width={7*s} height={16*s} rx={3*s} fill={outfitColor} />
      <rect x={43*s} y={55*s} width={7*s} height={16*s} rx={3*s} fill={outfitColor} />
      {/* Hands */}
      <circle cx={13*s} cy={72*s} r={3*s} fill={skinTone} />
      <circle cx={47*s} cy={72*s} r={3*s} fill={skinTone} />

      {/* Head */}
      <ellipse cx={30*s} cy={30*s} rx={14*s} ry={15*s} fill={skinTone} />

      {/* Hair front */}
      {hairFront()}

      {/* Eyes */}
      <ellipse cx={24*s} cy={29*s} rx={3.5*s} ry={4*s} fill="white" />
      <ellipse cx={36*s} cy={29*s} rx={3.5*s} ry={4*s} fill="white" />
      <circle cx={24.5*s} cy={30*s} r={2.2*s} fill={eyeColor} />
      <circle cx={36.5*s} cy={30*s} r={2.2*s} fill={eyeColor} />
      <circle cx={25*s} cy={29*s} r={0.8*s} fill="white" />
      <circle cx={37*s} cy={29*s} r={0.8*s} fill="white" />
      {/* Eyelashes for girl */}
      {gender === 'girl' && <>
        <line x1={21*s} y1={25.5*s} x2={22*s} y2={24*s} stroke={hairColor} strokeWidth={s} />
        <line x1={24*s} y1={25*s} x2={24*s} y2={23.5*s} stroke={hairColor} strokeWidth={s} />
        <line x1={27*s} y1={25.5*s} x2={28*s} y2={24*s} stroke={hairColor} strokeWidth={s} />
        <line x1={33*s} y1={25.5*s} x2={34*s} y2={24*s} stroke={hairColor} strokeWidth={s} />
        <line x1={36*s} y1={25*s} x2={36*s} y2={23.5*s} stroke={hairColor} strokeWidth={s} />
        <line x1={39*s} y1={25.5*s} x2={40*s} y2={24*s} stroke={hairColor} strokeWidth={s} />
      </>}

      {/* Blush */}
      <ellipse cx={19*s} cy={34*s} rx={4*s} ry={2.5*s} fill={blushColor} opacity={0.5} />
      <ellipse cx={41*s} cy={34*s} rx={4*s} ry={2.5*s} fill={blushColor} opacity={0.5} />

      {/* Nose */}
      <ellipse cx={30*s} cy={34*s} rx={1.5*s} ry={1*s} fill="rgba(0,0,0,0.1)" />

      {/* Smile */}
      <path d={`M${26*s},${38*s} Q${30*s},${42*s} ${34*s},${38*s}`} fill="none" stroke="rgba(0,0,0,0.4)" strokeWidth={1.5*s} strokeLinecap="round" />

      {/* Accessory */}
      {acc()}

      {/* Neck */}
      <rect x={27*s} y={44*s} width={6*s} height={9*s} rx={2*s} fill={skinTone} />
    </svg>
  )
}
