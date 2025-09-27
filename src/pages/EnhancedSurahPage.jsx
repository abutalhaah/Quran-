import { useEffect, useMemo, useRef, useState } from 'react'
import axios from 'axios'
import { Play, Pause, Volume2, VolumeX, SkipBack, SkipForward, Mic, Globe } from 'lucide-react'
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "../components/ui/select";
import { Switch } from "../components/ui/switch";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL
const API = `${BACKEND_URL}/api`

// Enhanced list of 20+ world-renowned reciters
const RECITERS = [
  { 
    key: 'alafasy', 
    name: 'Mishary Rashid Al-Afasy', 
    arabic: 'مشاري راشد العفاسي',
    country: 'Kuwait',
    style: 'Modern Melodic',
    img: 'https://artwork.qurancentral.com/mishary-rashid-alafasy.jpg' 
  },
  { 
    key: 'abdul_basit', 
    name: "Abdul Basit 'Abd us-Samad", 
    arabic: 'عبد الباسط عبد الصمد',
    country: 'Egypt',
    style: 'Murattal (Slow & Clear)',
    img: 'https://quranicaudio.com/images/2.jpg'
  },
  { 
    key: 'minshawi', 
    name: 'Muhammad Siddiq al-Minshawi', 
    arabic: 'محمد صديق المنشاوي',
    country: 'Egypt',
    style: 'Mujawwad (Melodic)',
    img: 'https://everyayah.com/data/status/128/minshawi.jpg'
  },
  { 
    key: 'hussary', 
    name: 'Mahmoud Khalil Al-Hussary', 
    arabic: 'محمود خليل الحصري',
    country: 'Egypt',
    style: 'Educational (Clear Tajweed)',
    img: 'https://quranicaudio.com/images/3.jpg'
  },
  { 
    key: 'sudais', 
    name: 'Abdul Rahman Al-Sudais', 
    arabic: 'عبد الرحمن السديس',
    country: 'Saudi Arabia',
    style: 'Haramain (Makkah Style)',
    img: 'https://quranicaudio.com/images/7.jpg'
  },
  { 
    key: 'shuraim', 
    name: 'Saud Al-Shuraim', 
    arabic: 'سعود الشريم',
    country: 'Saudi Arabia',
    style: 'Haramain (Makkah Style)',
    img: 'https://quranicaudio.com/images/4.jpg'
  },
  { 
    key: 'ghamdi', 
    name: 'Saad al-Ghamdi', 
    arabic: 'سعد الغامدي',
    country: 'Saudi Arabia',
    style: 'Emotional & Clear',
    img: 'https://quranicaudio.com/images/13.jpg'
  },
  { 
    key: 'muaiqly', 
    name: 'Maher Al-Muaiqly', 
    arabic: 'ماهر المعيقلي',
    country: 'Saudi Arabia',
    style: 'Haramain (Madinah Style)',
    img: 'https://quranicaudio.com/images/8.jpg'
  },
  { 
    key: 'dosari', 
    name: 'Yasser Al-Dosari', 
    arabic: 'ياسر الدوسري',
    country: 'Saudi Arabia',
    style: 'Emotional & Powerful',
    img: 'https://quranicaudio.com/images/9.jpg'
  },
  { 
    key: 'ajamy', 
    name: 'Ahmad Al-Ajmi', 
    arabic: 'أحمد العجمي',
    country: 'Saudi Arabia',
    style: 'Powerful & Clear',
    img: 'https://everyayah.com/data/status/128/ajamy.jpg'
  },
  { 
    key: 'hudhaify', 
    name: 'Ali Al-Hudhaify', 
    arabic: 'علي الحذيفي',
    country: 'Saudi Arabia',
    style: 'Haramain (Madinah Style)',
    img: 'https://quranicaudio.com/images/10.jpg'
  },
  { 
    key: 'shatri', 
    name: 'Abu Bakr Al-Shatri', 
    arabic: 'أبو بكر الشاطري',
    country: 'Saudi Arabia',
    style: 'Fast & Rhythmic',
    img: 'https://quranicaudio.com/images/11.jpg'
  },
  { 
    key: 'baleela', 
    name: 'Bandar Baleela', 
    arabic: 'بندر بليلة',
    country: 'Saudi Arabia',
    style: 'Young & Melodic',
    img: 'https://quranicaudio.com/images/14.jpg'
  },
  { 
    key: 'jabir', 
    name: 'Abdullah Ali Jabir', 
    arabic: 'عبد الله علي جابر',
    country: 'Saudi Arabia',
    style: 'Studio Quality',
    img: 'https://quranicaudio.com/images/15.jpg'
  },
  { 
    key: 'abbad', 
    name: 'Fares Abbad', 
    arabic: 'فارس عباد',
    country: 'Kuwait',
    style: 'Melodic & Emotional',
    img: 'https://quranicaudio.com/images/16.jpg'
  },
  { 
    key: 'basfar', 
    name: 'Abdullah Basfar', 
    arabic: 'عبد الله بصفر',
    country: 'Saudi Arabia',
    style: 'Clear & Precise',
    img: 'https://quranicaudio.com/images/17.jpg'
  },
  { 
    key: 'juhaynee', 
    name: 'Abdullaah 3awwaad al-Juhaynee', 
    arabic: 'عبد الله عواد الجهني',
    country: 'Saudi Arabia',
    style: 'Traditional',
    img: 'https://quranicaudio.com/images/18.jpg'
  },
  { 
    key: 'qahtani', 
    name: 'Khalid Al-Qahtani', 
    arabic: 'خالد القحطاني',
    country: 'Saudi Arabia',
    style: 'Emotional & Deep',
    img: 'https://quranicaudio.com/images/19.jpg'
  },
  { 
    key: 'akhdar', 
    name: 'Ibrahim Al-Akhdar', 
    arabic: 'إبراهيم الأخضر',
    country: 'Saudi Arabia',
    style: 'Smooth & Melodic',
    img: 'https://quranicaudio.com/images/20.jpg'
  },
  { 
    key: 'mustafa_ismail', 
    name: 'Mustafa Ismail', 
    arabic: 'مصطفى إسماعيل',
    country: 'Egypt',
    style: 'Classical Mujawwad',
    img: 'https://quranicaudio.com/images/21.jpg'
  }
]

function useApi() {
  const api = useMemo(() => axios.create({ baseURL: API }), [])
  return api
}

function useEnhancedAudio() {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [src, setSrc] = useState('')
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(1)
  const [isMuted, setIsMuted] = useState(false)
  const [speed, setSpeed] = useState(() => parseFloat(localStorage.getItem('quran.speed') || '1'))

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio()
      audioRef.current.preload = 'auto'
    }

    const audio = audioRef.current
    const handleLoadedMetadata = () => setDuration(audio.duration)
    const handleTimeUpdate = () => setCurrentTime(audio.currentTime)
    const handleEnded = () => setPlaying(false)

    audio.addEventListener('loadedmetadata', handleLoadedMetadata)
    audio.addEventListener('timeupdate', handleTimeUpdate)
    audio.addEventListener('ended', handleEnded)

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata)
      audio.removeEventListener('timeupdate', handleTimeUpdate)
      audio.removeEventListener('ended', handleEnded)
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = speed
      audioRef.current.volume = isMuted ? 0 : volume
    }
  }, [speed, volume, isMuted])

  const load = (url) => {
    if (!audioRef.current) audioRef.current = new Audio()
    if (src !== url) {
      setSrc(url)
      audioRef.current.src = url
      audioRef.current.playbackRate = speed
      audioRef.current.volume = isMuted ? 0 : volume
    }
  }

  const play = async () => {
    try {
      await audioRef.current.play()
      setPlaying(true)
    } catch (e) {
      console.error('Playback error:', e)
    }
  }

  const pause = () => {
    audioRef.current.pause()
    setPlaying(false)
  }

  const seek = (time) => {
    if (audioRef.current && duration > 0) {
      audioRef.current.currentTime = time
      setCurrentTime(time)
    }
  }

  const skipBackward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, currentTime - 10)
    }
  }

  const skipForward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.min(duration, currentTime + 10)
    }
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
  }

  return {
    audioRef,
    load,
    play,
    pause,
    seek,
    skipBackward,
    skipForward,
    toggleMute,
    playing,
    src,
    currentTime,
    duration,
    volume,
    setVolume,
    isMuted,
    speed,
    setSpeed
  }
}

export default function EnhancedSurahPage() {
  const api = useApi()
  const audio = useEnhancedAudio()
  const urlParams = new URLSearchParams(window.location.search)
  const number = window.location.pathname.split('/').pop()

  const [arabic, setArabic] = useState(null)
  const [english, setEnglish] = useState(null)
  const [loading, setLoading] = useState(true)
  const [currentAyah, setCurrentAyah] = useState(null)
  const [reciter, setReciter] = useState(() => {
    const saved = localStorage.getItem('quran.reciter');
    return saved ? JSON.parse(saved) : RECITERS[0];
  })
  const [bitrate, setBitrate] = useState(() => localStorage.getItem('quran.bitrate') || '128')

  useEffect(() => { localStorage.setItem('quran.reciter', JSON.stringify(reciter)) }, [reciter])
  useEffect(() => { localStorage.setItem('quran.bitrate', bitrate) }, [bitrate])
  useEffect(() => { localStorage.setItem('quran.speed', String(audio.speed)) }, [audio.speed])

  useEffect(() => {
    let mounted = true
    setLoading(true)
    ;(async () => {
      try {
        const [{ data: en }, { data: ar }] = await Promise.all([
          api.get(`/quran/surah/${number}?edition=en.asad`),
          api.get(`/quran/surah/${number}/arabic?edition=quran-uthmani`),
        ])
        if (!mounted) return
        setEnglish(en?.data)
        setArabic(ar?.data)
      } catch (e) { console.error(e) } finally { if (mounted) setLoading(false) }
    })()
    return () => { mounted = false }
  }, [api, number])

  const buildAudioUrl = async (ayahNumberGlobal, ayahInSurah) => {
    try {
      const { data } = await axios.post(`${API}/audio/resolve`, {
        reciter_key: reciter.key,
        bitrate,
        surah: Number(number),
        ayah_in_surah: ayahInSurah,
        global_ayah: ayahNumberGlobal,
      })
      return data?.url
    } catch { return null }
  }

  const onPlayAyah = async (ayah) => {
    const url = await buildAudioUrl(ayah.number, ayah.numberInSurah)
    if (url) {
      audio.load(url)
      audio.play()
      setCurrentAyah(ayah.numberInSurah)
    }
  }

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00'
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  const handleReciterChange = (key) => {
    const newReciter = RECITERS.find(r => r.key === key)
    if (newReciter) {
      setReciter(newReciter)
      setCurrentAyah(null)
    }
  }

  const handleSeek = (e) => {
    if (!audio.duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const percent = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    const newTime = percent * audio.duration
    audio.seek(newTime)
  }

  const progressPercentage = audio.duration > 0 ? (audio.currentTime / audio.duration) * 100 : 0

  if (loading || !english || !arabic) {
    return <div className="container n-card" style={{ padding: 18 }} data-testid="surah-skeleton">Loading...</div>
  }

  return (
    <div className="container" data-testid="surah-page">
      <div className="n-card" style={{ padding: 18 }}>
        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: 12 }}>
          <div>
            <div className="surah-title" data-testid="surah-name">{english.englishName} · {arabic.name}</div>
            <div className="subtitle" data-testid="surah-meta">{english.englishNameTranslation} · {english.revelationType} · {english.numberOfAyahs} ayat</div>
          </div>
          <a href="/app" className="n-btn" data-testid="back-to-list">Back</a>
        </div>

        {/* Enhanced Reciter Selection */}
        <div className="n-inset search" style={{ borderRadius: 18, marginBottom: 12, justifyContent:'space-between', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Mic size={16} style={{ color: '#059669' }} />
            <div className="subtitle">Reciter ({RECITERS.length} Available)</div>
          </div>
          
          <Select value={reciter.key} onValueChange={handleReciterChange}>
            <SelectTrigger className="n-inset" data-testid="reciter-select-enhanced" style={{ borderRadius: 12, minWidth: 280 }}>
              <SelectValue>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                  <span>{reciter.name}</span>
                  <span style={{ fontSize: '0.75rem', color: '#6b7280', display: 'flex', alignItems: 'center', gap: 4 }}>
                    <Globe size={10} />
                    {reciter.country} • {reciter.style}
                  </span>
                </div>
              </SelectValue>
            </SelectTrigger>
            <SelectContent className="n-card" style={{ maxHeight: '400px', overflowY: 'auto' }}>
              {RECITERS.map(r => (
                <SelectItem key={r.key} value={r.key} data-testid={`reciter-enhanced-${r.key}`}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <span style={{ fontWeight: '500' }}>{r.name}</span>
                      <span style={{ 
                        fontSize: '0.7rem', 
                        background: '#f3f4f6', 
                        padding: '2px 6px', 
                        borderRadius: '4px',
                        color: '#374151'
                      }}>
                        {r.country}
                      </span>
                    </div>
                    <div style={{ fontSize: '0.8rem', color: '#6b7280', fontFamily: 'Arial' }}>
                      {r.arabic}
                    </div>
                    <div style={{ fontSize: '0.75rem', color: '#059669' }}>
                      {r.style}
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <div className="subtitle">Bitrate</div>
          <Select value={bitrate} onValueChange={setBitrate}>
            <SelectTrigger className="n-inset" data-testid="bitrate-select" style={{ borderRadius: 12, minWidth: 90 }}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent className="n-card">
              <SelectItem value="64" data-testid="bitrate-64">64 kbps</SelectItem>
              <SelectItem value="128" data-testid="bitrate-128">128 kbps</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Enhanced Audio Controls */}
        {audio.src && (
          <div className="n-card" style={{ padding: 16, marginBottom: 16, background: 'linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%)', border: '1px solid #d1fae5' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ 
                  width: 32, 
                  height: 32, 
                  borderRadius: '50%', 
                  background: '#059669',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Mic size={16} color="white" />
                </div>
                <div>
                  <div style={{ fontWeight: '600', color: '#065f46' }}>{reciter.name}</div>
                  <div style={{ fontSize: '0.75rem', color: '#059669' }}>{reciter.arabic}</div>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div style={{ marginBottom: 12 }}>
              <div 
                className="n-inset" 
                style={{ 
                  height: 12, 
                  borderRadius: 8, 
                  position: 'relative', 
                  cursor: 'pointer',
                  background: '#f3f4f6'
                }}
                onClick={handleSeek}
              >
                <div style={{ 
                  position: 'absolute', 
                  left: 0, 
                  top: 0, 
                  bottom: 0, 
                  width: `${progressPercentage}%`, 
                  background: 'linear-gradient(90deg, #059669, #10b981)', 
                  borderRadius: 8,
                  transition: 'width 0.1s ease'
                }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, fontSize: '0.75rem', color: '#6b7280' }}>
                <span>{formatTime(audio.currentTime)}</span>
                <span>{formatTime(audio.duration)}</span>
              </div>
            </div>

            {/* Playback Controls */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, marginBottom: 12 }}>
              <button 
                className="n-btn icon-btn" 
                onClick={audio.skipBackward}
                style={{ background: '#f0fdf4', border: '1px solid #d1fae5' }}
              >
                <SkipBack size={16} />
              </button>

              <button 
                className="n-btn icon-btn" 
                onClick={audio.playing ? audio.pause : audio.play}
                style={{ 
                  background: '#059669', 
                  color: 'white',
                  width: 48,
                  height: 48,
                  borderRadius: '50%'
                }}
              >
                {audio.playing ? <Pause size={20} /> : <Play size={20} />}
              </button>

              <button 
                className="n-btn icon-btn" 
                onClick={audio.skipForward}
                style={{ background: '#f0fdf4', border: '1px solid #d1fae5' }}
              >
                <SkipForward size={16} />
              </button>
            </div>

            {/* Volume and Speed Controls */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button className="n-btn icon-btn" onClick={audio.toggleMute}>
                  {audio.isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
                </button>
                <input 
                  type="range" 
                  min="0" 
                  max="1" 
                  step="0.1" 
                  value={audio.isMuted ? 0 : audio.volume}
                  onChange={(e) => audio.setVolume(parseFloat(e.target.value))}
                  style={{ width: 80 }}
                />
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>Speed {audio.speed.toFixed(1)}x</span>
                <input 
                  type="range" 
                  min="0.5" 
                  max="2" 
                  step="0.1" 
                  value={audio.speed}
                  onChange={(e) => audio.setSpeed(parseFloat(e.target.value))}
                  style={{ width: 80 }}
                />
              </div>
            </div>

            {currentAyah && (
              <div style={{ 
                textAlign: 'center', 
                marginTop: 12, 
                padding: '8px 12px', 
                background: '#dcfce7', 
                borderRadius: 8,
                border: '1px solid #bbf7d0'
              }}>
                <span style={{ fontSize: '0.8rem', color: '#065f46', fontWeight: '500' }}>
                  🎵 Playing Ayah {currentAyah}
                </span>
              </div>
            )}
          </div>
        )}

        {/* Verses */}
        <div style={{ display:'grid', gap: 10 }}>
          {english.ayahs.map((enAyah, i) => {
            const arAyah = arabic.ayahs[i]
            const active = currentAyah === enAyah.numberInSurah
            return (
              <div 
                key={enAyah.number} 
                className={`n-inset ayah ${active ? 'ayah-active' : ''}`} 
                data-testid={`ayah-${enAyah.numberInSurah}`}
                style={active ? { 
                  background: 'linear-gradient(135deg, #f0fdf4 0%, #ecfdf5 100%)',
                  border: '2px solid #d1fae5',
                  transform: 'scale(1.02)',
                  transition: 'all 0.3s ease'
                } : {}}
              >
                <div className="row">
                  <div>
                    <div className="arabic" dir="rtl">{arAyah.text}</div>
                    <div style={{ height: 8 }} />
                    <div>{enAyah.text}</div>
                    <div className="subtitle">
                      Ayah {enAyah.numberInSurah}
                      {active && <span style={{ color: '#059669', marginLeft: 8 }}>🎵 Now Playing</span>}
                    </div>
                  </div>
                  <div>
                    <button 
                      className="n-btn icon-btn" 
                      data-testid={`ayah-play-${enAyah.numberInSurah}`} 
                      onClick={() => onPlayAyah(enAyah)} 
                      aria-label="Play ayah"
                      style={active ? { background: '#059669', color: 'white' } : {}}
                    >
                      <Play size={18} />
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
