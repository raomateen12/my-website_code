// import { motion } from 'framer-motion';
// import { useState, useEffect } from 'react';
// import softwareHouseBg from '@/assets/software-house-bg.jpg';
// import myImage from '@/assets/my_image.png';
// import background1 from '@/assets/background_1.jpg';
// import background2 from '@/assets/Background_image_2.jpg';

// const HeroSection = () => {
//   const [currentText, setCurrentText] = useState(0);
//   const [displayText, setDisplayText] = useState('');
//   const [isDeleting, setIsDeleting] = useState(false);
//   const [bgIndex, setBgIndex] = useState(0);

//   const texts = [
//     // "I am Rao Mateen, a full stack MERN/Next.js developer.",
//     "Dev Mateen | Full Stack MERN/Next.js Developer | Crafting Scalable Web Solutions",
//     "I help businesses grow faster with automatic and time-saving management systems."
//   ];

//   const bgImages = [softwareHouseBg, background1, background2];

//   useEffect(() => {
//     const type = () => {
//       const current = texts[currentText];
//       const shouldDelete = isDeleting;
      
//       if (shouldDelete) {
//         setDisplayText(current.substring(0, displayText.length - 1));
//       } else {
//         setDisplayText(current.substring(0, displayText.length + 1));
//       }

//       let typeSpeed = 100;
      
//       if (shouldDelete) {
//         typeSpeed = 50;
//       }

//       if (!shouldDelete && displayText === current) {
//         setTimeout(() => setIsDeleting(true), 2000);
//       } else if (shouldDelete && displayText === '') {
//         setIsDeleting(false);
//         setCurrentText((currentText + 1) % texts.length);
//       }
//     };

//     const timer = setTimeout(type, isDeleting ? 50 : 100);
//     return () => clearTimeout(timer);
//   }, [displayText, isDeleting, currentText, texts]);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setBgIndex((prev) => (prev + 1) % bgImages.length);
//     }, 2000);
//     return () => clearInterval(interval);
//   }, []);

//   // Floating particles animation
//   const particles = Array.from({ length: 20 }, (_, i) => (
//     <motion.div
//       key={i}
//       className="absolute w-2 h-2 bg-primary/30 rounded-full"
//       style={{
//         left: `${Math.random() * 100}%`,
//         top: `${Math.random() * 100}%`,
//       }}
//       animate={{
//         y: [0, -100, 0],
//         opacity: [0, 1, 0],
//         scale: [0, 1, 0],
//       }}
//       transition={{
//         duration: 4 + Math.random() * 2,
//         repeat: Infinity,
//         delay: Math.random() * 2,
//         ease: "easeInOut"
//       }}
//     />
//   ));

//   return (
//     <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
//       {/* Background Image */}
//       <div className="absolute inset-0 w-screen h-full transition-all duration-1000 overflow-hidden -mx-4 md:mx-0">
//         <div className="w-[200%] h-full md:w-full">
//           <img 
//             src={bgImages[bgIndex]} 
//             alt="Background" 
//             className="w-full h-full object-cover object-center min-w-full min-h-full"
//             style={{
//               width: '100%',
//               height: '100%',
//               objectFit: 'cover',
//               objectPosition: 'center',
//               position: 'absolute',
//               left: '50%',
//               transform: 'translateX(-50%)',
//               minWidth: '100vw',
//               minHeight: '100%'
//             }}
//           />
//         </div>
//       </div>
      
//       {/* Dark overlay for better contrast */}
//       <div className="absolute inset-0 bg-black/60" />
      
//       {/* Animated background */}
//       <div className="absolute inset-0">
//         {particles}
        
//         {/* Gradient overlay */}
//         <div 
//           className="absolute inset-0 opacity-20"
//           style={{
//             background: 'radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.3) 0%, transparent 70%)'
//           }}
//         />
//       </div>

//       <div className="container mx-auto px-6 text-center relative z-10">
//         <motion.div
//           initial={{ opacity: 0, y: 50 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 1, delay: 0.5 }}
//         >
//           {/* Main heading - moved to left */}
//           <div className="grid md:grid-cols-2 gap-8 items-center">
//             <motion.div
//               className="text-left ml-8 md:ml-12"
//               initial={{ scale: 0.8, opacity: 0 }}
//               animate={{ scale: 1, opacity: 1 }}
//               transition={{ duration: 1, delay: 0.7 }}
//             >
//               <h1 className="text-3xl md:text-5xl font-bold mb-6 gradient-text">
//                 Mateen Ahmad Saeed
//               </h1>
              
//               {/* Animated subheading */}
//               <motion.div
//                 className="text-lg md:text-xl text-muted-foreground mb-8 h-16 flex items-start"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: 1 }}
//               >
//                 <span
//                   className="bg-gradient-to-r from-[color:#FF69B4] to-[color:#FFD700] bg-clip-text text-transparent font-bold"
//                   style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
//                 >
//                   {displayText}
//                   <motion.span
//                     className="inline-block w-0.5 h-6 bg-primary ml-1"
//                     animate={{ opacity: [0, 1, 0] }}
//                     transition={{ duration: 1, repeat: Infinity }}
//                   />
//                 </span>
//               </motion.div>

//               {/* Download Resume Button */}
//               <motion.div
//                 className="flex flex-col justify-start items-center"
//                 initial={{ opacity: 0, y: 30 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.8, delay: 1.2 }}
//               >
//                 {/* Mobile/Tablet: image above button */}
//                 <div className="block md:hidden w-48 h-48 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 flex items-center justify-center mb-6 overflow-hidden">
//                   <img src={myImage} alt="Mateen Ahmad Saeed" className="w-full h-full object-contain bg-white" />
//                 </div>
//                 <motion.button
//                   className="px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold text-lg relative overflow-hidden group flex items-center gap-3"
//                   whileHover={{ scale: 1.05 }}
//                   whileTap={{ scale: 0.95 }}
//                   onClick={() => {
//                     // Add resume download logic here
//                     console.log('Download resume clicked');
//                   }}
//                 >
//                   <span className="relative z-10">Download My Resume</span>
//                   <motion.div
//                     className="absolute inset-0 bg-accent opacity-0 group-hover:opacity-100 transition-opacity"
//                     layoutId="buttonHover"
//                   />
//                 </motion.button>
//               </motion.div>
//             </motion.div>
            
//             {/* Desktop/Tablet: image on right */}
//             <motion.div
//               className="hidden md:block ml-4"
//               initial={{ opacity: 0, x: 50 }}
//               animate={{ opacity: 1, x: 0 }}
//               transition={{ duration: 1, delay: 0.9 }}
//             >
//               <div className="w-80 h-80 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 flex items-center justify-center mt-8 overflow-hidden">
//                 <img src={myImage} alt="Mateen Ahmad Saeed" className="w-full h-full object-contain bg-white" />
//               </div>
//             </motion.div>
//           </div>
//         </motion.div>

//         {/* Scroll indicator */}
//         <motion.div
//           className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
//           animate={{ y: [0, 10, 0] }}
//           transition={{ duration: 2, repeat: Infinity }}
//         >
//           <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
//             <motion.div
//               className="w-1 h-3 bg-primary rounded-full mt-2"
//               animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
//               transition={{ duration: 2, repeat: Infinity }}
//             />
//           </div>
//         </motion.div>
//       </div>
//     </section>
//   );
// };

// export default HeroSection;


import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import softwareHouseBg from '@/assets/software-house-bg.jpg';
import myImage from '@/assets/my_image.png';
import background1 from '@/assets/background_1.jpg';

const HeroSection = () => {
  const [currentText, setCurrentText] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [bgIndex, setBgIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [bgImagesLoaded, setBgImagesLoaded] = useState(false);

  const texts = [
    "I help businesses grow faster with automatic and time-saving management systems.",
    "Exploring multi-agent systems with LangChain, LangGraph, and RAG to build AI-powered web integrations."
  ];

  const bgImages = [softwareHouseBg, background1];

  // Preload your image
  useEffect(() => {
    const img = new Image();
    img.onload = () => setImageLoaded(true);
    img.src = myImage;
  }, []);

  // Preload background images
  useEffect(() => {
    const loadImages = async () => {
      const imagePromises = bgImages.map((src) => {
        return new Promise((resolve, reject) => {
          const img = new Image();
          img.onload = resolve;
          img.onerror = reject;
          img.src = src;
        });
      });

      try {
        await Promise.all(imagePromises);
        setBgImagesLoaded(true);
        console.log('All background images preloaded successfully');
      } catch (error) {
        console.error('Error preloading background images:', error);
        setBgImagesLoaded(true); // Still allow rotation even if some images fail
      }
    };

    loadImages();
  }, []);

  useEffect(() => {
    const type = () => {
      const current = texts[currentText];
      const shouldDelete = isDeleting;
      
      if (shouldDelete) {
        setDisplayText(current.substring(0, displayText.length - 1));
      } else {
        setDisplayText(current.substring(0, displayText.length + 1));
      }

      let typeSpeed = 100;
      
      if (shouldDelete) {
        typeSpeed = 50;
      }

      if (!shouldDelete && displayText === current) {
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (shouldDelete && displayText === '') {
        setIsDeleting(false);
        setCurrentText((currentText + 1) % texts.length);
      }
    };

    const timer = setTimeout(type, isDeleting ? 50 : 100);
    return () => clearTimeout(timer);
  }, [displayText, isDeleting, currentText, texts]);

  useEffect(() => {
    // Only start rotation after background images are loaded
    if (!bgImagesLoaded) return;

    const interval = setInterval(() => {
      setBgIndex((prev) => {
        const nextIndex = (prev + 1) % bgImages.length;
        console.log(`Switching to background image ${nextIndex + 1}`);
        return nextIndex;
      });
    }, 3000); // Increased to 3 seconds for better visibility
    
    return () => clearInterval(interval);
  }, [bgImagesLoaded, bgImages.length]);

  // Floating particles animation
  const particles = Array.from({ length: 20 }, (_, i) => (
    <motion.div
      key={i}
      className="absolute w-2 h-2 bg-primary/30 rounded-full"
      style={{
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
      }}
      animate={{
        y: [0, -100, 0],
        opacity: [0, 1, 0],
        scale: [0, 1, 0],
      }}
      transition={{
        duration: 4 + Math.random() * 2,
        repeat: Infinity,
        delay: Math.random() * 2,
        ease: "easeInOut"
      }}
    />
  ));

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Images with Crossfade */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {bgImagesLoaded && bgImages.map((bgImage, index) => (
          <div key={index} className="w-full h-full absolute inset-0">
            <img 
              src={bgImage} 
              alt={`Background ${index + 1}`}
              className={`w-full h-full object-cover transition-opacity duration-1000 ${
                index === bgIndex ? 'opacity-100' : 'opacity-0'
              }`}
              style={{
                width: '100vw',
                height: '100vh',
                objectFit: 'cover',
                objectPosition: 'center',
                position: 'fixed',
                top: '0',
                left: '0',
                minWidth: '100vw',
                minHeight: '100vh',
                maxWidth: 'none',
                zIndex: -1
              }}
            />
          </div>
        ))}
        
        {/* Loading state */}
        {!bgImagesLoaded && (
          <div 
            className="w-full h-full bg-gray-900 flex items-center justify-center"
            style={{
              width: '100vw',
              height: '100vh',
              position: 'fixed',
              top: '0',
              left: '0',
              zIndex: -1
            }}
          >
            <div className="text-white text-lg animate-pulse">Loading backgrounds...</div>
          </div>
        )}
      </div>
      
      {/* Dark overlay for better contrast */}
      <div className="absolute inset-0 bg-black/60" />
      
      {/* Animated background */}
      <div className="absolute inset-0">
        {particles}
        
        {/* Gradient overlay */}
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            background: 'radial-gradient(circle at 50% 50%, hsl(var(--primary) / 0.3) 0%, transparent 70%)'
          }}
        />
      </div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {/* Main heading - moved to left */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <motion.div
              className="text-left ml-8 md:ml-12 mt-16 md:mt-0"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              <h1 className="text-3xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-[#00BFFF] to-[#BF00FF] bg-clip-text text-transparent">
                  Mateen Ahmad Saeed
                </span>
              </h1>
              
              {/* Static subtitle */}
              <h2 className="text-xl md:text-2xl font-semibold mb-6 text-foreground">
                Dev <span className="bg-gradient-to-r from-[#1E90FF] via-[#A020F0] to-[#FF00FF] bg-clip-text text-transparent font-bold">Mateen</span> | Full Stack <span className="bg-gradient-to-r from-[#1E90FF] via-[#A020F0] to-[#FF00FF] bg-clip-text text-transparent font-bold">MERN/Next.js</span> Developer 
              </h2>
              
              {/* Animated subheading */}
              <motion.div
                className="text-lg md:text-xl text-muted-foreground mb-8 h-16 flex items-start"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
              >
                <span
                  className="text-white font-bold"
                  style={{ color: 'white' }}
                >
                  {displayText}
                  <motion.span
                    className="inline-block w-0.5 h-6 bg-primary ml-1"
                    animate={{ opacity: [0, 1, 0] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                </span>
              </motion.div>

              {/* Action Buttons */}
              <motion.div
                className="flex flex-col justify-start items-start space-y-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.2 }}
              >
                {/* Mobile/Tablet: image above buttons */}
                <div className="flex md:hidden w-48 h-48 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 items-center justify-center mb-6 overflow-hidden mx-auto">
                  {imageLoaded ? (
                    <img 
                      src={myImage} 
                      alt="Mateen Ahmad Saeed" 
                      className="w-full h-full object-contain bg-white transition-opacity duration-300" 
                      style={{ opacity: 1 }}
                    />
                  ) : (
                    <div className="w-full h-full bg-gray-300 animate-pulse flex items-center justify-center">
                      <span className="text-gray-500">Loading...</span>
                    </div>
                  )}
                </div>
                
                {/* Buttons Container */}
                <div className="flex flex-col sm:flex-row gap-4 w-full justify-start">
                  {/* Download Resume Button */}
                  <motion.button
                    className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold text-base relative overflow-hidden group flex items-center gap-2 border border-primary/20 shadow-lg"
                    whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(59, 130, 246, 0.4)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      // Resume download logic - using direct Google Drive download
                      const directDownloadUrl = 'https://drive.google.com/uc?export=download&id=19h_xbQyJBWeYrq1Qmaf9c_cx_kb808DO';
                      const fallbackUrl = 'https://drive.google.com/file/d/19h_xbQyJBWeYrq1Qmaf9c_cx_kb808DO/view?usp=sharing';
                      
                      // Create a temporary anchor element
                      const link = document.createElement('a');
                      link.href = directDownloadUrl;
                      link.download = 'Mateen_Ahmad_Saeed_Resume.pdf';
                      link.target = '_blank';
                      
                      // If direct download fails, open view link
                      link.addEventListener('error', () => {
                        window.open(fallbackUrl, '_blank');
                      });
                      
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                      
                      console.log('Resume download initiated');
                    }}
                  >
                    <span className="relative z-10"> Download Resume</span>
                    <motion.div
                      className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      layoutId="downloadHover"
                    />
                  </motion.button>

                  {/* Hire Me Button */}
                  <motion.button
                    className="px-6 py-3 bg-gradient-to-r from-[#1E90FF] via-[#A020F0] to-[#FF00FF] text-white rounded-lg font-semibold text-base relative overflow-hidden group flex items-center gap-2 border border-blue-500/20 shadow-lg"
                    whileHover={{ 
                      scale: 1.05, 
                      boxShadow: "0 0 25px rgba(30, 144, 255, 0.5)",
                      background: "linear-gradient(135deg, #1E90FF, #A020F0, #FF00FF)"
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      // Smooth scroll to contact section
                      const contactSection = document.getElementById('contact');
                      if (contactSection) {
                        contactSection.scrollIntoView({ 
                          behavior: 'smooth',
                          block: 'start'
                        });
                      }
                      console.log('Navigating to contact section');
                    }}
                  >
                    <span className="relative z-10"> Contact Me</span>
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-blue-500/30 via-purple-600/30 to-pink-500/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      layoutId="hireHover"
                    />
                  </motion.button>
                </div>
              </motion.div>
            </motion.div>
            
            {/* Desktop/Tablet: image on right */}
            <motion.div
              className="hidden md:block ml-4"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
            >
              <div className="w-80 h-80 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 flex items-center justify-center mt-8 overflow-hidden">
                {imageLoaded ? (
                  <img 
                    src={myImage} 
                    alt="Mateen Ahmad Saeed" 
                    className="w-full h-full object-contain bg-white transition-opacity duration-300" 
                    style={{ opacity: 1 }}
                  />
                ) : (
                  <div className="w-full h-full bg-gray-300 animate-pulse flex items-center justify-center">
                    <span className="text-gray-500">Loading...</span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
            <motion.div
              className="w-1 h-3 bg-primary rounded-full mt-2"
              animate={{ y: [0, 12, 0], opacity: [1, 0, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;