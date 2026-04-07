import { useState, useEffect, useRef, useCallback } from 'react';
import '../App.css';

// Import your placeholder images (replace with your actual image paths)
import img1 from '/Photo.jpeg';
import img2 from '/Photo.jpeg';
import img3 from '/Photo.jpeg';
import img4 from '/Photo.jpeg';
import img5 from '/Photo.jpeg';
import img6 from '/Photo.jpeg';
import img7 from '/Photo.jpeg';
import img8 from '/Photo.jpeg';
import img9 from '/Photo.jpeg';
import img10 from '/Photo.jpeg';
import img11 from '/Photo.jpeg';
import img12 from '/Photo.jpeg';
import img13 from '/Photo.jpeg';
import img14 from '/Photo.jpeg';
import img15 from '/Photo.jpeg';
import img16 from '/Photo.jpeg';
import img17 from '/Photo.jpeg';

const BlogPhotos = () => {
  // 3D Slider state
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 5;
  const autoPlayInterval = useRef(null);
  const sliderContainerRef = useRef(null);
  
  // Popup state
  const [popupOpen, setPopupOpen] = useState(false);
  const [popupContent, setPopupContent] = useState({ image: '', description: '' });

  // Slide data with images
  const slideData = [
    {
      image: img1,
      description: 'Golden Sunrise - A breathtaking sunrise over the mountains, painting the sky in brilliant shades of gold and orange. This magical moment captures the peaceful transition from night to day, symbolizing new beginnings and endless possibilities.'
    },
    {
      image: img2,
      description: 'Mountain Peak - Conquering new heights and perspectives from the summit of majestic peaks. This image represents the journey of perseverance, the reward of hard work, and the breathtaking views that await those who dare to climb higher.'
    },
    {
      image: img3,
      description: 'Ocean Waves - The endless dance of water and light as powerful waves crash against the shore. This dynamic scene captures the raw energy of nature, the rhythm of the tides, and the mesmerizing beauty of the ocean\'s eternal movement.'
    },
    {
      image: img4,
      description: 'Spring Blossoms - Nature\'s delicate beauty in full bloom, showcasing the tender pink petals that herald the arrival of spring. These blossoms represent renewal, hope, and the cyclical beauty of life as it awakens from winter\'s slumber.'
    },
    {
      image: img5,
      description: 'Moonlit Night - Serene moments under the starry sky where the moon casts its gentle glow across the landscape. This peaceful scene invites contemplation and wonder, capturing the quiet magic that emerges when darkness reveals the celestial beauty above.'
    }
  ];

  // Photo grid data with images
  const photoGridData = [
    { image: img6, description: 'Street Photography - Capturing candid moments and urban life in its raw, authentic form. This collection showcases the beauty of everyday life through the lens of street photography.' },
    { image: img7, description: 'Abstract Art - Exploring colors, shapes, and emotions through abstract compositions. These pieces represent the intersection of creativity and imagination, where reality meets artistic interpretation.' },
    { image: img8, description: 'Architecture - Documenting the beauty of structural design and urban landscapes. From ancient monuments to modern skyscrapers, architecture tells the story of human civilization.' },
    { image: img9, description: 'Nature Close-ups - Intimate portraits of nature\'s smallest and most delicate subjects. These macro photographs reveal the intricate details often overlooked in our daily lives.' },
    { image: img10, description: 'Portraits - Capturing the essence and personality of people through portraiture. Each face tells a unique story, revealing emotions, experiences, and the human condition.' },
    { image: img11, description: 'Cityscapes - The dynamic energy and beauty of urban environments at different times of day. These images showcase the rhythm and pulse of metropolitan life.' },
    { image: img12, description: 'Floral Beauty - Delicate flowers captured in their natural habitat, showcasing the vibrant colors and intricate patterns that nature creates with such precision and grace.' },
    { image: img13, description: 'Landscapes - Vast natural vistas that inspire wonder and contemplation. From rolling hills to dramatic coastlines, these images celebrate the majesty of our natural world.' },
    { image: img14, description: 'Cultural Events - Vibrant celebrations and cultural gatherings that showcase human diversity and tradition. These moments capture the joy and unity found in shared experiences.' },
    { image: img15, description: 'Vintage Cars - Classic automobiles that represent different eras of design and engineering. Each vehicle tells a story of innovation, style, and the evolution of transportation.' },
    { image: img16, description: 'Festival Moments - Joyful celebrations and festive gatherings where communities come together. These images capture the spirit of celebration and human connection.' },
    { image: img17, description: 'Night Photography - The magic that emerges when darkness falls and artificial lights create new landscapes. These nocturnal scenes reveal a different perspective of familiar places.' }
  ];

  // Update slider positions
  const updateSlider = useCallback(() => {
    const slides = document.querySelectorAll('.slide');
    
    slides.forEach((slide, index) => {
      const position = (index - currentSlide + totalSlides) % totalSlides;
      
      switch(position) {
        case 0: // Center
          slide.style.transform = 'translate(-50%, -50%) translateZ(0px) rotateY(0deg)';
          slide.style.zIndex = '5';
          slide.style.opacity = '1';
          break;
        case 1: // Right 1
          slide.style.transform = 'translate(-50%, -50%) translateZ(-100px) rotateY(45deg) translateX(200px)';
          slide.style.zIndex = '4';
          slide.style.opacity = '0.8';
          break;
        case 2: // Right 2
          slide.style.transform = 'translate(-50%, -50%) translateZ(-200px) rotateY(90deg) translateX(300px)';
          slide.style.zIndex = '3';
          slide.style.opacity = '0.6';
          break;
        case 3: // Left 2
          slide.style.transform = 'translate(-50%, -50%) translateZ(-200px) rotateY(-90deg) translateX(-300px)';
          slide.style.zIndex = '3';
          slide.style.opacity = '0.6';
          break;
        case 4: // Left 1
          slide.style.transform = 'translate(-50%, -50%) translateZ(-100px) rotateY(-45deg) translateX(-200px)';
          slide.style.zIndex = '4';
          slide.style.opacity = '0.8';
          break;
        default:
          break;
      }
    });
  }, [currentSlide, totalSlides]);

  // Navigation functions
  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const previousSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  // Popup functions
  const openPopup = (image, description) => {
    setPopupContent({ image, description });
    setPopupOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closePopup = () => {
    setPopupOpen(false);
    document.body.style.overflow = 'auto';
  };

  // Handle swipe events
  const handleTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = useCallback((e) => {
    const endX = e.changedTouches[0].clientX;
    const diff = startX.current - endX;
    const swipeThreshold = 50;
    
    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        nextSlide();
      } else {
        previousSlide();
      }
    }
  }, [nextSlide, previousSlide]);

  // Initialize slider and auto-play
  useEffect(() => {
    updateSlider();
    
    const autoplay = setInterval(nextSlide, 4000);
    autoPlayInterval.current = autoplay;
    
    return () => {
      clearInterval(autoplay);
    };
  }, [updateSlider, nextSlide]);

  // Initialize touch events
  const startX = useRef(0);
  
  useEffect(() => {
    const container = sliderContainerRef.current;
    if (container) {
      container.addEventListener('touchstart', handleTouchStart);
      container.addEventListener('touchend', handleTouchEnd);
      
      return () => {
        container.removeEventListener('touchstart', handleTouchStart);
        container.removeEventListener('touchend', handleTouchEnd);
      };
    }
  }, [handleTouchEnd]);

  // Pause auto-play on hover
  const handleMouseEnter = () => {
    clearInterval(autoPlayInterval.current);
  };

  const handleMouseLeave = () => {
    autoPlayInterval.current = setInterval(nextSlide, 4000);
  };

  // Close popup with Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        closePopup();
      }
    };

    if (popupOpen) {
      document.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [popupOpen]);

  return (
    <div className="container mt-12 px-6 sm:px-12 lg:px-20 mx-auto">
      {/* Header Section */}
      <div className="header">
        <h1 className='gradient-text animate-right'>My Blogs</h1>
        <h2 className='hero-role font-bold animate-left '>Capturing Life's Beautiful Moments</h2>
<div className="w-24 h-1 bg-gradient-to-r mx-auto animate-left from-indigo-500 to-purple-500 rounded-full "></div>
      </div>
      {/* 3D Slider Section */}
      <div className="slider-section">
        <div 
          className="slider-container" 
          ref={sliderContainerRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <div className="slider-wrapper" id="sliderWrapper">
            {slideData.map((slide, index) => (
              <div 
                key={index} 
                className="slide" 
                onClick={() => openPopup(slide.image, slide.description)}
              >
                <div className="slide-image">
                  <img src={slide.image} alt={`Slide ${index + 1}`} />
                </div>
              </div>
            ))}
          </div>
          
          <button className="nav-btn prev" onClick={previousSlide}>‹</button>
          <button className="nav-btn next" onClick={nextSlide}>›</button>
        </div>
        
        <div className="indicators">
          {slideData.map((_, index) => (
            <div 
              key={index} 
              className={`indicator ${index === currentSlide ? 'active' : ''}`} 
              onClick={() => goToSlide(index)}
            ></div>
          ))}
        </div>
      </div>

      {/* Photo Grid Section */}
      <div className="photo-grid">
        {photoGridData.map((item, index) => (
          <div 
            key={index} 
            className="photo-item" 
            onClick={() => openPopup(item.image, item.description)}
          >
            <div className="photo-image">
              <img src={item.image} alt={`Photo ${index + 1}`} />
            </div>
          </div>
        ))}
      </div>

      {/* Popup Modal */}
      <div 
        className={`popup-overlay ${popupOpen ? 'show' : ''}`} 
        style={{ display: popupOpen ? 'block' : 'none' }}
        onClick={(e) => e.target.className.includes('popup-overlay') && closePopup()}
      >
        <div className="popup-content">
          <button className="close-btn" onClick={closePopup}>&times;</button>
          <div className="popup-image">
            <img src={popupContent.image} alt="Popup" />
          </div>
          <div className="popup-description">{popupContent.description}</div>
        </div>
      </div>
    </div>
  );
};

export default BlogPhotos;