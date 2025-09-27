# 🕌 Enhanced Al-Quran Application

A beautiful, modern Al-Quran application with 20+ world-renowned reciters, enhanced audio controls, and stunning Islamic design.

## ✨ Features

### 🎵 Audio Enhancement
- **20+ World-Renowned Reciters** with detailed information
- **Enhanced Audio Controls** with professional UI
- **Individual Verse Playback** with highlighting
- **Speed Control** (0.5x - 2.0x)
- **Volume Control** with mute functionality
- **Bitrate Selection** (64/128 kbps)
- **Skip Forward/Backward** (10 seconds)

### 🎨 Beautiful Design
- **Neumorphic Islamic Design** with soft 3D effects
- **Perfect Arabic Typography** with Uthmani script
- **Responsive Layout** for all devices
- **Professional Reciter Information** (Country, Style, Arabic names)

### 📖 Quranic Features
- **All 114 Surahs** with Arabic text and English translations
- **Clear Verse Structure** with proper numbering
- **Beautiful Calligraphy** with respectful design
- **Smooth Navigation** between surahs

## 🎤 Featured Reciters

### 🏆 Legendary Masters
1. **Mishary Rashid Al-Afasy** (Kuwait) - Modern Melodic
2. **Abdul Basit 'Abd us-Samad** (Egypt) - Murattal (Slow & Clear)
3. **Muhammad Siddiq al-Minshawi** (Egypt) - Mujawwad (Melodic)
4. **Mahmoud Khalil Al-Hussary** (Egypt) - Educational (Clear Tajweed)

### 🕌 Haramain Reciters
5. **Abdul Rahman Al-Sudais** (Saudi Arabia) - Haramain (Makkah Style)
6. **Saud Al-Shuraim** (Saudi Arabia) - Haramain (Makkah Style)
7. **Maher Al-Muaiqly** (Saudi Arabia) - Haramain (Madinah Style)
8. **Ali Al-Hudhaify** (Saudi Arabia) - Haramain (Madinah Style)

### ⭐ Popular Contemporary
9. **Saad al-Ghamdi** (Saudi Arabia) - Emotional & Clear
10. **Yasser Al-Dosari** (Saudi Arabia) - Emotional & Powerful
11. **Ahmad Al-Ajmi** (Saudi Arabia) - Powerful & Clear
12. **Abu Bakr Al-Shatri** (Saudi Arabia) - Fast & Rhythmic

*...and 8+ more world-renowned reciters*

## 🚀 Live Demo

**🌐 Live Application:** [https://al-quran-frontend.lindy.site](https://al-quran-frontend.lindy.site)

## 🛠️ Technology Stack

### Frontend
- **React 18** with modern hooks
- **Tailwind CSS** for styling
- **shadcn/ui** components
- **Lucide React** icons
- **Axios** for API calls

### Backend
- **FastAPI** (Python)
- **MongoDB Atlas** database
- **Motor** (async MongoDB driver)
- **Audio streaming** with multiple sources

## 📦 Installation

### Prerequisites
- Node.js 16+ and yarn
- Python 3.8+ (for backend)

### Frontend Setup
```bash
# Clone the repository
git clone <repository-url>
cd Al-Quran/frontend

# Install dependencies
yarn install

# Start development server
yarn start
```

### Backend Setup
```bash
cd Al-Quran/backend

# Install Python dependencies
pip install -r requirements.txt

# Start backend server
uvicorn server:app --reload --port 8000
```

## 🌐 Deployment

### Option 1: Netlify (Recommended)
1. Connect your GitHub repository to Netlify
2. Build settings are configured in `netlify.toml`
3. Deploy automatically on push

### Option 2: Vercel
1. Connect your GitHub repository to Vercel
2. Build settings are configured in `vercel.json`
3. Deploy automatically on push

### Option 3: Manual Build
```bash
# Build production version
yarn build

# Serve static files
yarn global add serve
serve -s build
```

## 🔧 Configuration

### Environment Variables
```bash
REACT_APP_BACKEND_URL=https://your-backend-url.com
```

### Backend Configuration
- MongoDB Atlas connection
- Audio streaming endpoints
- CORS settings for frontend domain

## 📱 Features in Detail

### Enhanced Audio Player
- **Professional Controls:** Play/pause, skip, volume, speed
- **Progress Bar:** Visual progress with click-to-seek
- **Reciter Information:** Country, style, Arabic name display
- **Audio Quality:** Multiple bitrate options
- **Responsive Design:** Works on all devices

### Reciter Selection
- **20+ World-Renowned Reciters** from different countries
- **Detailed Information:** Country, recitation style, Arabic names
- **Professional Categorization:** Legendary, Haramain, Contemporary
- **Easy Selection:** Beautiful dropdown with enhanced UI

### Quranic Display
- **Perfect Arabic Typography:** Uthmani script
- **Clear English Translations:** Muhammad Asad translation
- **Verse-by-Verse Playback:** Individual audio for each ayah
- **Beautiful Layout:** Neumorphic Islamic design

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Quran.com** for Quranic text and translations
- **EveryAyah.com** for high-quality audio recitations
- **Islamic scholars** and reciters for their beautiful recitations
- **Open source community** for amazing tools and libraries

## 📞 Support

For support, email support@al-quran-app.com or create an issue in this repository.

---

**Made with ❤️ for the Muslim Ummah**

*"And We have certainly made the Quran easy for remembrance, so is there any who will remember?" - Quran 54:17*
