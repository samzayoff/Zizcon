import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

export default function Homepage() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeCert, setActiveCert] = useState(0);
  
  // Refs for GSAP animations
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonRef = useRef(null);
  const floatingIconsRef = useRef([]);
  const featuresRef = useRef(null);
  const featureCardsRef = useRef([]);
  const certificationsRef = useRef(null);
  const productsRef = useRef(null);
  const productCardsRef = useRef([]);
  const productionRef = useRef(null);
  const productionStagesRef = useRef([]);
  const ctaRef = useRef(null);

  const features = [
    {
      icon: "🍬",
      title: "Artisan Crafted",
      description: "Handmade candies using traditional recipes with a modern twist"
    },
    {
      icon: "🌱",
      title: "Natural Ingredients",
      description: "100% natural colors and flavors from real fruits and plants"
    },
    {
      icon: "⚡",
      title: "Innovative Flavors",
      description: "Unique combinations that surprise and delight your taste buds"
    },
    {
      icon: "🏭",
      title: "Modern Production",
      description: "State-of-the-art facilities ensuring quality and consistency"
    }
  ];

  const products = [
    {
      name: "Fruit Gummies",
      category: "Gummies",
      image: "🫐",
      description: "Bursting with real fruit juice",
      colors: ["#FF6B6B", "#4ECDC4", "#45B7D1", "#96CEB4"]
    },
    {
      name: "Classic Toffees",
      category: "Toffees", 
      image: "🍯",
      description: "Creamy, buttery perfection",
      colors: ["#FDCB6E", "#E17055", "#D63031", "#00B894"]
    },
    {
      name: "Bubble Gums",
      category: "Gums",
      image: "🫧",
      description: "Long-lasting flavor bubbles",
      colors: ["#FD79A8", "#A29BFE", "#55EFC4", "#74B9FF"]
    }
  ];

  const certifications = [
    {
      id: 1,
      name: "ISO 9001:2015",
      organization: "International Organization for Standardization",
      description: "Quality Management System certification ensuring consistent product quality",
      validity: "Valid until 2026",
      icon: "🏆"
    },
    {
      id: 2,
      name: "FSSC 22000",
      organization: "Food Safety System Certification",
      description: "Food safety management system certification for food manufacturing",
      validity: "Valid until 2025",
      icon: "🛡️"
    },
    {
      id: 3,
      name: "Organic Certified",
      organization: "USDA Organic",
      description: "Certification for products made with 95%+ organic ingredients",
      validity: "Valid until 2024",
      icon: "🌿"
    }
  ];

  const productionStages = [
    {
      stage: "1. Ingredient Selection",
      description: "Carefully sourcing the finest natural ingredients from trusted global suppliers",
      details: ["Organic sugar sources", "Natural fruit extracts", "Premium cocoa beans", "Sustainable packaging materials"],
      icon: "🌍"
    },
    {
      stage: "2. Precision Cooking",
      description: "Traditional methods meet modern technology for perfect consistency",
      details: ["Temperature-controlled cooking", "Automated mixing systems", "Real-time quality monitoring", "Batch consistency checks"],
      icon: "⚙️"
    },
    {
      stage: "3. Quality Control",
      description: "Rigorous testing at every stage to ensure premium quality",
      details: ["Microbiological testing", "Texture analysis", "Flavor profiling", "Shelf-life testing"],
      icon: "🔬"
    },
    {
      stage: "4. Packaging",
      description: "Eco-friendly packaging that preserves freshness and flavor",
      details: ["Recyclable materials", "Airtight sealing", "Tamper-evident packaging", "Sustainable printing"],
      icon: "📦"
    },
    {
      stage: "5. Distribution",
      description: "Efficient logistics ensuring fresh delivery worldwide",
      details: ["Climate-controlled storage", "Global shipping partners", "Fast delivery networks", "Quality assurance during transit"],
      icon: "🚚"
    }
  ];

  // Hero section animations
  useEffect(() => {
    const tl = gsap.timeline();
    
    // Hero animations
    tl.fromTo(titleRef.current, 
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: "power3.out" }
    )
    .fromTo(subtitleRef.current,
      { y: 50, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: "power2.out" },
      "-=0.5"
    )
    .fromTo(buttonRef.current.children,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.2, ease: "back.out(1.7)" },
      "-=0.3"
    )
    .fromTo(floatingIconsRef.current,
      { scale: 0, rotation: -180, opacity: 0 },
      { scale: 1, rotation: 0, opacity: 1, duration: 1, stagger: 0.2, ease: "elastic.out(1, 0.5)" },
      "-=0.5"
    );

    // Features section animations
    gsap.fromTo(featureCardsRef.current,
      { y: 100, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: featuresRef.current,
          start: "top 80%",
          end: "bottom 20%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Certifications animations
    gsap.fromTo(certificationsRef.current,
      { y: 50, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: certificationsRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Products animations
    gsap.fromTo(productCardsRef.current,
      { 
        y: 100, 
        opacity: 0,
        scale: 0.8 
      },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.8,
        stagger: 0.3,
        ease: "back.out(1.7)",
        scrollTrigger: {
          trigger: productsRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Production stages animations
    gsap.fromTo(productionStagesRef.current,
      { 
        x: -100, 
        opacity: 0,
        rotationX: 90 
      },
      {
        x: 0,
        opacity: 1,
        rotationX: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: productionRef.current,
          start: "top 85%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // CTA section animation
    gsap.fromTo(ctaRef.current,
      { 
        scale: 0.9, 
        opacity: 0,
        y: 50 
      },
      {
        scale: 1,
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "elastic.out(1, 0.8)",
        scrollTrigger: {
          trigger: ctaRef.current,
          start: "top 90%",
          toggleActions: "play none none reverse"
        }
      }
    );

    // Continuous floating animation for candy icons
    floatingIconsRef.current.forEach((icon, index) => {
      if (icon) {
        gsap.to(icon, {
          y: index % 2 === 0 ? -20 : 20,
          rotation: index % 2 === 0 ? -5 : 5,
          duration: 2 + index * 0.5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.3
        });
      }
    });

  }, []);

  // Add floating icons to ref array
  const addToFloatingIconsRef = (el) => {
    if (el && !floatingIconsRef.current.includes(el)) {
      floatingIconsRef.current.push(el);
    }
  };

  // Certification change animation
  const handleCertChange = (index) => {
    const certContent = document.querySelector('.cert-content');
    if (certContent) {
      gsap.to(certContent, {
        opacity: 0,
        y: 20,
        duration: 0.3,
        onComplete: () => {
          setActiveCert(index);
          gsap.to(certContent, {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power2.out"
          });
        }
      });
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-amber-50 dark:from-gray-900 dark:to-purple-900">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-500/20 to-purple-500/20"></div>
        <div className="relative z-10 text-center max-w-4xl">
          <h1 
            ref={titleRef}
            className="text-4xl sm:text-6xl md:text-8xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-pink-600 to-purple-600 dark:from-pink-400 dark:to-purple-400 bg-clip-text text-transparent"
          >
            Sweet Magic
          </h1>
          <p 
            ref={subtitleRef}
            className="text-lg sm:text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-6 sm:mb-8 px-4"
          >
            Crafting unforgettable moments with every bite. Where tradition meets innovation in candy making.
          </p>
          <div 
            ref={buttonRef}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center"
          >
            <Link 
              to="/products" 
              className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold hover:scale-105 transition-transform duration-300 shadow-lg text-sm sm:text-base w-full sm:w-auto text-center transform hover:shadow-xl"
            >
              Explore Products
            </Link>
            <Link 
              to="/about" 
              className="border-2 border-pink-600 text-pink-600 dark:border-pink-400 dark:text-pink-400 px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold hover:bg-pink-600 hover:text-white dark:hover:bg-pink-400 dark:hover:text-white transition-all duration-300 text-sm sm:text-base w-full sm:w-auto text-center transform hover:scale-105"
            >
              Our Story
            </Link>
          </div>
        </div>
        
        {/* Floating Candy Elements */}
        <div 
          ref={addToFloatingIconsRef}
          className="absolute top-20 left-4 sm:left-10 text-3xl sm:text-4xl"
        >🍬</div>
        <div 
          ref={addToFloatingIconsRef}
          className="absolute top-40 right-5 sm:right-20 text-2xl sm:text-3xl"
        >🍭</div>
        <div 
          ref={addToFloatingIconsRef}
          className="absolute bottom-32 left-5 sm:left-20 text-4xl sm:text-5xl"
        >🫐</div>
        <div 
          ref={addToFloatingIconsRef}
          className="absolute bottom-20 right-4 sm:right-10 text-3xl sm:text-4xl"
        >🍉</div>
      </section>

      {/* Features Section */}
      <section ref={featuresRef} className="py-12 sm:py-20 px-4 sm:px-6 bg-white dark:bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-12 text-gray-800 dark:text-white">
            Why Choose Our Sweets?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
            {features.map((feature, index) => (
              <div 
                key={index}
                ref={el => featureCardsRef.current[index] = el}
                className="text-center p-4 sm:p-6 rounded-lg bg-gradient-to-br from-pink-50 to-purple-50 dark:from-gray-700 dark:to-purple-900/30 hover:scale-105 transition-transform duration-300 border border-pink-100 dark:border-purple-900 cursor-pointer transform hover:rotate-1"
              >
                <div className="text-4xl sm:text-5xl mb-3 sm:mb-4 hover:scale-110 transition-transform duration-300">
                  {feature.icon}
                </div>
                <h3 className="text-lg sm:text-xl font-semibold mb-2 text-gray-800 dark:text-white">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section ref={certificationsRef} className="py-12 sm:py-20 px-4 sm:px-6 bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-900/20 dark:to-green-900/20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-12 text-gray-800 dark:text-white">
            Quality Certifications
          </h2>
          
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-6 sm:p-8 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mb-6">
              {certifications.map((cert, index) => (
                <button
                  key={cert.id}
                  onClick={() => handleCertChange(index)}
                  className={`p-4 sm:p-6 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                    activeCert === index
                      ? "bg-blue-50 dark:bg-blue-900/30 border-2 border-blue-500 scale-105"
                      : "bg-gray-50 dark:bg-gray-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 border-2 border-transparent"
                  }`}
                >
                  <div className="text-3xl sm:text-4xl mb-3 hover:scale-110 transition-transform duration-300">
                    {cert.icon}
                  </div>
                  <h3 className="font-semibold text-gray-800 dark:text-white text-sm sm:text-base mb-2">{cert.name}</h3>
                  <p className="text-xs sm:text-sm text-green-600 dark:text-green-400 font-medium">{cert.validity}</p>
                </button>
              ))}
            </div>
            
            <div className="cert-content p-4 sm:p-6 bg-gray-50 dark:bg-gray-700 rounded-xl">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white mb-3">
                {certifications[activeCert].name}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm sm:text-base">
                {certifications[activeCert].description}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Issued by: {certifications[activeCert].organization}
              </p>
            </div>
          </div>

          <div className="text-center">
            <Link 
              to="/certifications" 
              className="inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold hover:underline text-sm sm:text-base transform hover:scale-105 transition-transform duration-300"
            >
              View All Certifications
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Product Showcase */}
      <section ref={productsRef} className="py-12 sm:py-20 px-4 sm:px-6 bg-gradient-to-br from-amber-50 to-pink-50 dark:from-purple-900/50 dark:to-pink-900/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-4 text-gray-800 dark:text-white">Our Sweet Creations</h2>
          <p className="text-center text-gray-600 dark:text-gray-300 mb-8 sm:mb-12 text-sm sm:text-base">Discover our range of delightful treats</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {products.map((product, index) => (
              <div 
                key={index}
                ref={el => productCardsRef.current[index] = el}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700 transform hover:scale-105 cursor-pointer"
              >
                <div className="h-40 sm:h-48 bg-gradient-to-br from-pink-200 to-purple-200 dark:from-pink-700 dark:to-purple-700 flex items-center justify-center text-6xl sm:text-8xl hover:scale-110 transition-transform duration-300">
                  {product.image}
                </div>
                <div className="p-4 sm:p-6">
                  <span className="text-xs sm:text-sm text-pink-600 dark:text-pink-400 font-semibold">{product.category}</span>
                  <h3 className="text-xl sm:text-2xl font-bold mt-2 text-gray-800 dark:text-white">{product.name}</h3>
                  <p className="text-gray-600 dark:text-gray-300 mt-2 text-sm sm:text-base">{product.description}</p>
                  
                  <div className="flex space-x-2 mt-4">
                    {product.colors.map((color, colorIndex) => (
                      <div 
                        key={colorIndex} 
                        className="w-4 h-4 sm:w-6 sm:h-6 rounded-full border border-gray-300 hover:scale-125 transition-transform duration-300"
                        style={{ backgroundColor: color }}
                      ></div>
                    ))}
                  </div>
                  
                  <Link 
                    to="/products" 
                    className="inline-block mt-4 sm:mt-6 text-pink-600 dark:text-pink-400 font-semibold hover:underline text-sm sm:text-base transform hover:scale-105 transition-transform duration-300"
                  >
                    Learn More →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Production Process */}
      <section ref={productionRef} className="py-12 sm:py-20 px-4 sm:px-6 bg-white dark:bg-gray-800">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-8 sm:mb-12 text-gray-800 dark:text-white">
            Our Production Excellence
          </h2>
          
          <div className="space-y-6 sm:space-y-8">
            {productionStages.map((stage, index) => (
              <div 
                key={index}
                ref={el => productionStagesRef.current[index] = el}
                className="flex flex-col lg:flex-row items-center gap-6 sm:gap-8 p-4 sm:p-6 bg-gray-50 dark:bg-gray-700 rounded-2xl hover:shadow-lg transition-all duration-300 transform hover:scale-102 cursor-pointer"
              >
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl sm:text-3xl font-bold hover:scale-110 transition-transform duration-300">
                    <span className="text-2xl sm:text-3xl">{stage.icon}</span>
                  </div>
                </div>
                
                <div className="flex-grow text-center lg:text-left">
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-800 dark:text-white mb-2">
                    {stage.stage}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-3 sm:mb-4 text-sm sm:text-base">
                    {stage.description}
                  </p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {stage.details.map((detail, detailIndex) => (
                      <div key={detailIndex} className="flex items-center text-sm text-gray-600 dark:text-gray-300">
                        <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                        {detail}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex-shrink-0 text-4xl sm:text-5xl opacity-20">
                  {index + 1}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section ref={ctaRef} className="py-12 sm:py-20 px-4 sm:px-6 bg-gradient-to-r from-pink-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Taste the Difference?</h2>
          <p className="text-lg sm:text-xl mb-6 sm:mb-8 opacity-90">Join thousands of satisfied customers enjoying our sweet creations</p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center">
            <Link 
              to="/contact" 
              className="bg-white text-pink-600 px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold hover:scale-105 transition-transform duration-300 text-sm sm:text-base w-full sm:w-auto text-center transform hover:shadow-xl"
            >
              Get in Touch
            </Link>
            <Link 
              to="/products" 
              className="border-2 border-white text-white px-6 sm:px-8 py-2 sm:py-3 rounded-full font-semibold hover:bg-white hover:text-pink-600 transition-all duration-300 text-sm sm:text-base w-full sm:w-auto text-center transform hover:scale-105"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}