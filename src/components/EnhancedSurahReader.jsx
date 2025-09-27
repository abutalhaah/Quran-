import React, { useState, useEffect } from 'react';
import { ArrowLeft, BookOpen, Play, Pause } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import AudioPlayer from './AudioPlayer';
import ReciterSelector from './ReciterSelector';

const EnhancedSurahReader = ({ surah, onBack }) => {
  const [selectedReciter, setSelectedReciter] = useState('alafasy'); // Default to Mishary Al-Afasy
  const [audioUrl, setAudioUrl] = useState('');
  const [syncData, setSyncData] = useState(null);
  const [currentVerse, setCurrentVerse] = useState(0);
  const [loading, setLoading] = useState(false);

  // Fetch audio URL when reciter changes
  useEffect(() => {
    const fetchAudioUrl = async () => {
      if (!selectedReciter || !surah) return;
      
      setLoading(true);
      try {
        const response = await fetch(`/api/audio/${selectedReciter}/surah/${surah.number}`);
        if (response.ok) {
          const data = await response.json();
          setAudioUrl(data.audio_url);
        } else {
          // Fallback to direct URL construction
          const fallbackUrl = `https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/${surah.number.toString().padStart(3, '0')}.mp3`;
          setAudioUrl(fallbackUrl);
        }
      } catch (error) {
        console.error('Error fetching audio URL:', error);
        // Fallback URL
        const fallbackUrl = `https://download.quranicaudio.com/quran/mishaari_raashid_al_3afaasee/${surah.number.toString().padStart(3, '0')}.mp3`;
        setAudioUrl(fallbackUrl);
      } finally {
        setLoading(false);
      }
    };

    fetchAudioUrl();
  }, [selectedReciter, surah]);

  // Fetch synchronization data
  useEffect(() => {
    const fetchSyncData = async () => {
      if (!selectedReciter || !surah) return;
      
      try {
        const response = await fetch(`/api/audio/${selectedReciter}/surah/${surah.number}/sync`);
        if (response.ok) {
          const data = await response.json();
          setSyncData(data);
        }
      } catch (error) {
        console.error('Error fetching sync data:', error);
      }
    };

    fetchSyncData();
  }, [selectedReciter, surah]);

  const handleWordSync = (verseIndex, verseData) => {
    setCurrentVerse(verseIndex);
    
    // Scroll to current verse
    const verseElement = document.getElementById(`verse-${verseIndex}`);
    if (verseElement) {
      verseElement.scrollIntoView({ 
        behavior: 'smooth', 
        block: 'center' 
      });
    }
  };

  const handleReciterChange = (reciterId) => {
    setSelectedReciter(reciterId);
    setCurrentVerse(0); // Reset to first verse
  };

  if (!surah) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      <div className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Button
            variant="outline"
            onClick={onBack}
            className="border-emerald-300 text-emerald-700 hover:bg-emerald-100"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back
          </Button>
          
          <div className="text-center">
            <h1 className="text-2xl font-bold text-emerald-800">
              {surah.name_simple} · {surah.name_arabic}
            </h1>
            <p className="text-emerald-600">
              {surah.translated_name?.name} · {surah.revelation_place} · {surah.verses_count} ayat
            </p>
          </div>
          
          <div className="w-20"></div> {/* Spacer for centering */}
        </div>

        {/* Audio Controls Section */}
        <div className="mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Reciter Selection */}
            <div>
              <h3 className="text-lg font-semibold text-emerald-800 mb-3 flex items-center">
                <BookOpen className="h-5 w-5 mr-2" />
                Select Reciter
              </h3>
              <ReciterSelector
                selectedReciter={selectedReciter}
                onReciterChange={handleReciterChange}
                showDetails={true}
              />
            </div>

            {/* Audio Player */}
            <div>
              <h3 className="text-lg font-semibold text-emerald-800 mb-3 flex items-center">
                <Play className="h-5 w-5 mr-2" />
                Audio Player
              </h3>
              <AudioPlayer
                audioUrl={audioUrl}
                reciterName={selectedReciter}
                surahName={`${surah.name_simple} (${surah.translated_name?.name})`}
                verses={surah.verses || []}
                onWordSync={handleWordSync}
              />
            </div>
          </div>
        </div>

        {/* Verses */}
        <div className="space-y-4">
          {surah.verses?.map((verse, index) => (
            <Card
              key={verse.id}
              id={`verse-${index}`}
              className={`p-6 transition-all duration-300 ${
                currentVerse === index
                  ? 'bg-gradient-to-r from-emerald-100 to-teal-100 border-emerald-300 shadow-lg scale-[1.02]'
                  : 'bg-white/80 border-emerald-200 hover:bg-emerald-50/50'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <Badge 
                  variant={currentVerse === index ? "default" : "secondary"}
                  className={currentVerse === index ? "bg-emerald-600" : ""}
                >
                  Ayah {verse.verse_number}
                </Badge>
                {currentVerse === index && (
                  <div className="flex items-center space-x-1 text-emerald-600">
                    <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-xs font-medium">Now Playing</span>
                  </div>
                )}
              </div>

              {/* Arabic Text */}
              <div className="text-right mb-4">
                <p className="text-2xl leading-loose arabic-text text-emerald-900">
                  {verse.text_uthmani}
                </p>
              </div>

              {/* Translation */}
              <div className="text-left">
                <p className="text-gray-700 leading-relaxed">
                  {verse.translations?.[0]?.text || 'Translation not available'}
                </p>
              </div>

              {/* Word-by-word sync indicator */}
              {currentVerse === index && syncData && (
                <div className="mt-4 p-3 bg-emerald-50 rounded-lg border border-emerald-200">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse"></div>
                    <span className="text-sm text-emerald-700 font-medium">
                      Audio synchronized with text
                    </span>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
            <Card className="p-6 bg-white">
              <div className="flex items-center space-x-3">
                <div className="animate-spin rounded-full h-6 w-6 border-2 border-emerald-600 border-t-transparent"></div>
                <span className="text-emerald-700">Loading audio...</span>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default EnhancedSurahReader;
