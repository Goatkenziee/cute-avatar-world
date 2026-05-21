'use client'
import React, { useState } from 'react'
import AvatarSVG, { AvatarProps } from './AvatarSVG'

interface Player extends AvatarProps {
  id: string
  username: string
  x: number
  y: number
  direction: 'left' | 'right'
  isMoving: boolean
  emoji: string
}

interface Props { onLogin: (p: Player) => void }

const SKIN_TONES = ['#FDDBB4','#F0C27F','#D4956A','#A0522D','#5C3317']
const HAIR_COLORS = ['#2C1810','#8B4513','#DAA520','#DC143C','#FF69B4','#9400D3','#1C1C1C','#C0C0C0']
const OUTFIT_COLORS = ['#FF6B9D','#6BC5FF','#98FB98','#FFD700','#DA70D6','#FF7F50','#40E0D0','#9370DB']
const SHOE_COLORS = ['#FFFFFF','#000000','#8B4513','#FF69B4','#4169E1','#DC143C']
const PANTS_COLORS = ['#4169E1','#1C1C1C','#8B4513','#DC143C','#228B22','#808080']
const SHIRT_STYLES: AvatarProps['shirtStyle'][] = ['tshirt','hoodie','dress','jacket']
const ACCESSORIES: AvatarProps['accessory'][] = ['none','hat','bow','glasses','crown']
const EMOJIS = ['😊','🌟','🎮','🦋','🌈','🎵','🔥','💫','🍭','🐱']

export default function LoginScreen({ onLogin }: Props) {
  const [username, setUsername] = useState('')
  const [gender, setGender] = useState<'boy'|'girl'>('girl')
  const [skinTone, setSkinTone] = useState(SKIN_TONES[0])
  const [hairColor, setHairColor] = useState(HAIR_COLORS[0])
  const [outfitColor, setOutfitColor] = useState(OUTFIT_COLORS[0])
  const [shirtStyle, setShirtStyle] = useState<AvatarProps['shirtStyle']>('tshirt')
  const [pantsColor, setPantsColor] = useState(PANTS_COLORS[0])
  const [accessory, setAccessory] = useState<AvatarProps['accessory']>('none')
  const [shoeColor, setShoeColor] = useState(SHOE_COLORS[0])
  const [emoji, setEmoji] = useState(EMOJIS[0])
  const [error, setError] = useState('')

  const handleSubmit = () => {
    if (!username.trim() || username.length < 2) { setError('Username must be at least 2 characters!'); return }
    if (username.length > 16) { setError('Username max 16 characters!'); return }
    const player: Player = {
      id: Math.random().toString(36).slice(2),
      username: username.trim(),
      gender, skinTone, hairColor, outfitColor, shirtStyle,
      pantsColor, accessory, shoeColor, emoji,
      x: 800, y: 500, direction: 'right', isMoving: false, scale: 1
    }
    onLogin(player)
  }

  const avatarProps: AvatarProps = { gender, skinTone, hairColor, outfitColor, shirtStyle, pantsColor, accessory, shoeColor, scale: 3 }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ background: 'white', borderRadius: '24px', padding: '32px', maxWidth: '480px', width: '100%', boxShadow: '0 20px 60px rgba(0,0,0,0.3)' }}>
        <h1 style={{ textAlign: 'center', fontSize: '28px', fontWeight: 800, color: '#5B21B6', marginBottom: '4px' }}>🌟 Cute Avatar World</h1>
        <p style={{ textAlign: 'center', color: '#888', marginBottom: '24px', fontSize: '14px' }}>Create your character and enter the world!</p>

        {/* Avatar preview */}
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '24px' }}>
          <div style={{ background: 'linear-gradient(135deg, #f3e8ff, #dbeafe)', borderRadius: '50%', width: '120px', height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 20px rgba(139,92,246,0.3)' }}>
            <AvatarSVG {...avatarProps} />
          </div>
        </div>

        {/* Gender */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontWeight: 700, color: '#374151', fontSize: '13px', display: 'block', marginBottom: '6px' }}>GENDER</label>
          <div style={{ display: 'flex', gap: '10px' }}>
            {(['girl','boy'] as const).map(g => (
              <button key={g} onClick={() => setGender(g)}
                style={{ flex: 1, padding: '10px', borderRadius: '12px', border: '2px solid', borderColor: gender === g ? '#8B5CF6' : '#E5E7EB', background: gender === g ? '#EDE9FE' : 'white', fontWeight: 700, cursor: 'pointer', fontSize: '15px' }}>
                {g === 'girl' ? '👧 Girl' : '👦 Boy'}
              </button>
            ))}
          </div>
        </div>

        {/* Username */}
        <div style={{ marginBottom: '16px' }}>
          <label style={{ fontWeight: 700, color: '#374151', fontSize: '13px', display: 'block', marginBottom: '6px' }}>USERNAME</label>
          <input value={username} onChange={e => { setUsername(e.target.value); setError('') }}
            placeholder="Enter your username..." maxLength={16}
            style={{ width: '100%', padding: '10px 14px', borderRadius: '12px', border: '2px solid #E5E7EB', fontSize: '16px', outline: 'none' }}
            onKeyDown={e => e.key === 'Enter' && handleSubmit()} />
          {error && <p style={{ color: '#EF4444', fontSize: '12px', marginTop: '4px' }}>{error}</p>}
        </div>

        {/* Skin tone */}
        <div style={{ marginBottom: '14px' }}>
          <label style={{ fontWeight: 700, color: '#374151', fontSize: '13px', display: 'block', marginBottom: '6px' }}>SKIN TONE</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            {SKIN_TONES.map(s => (
              <button key={s} onClick={() => setSkinTone(s)}
                style={{ width: '32px', height: '32px', borderRadius: '50%', background: s, border: skinTone === s ? '3px solid #8B5CF6' : '3px solid transparent', cursor: 'pointer' }} />
            ))}
          </div>
        </div>

        {/* Hair color */}
        <div style={{ marginBottom: '14px' }}>
          <label style={{ fontWeight: 700, color: '#374151', fontSize: '13px', display: 'block', marginBottom: '6px' }}>HAIR COLOR</label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {HAIR_COLORS.map(h => (
              <button key={h} onClick={() => setHairColor(h)}
                style={{ width: '32px', height: '32px', borderRadius: '50%', background: h, border: hairColor === h ? '3px solid #8B5CF6' : '3px solid transparent', cursor: 'pointer' }} />
            ))}
          </div>
        </div>

        {/* Outfit */}
        <div style={{ marginBottom: '14px' }}>
          <label style={{ fontWeight: 700, color: '#374151', fontSize: '13px', display: 'block', marginBottom: '6px' }}>OUTFIT COLOR</label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {OUTFIT_COLORS.map(o => (
              <button key={o} onClick={() => setOutfitColor(o)}
                style={{ width: '32px', height: '32px', borderRadius: '50%', background: o, border: outfitColor === o ? '3px solid #8B5CF6' : '3px solid transparent', cursor: 'pointer' }} />
            ))}
          </div>
        </div>

        {/* Shirt style */}
        <div style={{ marginBottom: '14px' }}>
          <label style={{ fontWeight: 700, color: '#374151', fontSize: '13px', display: 'block', marginBottom: '6px' }}>SHIRT STYLE</label>
          <div style={{ display: 'flex', gap: '8px' }}>
            {SHIRT_STYLES.map(s => (
              <button key={s} onClick={() => setShirtStyle(s)}
                style={{ flex: 1, padding: '6px', borderRadius: '8px', border: '2px solid', borderColor: shirtStyle === s ? '#8B5CF6' : '#E5E7EB', background: shirtStyle === s ? '#EDE9FE' : 'white', fontSize: '11px', fontWeight: 600, cursor: 'pointer', textTransform: 'capitalize' }}>
                {s}
              </button>
            ))}
          </div>
        </div>

        {/* Accessory */}
        <div style={{ marginBottom: '14px' }}>
          <label style={{ fontWeight: 700, color: '#374151', fontSize: '13px', display: 'block', marginBottom: '6px' }}>ACCESSORY</label>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            {ACCESSORIES.map(a => (
              <button key={a} onClick={() => setAccessory(a)}
                style={{ padding: '5px 10px', borderRadius: '20px', border: '2px solid', borderColor: accessory === a ? '#8B5CF6' : '#E5E7EB', background: accessory === a ? '#EDE9FE' : 'white', fontSize: '12px', fontWeight: 600, cursor: 'pointer', textTransform: 'capitalize' }}>
                {a === 'none' ? 'None' : a === 'hat' ? '🎩' : a === 'bow' ? '🎀' : a === 'glasses' ? '👓' : '👑'}
              </button>
            ))}
          </div>
        </div>

        {/* Emoji */}
        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontWeight: 700, color: '#374151', fontSize: '13px', display: 'block', marginBottom: '6px' }}>VIBE EMOJI</label>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {EMOJIS.map(e => (
              <button key={e} onClick={() => setEmoji(e)}
                style={{ width: '36px', height: '36px', borderRadius: '10px', border: '2px solid', borderColor: emoji === e ? '#8B5CF6' : '#E5E7EB', background: emoji === e ? '#EDE9FE' : 'white', fontSize: '18px', cursor: 'pointer' }}>
                {e}
              </button>
            ))}
          </div>
        </div>

        <button onClick={handleSubmit}
          style={{ width: '100%', padding: '14px', borderRadius: '14px', background: 'linear-gradient(135deg, #667eea, #764ba2)', color: 'white', fontWeight: 800, fontSize: '18px', border: 'none', cursor: 'pointer', boxShadow: '0 4px 15px rgba(118,75,162,0.4)' }}>
          🚀 Enter the World!
        </button>
      </div>
    </div>
  )
}
