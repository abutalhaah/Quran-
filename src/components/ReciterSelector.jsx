import React, { useState, useEffect } from 'react';
import { ChevronDown, User, Globe, Mic } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

const ReciterSelector = ({ 
  selectedReciter, 
  onReciterChange, 
  className = "",
  showDetails = true 
}) => {
  const [reciters, setReciters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedReciterInfo, setSelectedReciterInfo] = useState(null);

  // Fetch reciters from backend
  useEffect(() => {
    const fetchReciters = async () => {
      try {
        const response = await fetch('/api/audio/reciters');
        if (response.ok) {
          const data = await response.json();
          setReciters(data.reciters || []);
        } else {
          // Fallback to hardcoded reciters if API fails
          setReciters(getDefaultReciters());
        }
      } catch (error) {
        console.error('Error fetching reciters:', error);
        setReciters(getDefaultReciters());
      } finally {
        setLoading(false);
      }
    };

    fetchReciters();
  }, []);

  // Fetch selected reciter details
  useEffect(() => {
    const fetchReciterInfo = async () => {
      if (!selectedReciter) return;
      
      try {
        const response = await fetch(`/api/audio/reciters/${selectedReciter}`);
        if (response.ok) {
          const data = await response.json();
          setSelectedReciterInfo(data.reciter);
        }
      } catch (error) {
        console.error('Error fetching reciter info:', error);
      }
    };

    fetchReciterInfo();
  }, [selectedReciter]);

  const getDefaultReciters = () => [
    {
      id: "abdul_basit",
      name: "Abdul Basit 'Abd us-Samad",
      arabic_name: "عبد الباسط عبد الصمد",
      country: "Egypt",
      style: "Murattal (Slow & Clear)"
    },
    {
      id: "minshawi",
      name: "Muhammad Siddiq al-Minshawi",
      arabic_name: "محمد صديق المنشاوي",
      country: "Egypt",
      style: "Mujawwad (Melodic)"
    },
    {
      id: "hussary",
      name: "Mahmoud Khalil Al-Hussary",
      arabic_name: "محمود خليل الحصري",
      country: "Egypt",
      style: "Educational (Clear Tajweed)"
    },
    {
      id: "mustafa_ismail",
      name: "Mustafa Ismail",
      arabic_name: "مصطفى إسماعيل",
      country: "Egypt",
      style: "Classical Mujawwad"
    },
    {
      id: "sudais",
      name: "Abd al-Rahman as-Sudais",
      arabic_name: "عبد الرحمن السديس",
      country: "Saudi Arabia",
      style: "Haramain (Makkah Style)"
    },
    {
      id: "shuraym",
      name: "Saud ash-Shuraym",
      arabic_name: "سعود الشريم",
      country: "Saudi Arabia",
      style: "Haramain (Makkah Style)"
    },
    {
      id: "alafasy",
      name: "Mishary Rashid Al-Afasy",
      arabic_name: "مشاري راشد العفاسي",
      country: "Kuwait",
      style: "Modern Melodic"
    },
    {
      id: "ghamdi",
      name: "Saad al-Ghamdi",
      arabic_name: "سعد الغامدي",
      country: "Saudi Arabia",
      style: "Emotional & Clear"
    },
    {
      id: "muaiqly",
      name: "Maher Al-Muaiqly",
      arabic_name: "ماهر المعيقلي",
      country: "Saudi Arabia",
      style: "Haramain (Madinah Style)"
    },
    {
      id: "dosari",
      name: "Yasser Al-Dosari",
      arabic_name: "ياسر الدوسري",
      country: "Saudi Arabia",
      style: "Emotional & Powerful"
    },
    {
      id: "ajmi",
      name: "Ahmad Al-Ajmi",
      arabic_name: "أحمد العجمي",
      country: "Saudi Arabia",
      style: "Powerful & Clear"
    },
    {
      id: "hudhaify",
      name: "Ali Al-Hudhaify",
      arabic_name: "علي الحذيفي",
      country: "Saudi Arabia",
      style: "Haramain (Madinah Style)"
    },
    {
      id: "shatri",
      name: "Abu Bakr Al-Shatri",
      arabic_name: "أبو بكر الشاطري",
      country: "Saudi Arabia",
      style: "Fast & Rhythmic"
    },
    {
      id: "baleela",
      name: "Bandar Baleela",
      arabic_name: "بندر بليلة",
      country: "Saudi Arabia",
      style: "Young & Melodic"
    },
    {
      id: "jabir",
      name: "Abdullah Ali Jabir",
      arabic_name: "عبد الله علي جابر",
      country: "Saudi Arabia",
      style: "Studio Quality"
    },
    {
      id: "abbad",
      name: "Fares Abbad",
      arabic_name: "فارس عباد",
      country: "Kuwait",
      style: "Melodic & Emotional"
    },
    {
      id: "basfar",
      name: "Abdullah Basfar",
      arabic_name: "عبد الله بصفر",
      country: "Saudi Arabia",
      style: "Clear & Precise"
    },
    {
      id: "juhaynee",
      name: "Abdullaah 3awwaad al-Juhaynee",
      arabic_name: "عبد الله عواد الجهني",
      country: "Saudi Arabia",
      style: "Traditional"
    },
    {
      id: "qahtani",
      name: "Khalid Al-Qahtani",
      arabic_name: "خالد القحطاني",
      country: "Saudi Arabia",
      style: "Emotional & Deep"
    },
    {
      id: "akhdar",
      name: "Ibrahim Al-Akhdar",
      arabic_name: "إبراهيم الأخضر",
      country: "Saudi Arabia",
      style: "Smooth & Melodic"
    }
  ];

  const handleReciterChange = (reciterId) => {
    onReciterChange(reciterId);
  };

  if (loading) {
    return (
      <div className={`animate-pulse ${className}`}>
        <div className="h-10 bg-gray-200 rounded"></div>
      </div>
    );
  }

  return (
    <div className={className}>
      <Select value={selectedReciter} onValueChange={handleReciterChange}>
        <SelectTrigger className="w-full bg-white border-emerald-200 focus:border-emerald-400">
          <div className="flex items-center space-x-2">
            <Mic className="h-4 w-4 text-emerald-600" />
            <SelectValue placeholder="Select a Reciter" />
          </div>
        </SelectTrigger>
        <SelectContent className="max-h-80 overflow-y-auto">
          {reciters.map((reciter) => (
            <SelectItem key={reciter.id} value={reciter.id}>
              <div className="flex flex-col">
                <div className="flex items-center space-x-2">
                  <span className="font-medium">{reciter.name}</span>
                  <Badge variant="outline" className="text-xs">
                    {reciter.country}
                  </Badge>
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  <span className="arabic-text">{reciter.arabic_name}</span>
                </div>
                <div className="text-xs text-emerald-600 mt-1">
                  {reciter.style}
                </div>
              </div>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Selected Reciter Details */}
      {showDetails && selectedReciterInfo && (
        <Card className="mt-4 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
                <User className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-emerald-800">
                {selectedReciterInfo.name}
              </h3>
              <p className="text-emerald-600 arabic-text text-lg mt-1">
                {selectedReciterInfo.arabic_name}
              </p>
              <div className="flex items-center space-x-4 mt-2">
                <div className="flex items-center space-x-1">
                  <Globe className="h-3 w-3 text-emerald-500" />
                  <span className="text-sm text-emerald-600">
                    {selectedReciterInfo.country}
                  </span>
                </div>
                <Badge variant="secondary" className="text-xs">
                  {selectedReciterInfo.style}
                </Badge>
              </div>
            </div>
          </div>
        </Card>
      )}
    </div>
  );
};

export default ReciterSelector;
