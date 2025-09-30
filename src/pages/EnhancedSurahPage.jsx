import { useEffect, useMemo, useRef, useState } from 'react'
import axios from 'axios'
import { Play, Pause, Volume2, VolumeX, SkipBack, SkipForward, Mic, Globe, ArrowDown, Repeat } from 'lucide-react'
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
    key: 'shuraym', 
    name: 'Saud Al-Shuraim', 
    arabic: 'سعود الشريم',
    country: 'Saudi Arabia',
    style: 'Haramain (Makkah Style)',
    img: 'https://quranicaudio.com/images/8.jpg'
  },
  { 
    key: 'muaiqly', 
    name: 'Maher Al-Muaiqly', 
    arabic: 'ماهر المعيقلي',
    country: 'Saudi Arabia',
    style: 'Haramain (Madinah Style)',
    img: 'https://quranicaudio.com/images/9.jpg'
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
    key: 'ghamdi', 
    name: 'Saad al-Ghamdi', 
    arabic: 'سعد الغامدي',
    country: 'Saudi Arabia',
    style: 'Emotional & Clear',
    img: 'https://quranicaudio.com/images/11.jpg'
  },
  { 
    key: 'dosari', 
    name: 'Yasser Al-Dosari', 
    arabic: 'ياسر الدوسري',
    country: 'Saudi Arabia',
    style: 'Emotional & Powerful',
    img: 'https://quranicaudio.com/images/12.jpg'
  },
  { 
    key: 'ajmi', 
    name: 'Ahmad Al-Ajmi', 
    arabic: 'أحمد العجمي',
    country: 'Saudi Arabia',
    style: 'Powerful & Clear',
    img: 'https://quranicaudio.com/images/13.jpg'
  },
  { 
    key: 'shatri', 
    name: 'Abu Bakr Al-Shatri', 
    arabic: 'أبو بكر الشاطري',
    country: 'Saudi Arabia',
    style: 'Fast & Rhythmic',
    img: 'https://quranicaudio.com/images/14.jpg'
  },
  { 
    key: 'baleela', 
    name: 'Bandar Baleela', 
    arabic: 'بندر بليلة',
    country: 'Saudi Arabia',
    style: 'Rising Star',
    img: 'https://quranicaudio.com/images/15.jpg'
  },
  { 
    key: 'jabir', 
    name: 'Abdullah Ali Jabir', 
    arabic: 'عبد الله علي جابر',
    country: 'Saudi Arabia',
    style: 'Melodic & Clear',
    img: 'https://quranicaudio.com/images/16.jpg'
  },
  { 
    key: 'abbad', 
    name: 'Fares Abbad', 
    arabic: 'فارس عباد',
    country: 'Kuwait',
    style: 'Modern & Emotional',
    img: 'https://quranicaudio.com/images/17.jpg'
  },
  { 
    key: 'basfar', 
    name: 'Abdullah Basfar', 
    arabic: 'عبد الله بصفر',
    country: 'Saudi Arabia',
    style: 'Traditional & Clear',
    img: 'https://quranicaudio.com/images/18.jpg'
  },
  { 
    key: 'juhaynee', 
    name: 'Abdullaah 3awwaad al-Juhaynee', 
    arabic: 'عبد الله عواد الجهني',
    country: 'Saudi Arabia',
    style: 'Traditional',
    img: 'https://quranicaudio.com/images/19.jpg'
  },
  { 
    key: 'qahtani', 
    name: 'Khalid Al-Qahtani', 
    arabic: 'خالد القحطاني',
    country: 'Saudi Arabia',
    style: 'Emotional',
    img: 'https://quranicaudio.com/images/20.jpg'
  },
  { 
    key: 'akhdar', 
    name: 'Ibrahim Al-Akhdar', 
    arabic: 'إبراهيم الأخضر',
    country: 'Saudi Arabia',
    style: 'Traditional',
    img: 'https://quranicaudio.com/images/21.jpg'
  },
  { 
    key: 'mustafa_ismail', 
    name: 'Mustafa Ismail', 
    arabic: 'مصطفى إسماعيل',
    country: 'Egypt',
    style: 'Legendary Mujawwad',
    img: 'https://quranicaudio.com/images/22.jpg'
  }
]

// Al-Fatiha verses with Arabic text and English translation
const AL_FATIHA_VERSES = [
  {
    id: 1,
    arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
    transliteration: "Bismillahi'r-rahmani'r-raheem",
    translation: "In the name of Allah, the Entirely Merciful, the Especially Merciful."
  },
  {
    id: 2,
    arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
    transliteration: "Alhamdu lillahi rabbi'l-'alameen",
    translation: "All praise is due to Allah, Lord of the worlds."
  },
  {
    id: 3,
    arabic: "الرَّحْمَٰنِ الرَّحِيمِ",
    transliteration: "Ar-rahmani'r-raheem",
    translation: "The Entirely Merciful, the Especially Merciful,"
  },
  {
    id: 4,
    arabic: "مَالِكِ يَوْمِ الدِّينِ",
    transliteration: "Maliki yawmi'd-deen",
    translation: "Sovereign of the Day of Recompense."
  },
  {
    id: 5,
    arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
    transliteration: "Iyyaka na'budu wa iyyaka nasta'een",
    translation: "It is You we worship and You we ask for help."
  },
  {
    id: 6,
    arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
    transliteration: "Ihdina's-sirata'l-mustaqeem",
    translation: "Guide us to the straight path -"
  },
  {
    id: 7,
    arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
    transliteration: "Sirata'lladhina an'amta 'alayhim ghayri'l-maghdubi 'alayhim wa la'd-dalleen",
    translation: "The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray."
  }
]

export default function EnhancedSurahPage() {
  // Audio and playback state
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentVerse, setCurrentVerse] = useState(null)
  const [selectedReciter, setSelectedReciter] = useState('alafasy')
  const [volume, setVolume] = useState(0.8)
  const [isMuted, setIsMuted] = useState(false)
  const [playbackSpeed, setPlaybackSpeed] = useState(1.0)
  const [bitrate, setBitrate] = useState('128')
  const [progress, setProgress] = useState(0)
  const [duration, setDuration] = useState(0)
  
  // New features state
  const [autoScroll, setAutoScroll] = useState(true)
  const [continuousPlay, setContinuousPlay] = useState(true)
  
  // Refs
  const audioRef = useRef(null)
  const verseRefs = useRef({})

  // Get current reciter info
  const currentReciter = useMemo(() => 
    RECITERS.find(r => r.key === selectedReciter) || RECITERS[0], 
    [selectedReciter]
  )

  // Audio URL generation
  const getAudioUrl = (verseNumber) => {
    const baseUrls = {
      'alafasy': 'https://everyayah.com/data/Alafasy_128_kbps',
      'abdul_basit': 'https://everyayah.com/data/Abdul_Basit_Murattal_128_kbps',
      'minshawi': 'https://everyayah.com/data/Minshawi_Murattal_128_kbps',
      'hussary': 'https://everyayah.com/data/Husary_128_kbps',
      'sudais': 'https://everyayah.com/data/Abdul_Rahman_Al-Sudais_128_kbps',
      'shuraym': 'https://everyayah.com/data/Saud_Al-Shuraym_128_kbps',
      'muaiqly': 'https://everyayah.com/data/Maher_AlMuaiqly_128_kbps',
      'hudhaify': 'https://everyayah.com/data/Hudhaify_128_kbps',
      'ghamdi': 'https://everyayah.com/data/Ghamadi_40_kbps',
      'dosari': 'https://everyayah.com/data/Yasser_Ad-Dussary_128_kbps',
      'ajmi': 'https://everyayah.com/data/Ahmad_ibn_Ali_al-Ajamy_128_kbps',
      'shatri': 'https://everyayah.com/data/Abu_Bakr_Ash-Shaatree_128_kbps'
    }
    
    const baseUrl = baseUrls[selectedReciter] || baseUrls['alafasy']
    const paddedVerse = String(verseNumber).padStart(3, '0')
    return `${baseUrl}/001${paddedVerse}.mp3`
  }

  // Auto-scroll functionality
  const scrollToVerse = (verseId) => {
    if (!autoScroll) return
    
    const verseElement = verseRefs.current[verseId]
    if (verseElement) {
      verseElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'nearest'
      })
    }
  }

  // Play specific verse
  const playVerse = async (verseNumber) => {
    try {
      if (audioRef.current) {
        audioRef.current.pause()
      }

      const audioUrl = getAudioUrl(verseNumber)
      audioRef.current = new Audio(audioUrl)
      audioRef.current.volume = isMuted ? 0 : volume
      audioRef.current.playbackRate = playbackSpeed

      // Set up event listeners
      audioRef.current.addEventListener('loadedmetadata', () => {
        setDuration(audioRef.current.duration)
      })

      audioRef.current.addEventListener('timeupdate', () => {
        if (audioRef.current) {
          setProgress(audioRef.current.currentTime)
        }
      })

      audioRef.current.addEventListener('ended', () => {
        setIsPlaying(false)
        setCurrentVerse(null)
        setProgress(0)
        
        // Continuous play functionality
        if (continuousPlay && verseNumber < AL_FATIHA_VERSES.length) {
          setTimeout(() => {
            playVerse(verseNumber + 1)
          }, 500) // Small delay between verses
        }
      })

      audioRef.current.addEventListener('error', (e) => {
        console.error('Audio error:', e)
        setIsPlaying(false)
        setCurrentVerse(null)
      })

      await audioRef.current.play()
      setIsPlaying(true)
      setCurrentVerse(verseNumber)
      
      // Auto-scroll to current verse
      scrollToVerse(verseNumber)

    } catch (error) {
      console.error('Error playing verse:', error)
      setIsPlaying(false)
      setCurrentVerse(null)
    }
  }

  // Toggle play/pause
  const togglePlayPause = () => {
    if (!audioRef.current) {
      if (currentVerse) {
        playVerse(currentVerse)
      } else {
        playVerse(1) // Start from first verse
      }
      return
    }

    if (isPlaying) {
      audioRef.current.pause()
      setIsPlaying(false)
    } else {
      audioRef.current.play()
      setIsPlaying(true)
    }
  }

  // Skip functions
  const skipBackward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.max(0, audioRef.current.currentTime - 10)
    }
  }

  const skipForward = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = Math.min(duration, audioRef.current.currentTime + 10)
    }
  }

  // Volume control
  const handleVolumeChange = (newVolume) => {
    setVolume(newVolume)
    if (audioRef.current && !isMuted) {
      audioRef.current.volume = newVolume
    }
  }

  const toggleMute = () => {
    setIsMuted(!isMuted)
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? volume : 0
    }
  }

  // Speed control
  const handleSpeedChange = (newSpeed) => {
    setPlaybackSpeed(newSpeed)
    if (audioRef.current) {
      audioRef.current.playbackRate = newSpeed
    }
  }

  // Progress bar click
  const handleProgressClick = (e) => {
    if (!audioRef.current || !duration) return
    
    const rect = e.currentTarget.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const newTime = (clickX / rect.width) * duration
    
    audioRef.current.currentTime = newTime
    setProgress(newTime)
  }

  // Format time
  const formatTime = (time) => {
    if (!time || isNaN(time)) return '0:00'
    const minutes = Math.floor(time / 60)
    const seconds = Math.floor(time % 60)
    return `${minutes}:${seconds.toString().padStart(2, '0')}`
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
    }
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <div className="bg-white/80 backdrop-blur-sm border-b border-emerald-100 sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-emerald-800">سورة الفاتحة</h1>
              <p className="text-emerald-600">Al-Fatiha (The Opening)</p>
            </div>
            <div className="text-right">
              <p className="text-sm text-emerald-600">Meccan • 7 verses</p>
              <p className="text-xs text-emerald-500">The Opening Chapter</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Reciter Selection */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg border border-emerald-100">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center shadow-lg">
              <Mic className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-emerald-800 mb-1">
                {currentReciter.name}
              </h3>
              <p className="text-emerald-600 text-sm mb-1" dir="rtl">
                {currentReciter.arabic}
              </p>
              <div className="flex items-center gap-4 text-xs text-emerald-500">
                <span className="flex items-center gap-1">
                  <Globe className="w-3 h-3" />
                  {currentReciter.country}
                </span>
                <span>{currentReciter.style}</span>
              </div>
            </div>
          </div>

          <Select value={selectedReciter} onValueChange={setSelectedReciter}>
            <SelectTrigger className="w-full bg-emerald-50 border-emerald-200">
              <SelectValue placeholder="Choose a reciter" />
            </SelectTrigger>
            <SelectContent className="max-h-60">
              {RECITERS.map((reciter) => (
                <SelectItem key={reciter.key} value={reciter.key}>
                  <div className="flex items-center gap-3">
                    <div>
                      <div className="font-medium">{reciter.name}</div>
                      <div className="text-xs text-gray-500 flex items-center gap-2">
                        <span>{reciter.country}</span>
                        <span>•</span>
                        <span>{reciter.style}</span>
                      </div>
                    </div>
                  </div>
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Enhanced Audio Controls */}
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 mb-8 shadow-lg border border-emerald-100">
          {/* Progress Bar */}
          <div className="mb-6">
            <div 
              className="w-full h-2 bg-emerald-100 rounded-full cursor-pointer overflow-hidden"
              onClick={handleProgressClick}
            >
              <div 
                className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 transition-all duration-300"
                style={{ width: `${duration ? (progress / duration) * 100 : 0}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-emerald-600 mt-1">
              <span>{formatTime(progress)}</span>
              <span>{formatTime(duration)}</span>
            </div>
          </div>

          {/* Main Controls */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <button
              onClick={skipBackward}
              className="p-3 rounded-full bg-emerald-100 hover:bg-emerald-200 text-emerald-700 transition-colors"
            >
              <SkipBack className="w-5 h-5" />
            </button>

            <button
              onClick={togglePlayPause}
              className="p-4 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white shadow-lg transition-all transform hover:scale-105"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
            </button>

            <button
              onClick={skipForward}
              className="p-3 rounded-full bg-emerald-100 hover:bg-emerald-200 text-emerald-700 transition-colors"
            >
              <SkipForward className="w-5 h-5" />
            </button>
          </div>

          {/* Advanced Controls */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Volume Control */}
            <div className="flex items-center gap-2">
              <button onClick={toggleMute} className="text-emerald-600">
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="flex-1 h-2 bg-emerald-100 rounded-lg appearance-none cursor-pointer"
              />
            </div>

            {/* Speed Control */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-emerald-600 whitespace-nowrap">Speed:</span>
              <Select value={playbackSpeed.toString()} onValueChange={(value) => handleSpeedChange(parseFloat(value))}>
                <SelectTrigger className="h-8 text-xs bg-emerald-50 border-emerald-200">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="0.5">0.5x</SelectItem>
                  <SelectItem value="0.75">0.75x</SelectItem>
                  <SelectItem value="1">1x</SelectItem>
                  <SelectItem value="1.25">1.25x</SelectItem>
                  <SelectItem value="1.5">1.5x</SelectItem>
                  <SelectItem value="2">2x</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Auto-scroll Toggle */}
            <div className="flex items-center gap-2">
              <ArrowDown className="w-4 h-4 text-emerald-600" />
              <span className="text-xs text-emerald-600">Auto-scroll:</span>
              <Switch
                checked={autoScroll}
                onCheckedChange={setAutoScroll}
                data-testid="auto-scroll-toggle"
                className="data-[state=checked]:bg-emerald-500"
              />
            </div>

            {/* Continuous Play Toggle */}
            <div className="flex items-center gap-2">
              <Repeat className="w-4 h-4 text-emerald-600" />
              <span className="text-xs text-emerald-600">Continuous:</span>
              <Switch
                checked={continuousPlay}
                onCheckedChange={setContinuousPlay}
                data-testid="continuous-toggle"
                className="data-[state=checked]:bg-emerald-500"
              />
            </div>
          </div>
        </div>

        {/* Verses */}
        <div className="space-y-6">
          {AL_FATIHA_VERSES.map((verse) => (
            <div
              key={verse.id}
              ref={(el) => verseRefs.current[verse.id] = el}
              className={`bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border transition-all duration-300 ${
                currentVerse === verse.id
                  ? 'border-emerald-400 shadow-emerald-200 bg-emerald-50/50'
                  : 'border-emerald-100 hover:border-emerald-200'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-colors ${
                    currentVerse === verse.id
                      ? 'bg-emerald-500 text-white'
                      : 'bg-emerald-100 text-emerald-700'
                  }`}>
                    {verse.id}
                  </div>
                  <button
                    onClick={() => playVerse(verse.id)}
                    className={`p-2 rounded-full transition-all transform hover:scale-105 ${
                      currentVerse === verse.id
                        ? 'bg-emerald-500 text-white shadow-lg'
                        : 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                    }`}
                  >
                    {currentVerse === verse.id && isPlaying ? (
                      <Pause className="w-4 h-4" />
                    ) : (
                      <Play className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Arabic Text */}
              <div className="text-right mb-4">
                <p className="text-2xl leading-relaxed text-emerald-900 font-arabic" dir="rtl">
                  {verse.arabic}
                </p>
              </div>

              {/* Transliteration */}
              <div className="mb-3">
                <p className="text-emerald-700 italic text-sm">
                  {verse.transliteration}
                </p>
              </div>

              {/* Translation */}
              <div>
                <p className="text-emerald-800 leading-relaxed">
                  {verse.translation}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-emerald-100">
            <p className="text-emerald-600 text-sm mb-2">
              "And We have certainly made the Quran easy for remembrance, so is there any who will remember?"
            </p>
            <p className="text-emerald-500 text-xs">
              Quran 54:17
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
