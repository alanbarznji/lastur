import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/router';

export default function WelcomePage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
      setTimeout(() => handleSelection("menuepage"), 300);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  const handleSelection = (type) => {
    setSelectedOption(type);
    setIsTransitioning(true);

    // Save selection to localStorage
    localStorage.setItem('orderType', type);

    // Navigate to menu after animation
    setTimeout(() => {
      router.push(`/${type}`);
    }, 1000);
  };

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center z-[9999] bg-gradient-to-br from-[#2d2522] via-[#3d3128] to-[#2d2522] animate-fadeIn">
        <div className="text-center px-4">
          <div className="mb-12 animate-scaleIn">
            <i className="fas fa-utensils text-5xl text-[#d4a76a] mb-4 block animate-bounce"></i>
            <h1
              className="text-5xl font-black m-0 tracking-wider"
              style={{
                background: 'linear-gradient(45deg, #d4a76a, #b87333)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              UR
            </h1>
          </div>

          <div className="my-8">
            <div
              className="w-[50px] h-[50px] mx-auto rounded-full border-4 border-[rgba(212,167,106,0.2)] border-t-[#d4a76a] animate-spin"
            ></div>
          </div>

          <p className="text-[#d4a76a] text-base font-medium animate-pulse">Preparing your experience...</p>
        </div>

        <style jsx>{`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }

          @keyframes scaleIn {
            from {
              transform: scale(0);
              opacity: 0;
            }
            to {
              transform: scale(1);
              opacity: 1;
            }
          }

          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          .animate-fadeIn {
            animation: fadeIn 0.5s ease;
          }

          .animate-scaleIn {
            animation: scaleIn 0.8s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          }

          .animate-bounce {
            animation: bounce 2s infinite;
          }

          .animate-spin {
            animation: spin 1s linear infinite;
          }

          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }

          @keyframes pulse {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }

          .animate-pulse {
            animation: pulse 1.5s ease-in-out infinite;
          }

          @media (max-width: 480px) {
            .text-5xl {
              font-size: 2.25rem;
            }

            .w-\[50px\] {
              width: 40px;
            }

            .h-\[50px\] {
              height: 40px;
            }

            .border-4 {
              border-width: 3px;
            }

            .text-base {
              font-size: 0.9rem;
            }
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden transition-opacity duration-800 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
      {/* Background */}
      <div className="fixed inset-0 z-1 bg-gradient-to-br from-[#2d2522] via-[#3d3128] to-[#2d2522]">
        <div
          className="absolute inset-0 animate-drift"
          style={{
            backgroundImage: `
              radial-gradient(circle at 20% 50%, rgba(212, 167, 106, 0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 80%, rgba(184, 115, 51, 0.1) 0%, transparent 50%)
            `,
          }}
        ></div>
      </div>

      {/* Main Content */}
      <div className={`relative z-10 min-h-screen flex flex-col justify-center items-center px-4 py-8 transition-all duration-800 cubic-bezier-custom ${showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-[30px]'}`}>

        {/* Header */}
        <div className="text-center mb-8 w-full animate-slideDown">
          <div className="animate-rotateIn">
            <i className="fas fa-utensils text-6xl text-[#d4a76a] mb-4 block"></i>
            <h1
              className="text-5xl font-black m-0 mb-2 tracking-tight"
              style={{
                background: 'linear-gradient(45deg, #d4a76a, #b87333)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Welcome to UR
            </h1>
            <p className="text-lg text-[#d4a76a] m-0 opacity-90">Your culinary journey begins here</p>
          </div>
        </div>

        {/* Selection Section */}
        <div className="max-w-3xl w-full animate-fadeInUp mb-4">
          <h2 className="text-center text-2xl font-semibold text-white mb-8 px-4">
            How would you like to enjoy your meal?
          </h2>

          <div className="flex flex-col gap-6 w-full max-w-lg mx-auto lg:flex-row lg:max-w-4xl lg:gap-8">
            {/* Delivery Option */}
            <div
              className={`relative bg-[rgba(255,255,255,0.05)] backdrop-blur-md border-2 border-[rgba(255,255,255,0.1)] rounded-3xl p-8 text-center cursor-pointer transition-all duration-400 cubic-bezier-jump overflow-hidden touch-none ${
                selectedOption === 'delivery' ? 'bg-[rgba(212,167,106,0.15)] border-[#d4a76a] scale-105 shadow-lg shadow-[rgba(212,167,106,0.3)]' : 'hover:opacity-90'
              }`}
              onClick={() => handleSelection('menuepage')}
              style={{
                background: selectedOption === 'delivery' ? 'rgba(212, 167, 106, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                borderColor: selectedOption === 'delivery' ? '#d4a76a' : 'rgba(255, 255, 255, 0.1)',
                boxShadow: selectedOption === 'delivery' ? '0 10px 40px rgba(212, 167, 106, 0.3)' : 'none',
              }}
            >
              <div className="mb-6">
                <div
                  className="w-24 h-24 mx-auto rounded-full flex items-center justify-center text-4xl text-white transition-all duration-400 shadow-lg"
                  style={{
                    background: 'linear-gradient(135deg, #4caf50, #81c784)',
                    boxShadow: '0 8px 20px rgba(76, 175, 80, 0.3)',
                    transform: selectedOption === 'delivery' ? 'scale(1.05)' : 'scale(1)',
                  }}
                >
                  <i className="fas fa-motorcycle animate-float"></i>
                </div>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white m-0 mb-2">Delivery</h3>
                <p className="text-lg text-[rgba(255,255,255,0.8)] m-0 mb-6 leading-relaxed">
                  We'll bring delicious food to your doorstep
                </p>
                <div className="flex flex-col gap-3 text-left px-5 py-5 bg-[rgba(0,0,0,0.2)] rounded-2xl">
                  <span className="flex items-center gap-3 text-[rgba(255,255,255,0.9)] text-sm">
                    <i className="fas fa-check text-[#d4a76a] text-sm flex-shrink-0"></i> Fast delivery
                  </span>
                  <span className="flex items-center gap-3 text-[rgba(255,255,255,0.9)] text-sm">
                    <i className="fas fa-check text-[#d4a76a] text-sm flex-shrink-0"></i> Track your order
                  </span>
                  <span className="flex items-center gap-3 text-[rgba(255,255,255,0.9)] text-sm">
                    <i className="fas fa-check text-[#d4a76a] text-sm flex-shrink-0"></i> Safe & secure
                  </span>
                </div>
              </div>
              {selectedOption === 'delivery' && (
                <div
                  className="absolute top-4 right-4 w-10 h-10 bg-[#d4a76a] rounded-full flex items-center justify-center animate-checkIn"
                  style={{
                    animation: 'checkIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  }}
                >
                  <i className="fas fa-check-circle text-white text-xl"></i>
                </div>
              )}
            </div>

            {/* Dine In Option */}
            <div
              className={`relative bg-[rgba(255,255,255,0.05)] backdrop-blur-md border-2 border-[rgba(255,255,255,0.1)] rounded-3xl p-8 text-center cursor-pointer transition-all duration-400 cubic-bezier-jump overflow-hidden touch-none ${
                selectedOption === 'dine-in' ? 'bg-[rgba(212,167,106,0.15)] border-[#d4a76a] scale-105 shadow-lg shadow-[rgba(212,167,106,0.3)]' : 'hover:opacity-90'
              }`}
              onClick={() => handleSelection('admindashboard')}
              style={{
                background: selectedOption === 'dine-in' ? 'rgba(212, 167, 106, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                borderColor: selectedOption === 'dine-in' ? '#d4a76a' : 'rgba(255, 255, 255, 0.1)',
                boxShadow: selectedOption === 'dine-in' ? '0 10px 40px rgba(212, 167, 106, 0.3)' : 'none',
              }}
            >
              <div className="mb-6">
                <div
                  className="w-24 h-24 mx-auto rounded-full flex items-center justify-center text-4xl text-white transition-all duration-400 shadow-lg"
                  style={{
                    background: 'linear-gradient(135deg, #2196f3, #64b5f6)',
                    boxShadow: '0 8px 20px rgba(33, 150, 243, 0.3)',
                    transform: selectedOption === 'dine-in' ? 'scale(1.05)' : 'scale(1)',
                  }}
                >
                  <i className="fas fa-store animate-float"></i>
                </div>
              </div>
              <div>
                <h3 className="text-3xl font-bold text-white m-0 mb-2">Dine In</h3>
                <p className="text-lg text-[rgba(255,255,255,0.8)] m-0 mb-6 leading-relaxed">
                  Experience our restaurant atmosphere
                </p>
                <div className="flex flex-col gap-3 text-left px-5 py-5 bg-[rgba(0,0,0,0.2)] rounded-2xl">
                  <span className="flex items-center gap-3 text-[rgba(255,255,255,0.9)] text-sm">
                    <i className="fas fa-check text-[#d4a76a] text-sm flex-shrink-0"></i> Fresh & hot
                  </span>
                  <span className="flex items-center gap-3 text-[rgba(255,255,255,0.9)] text-sm">
                    <i className="fas fa-check text-[#d4a76a] text-sm flex-shrink-0"></i> Table service
                  </span>
                  <span className="flex items-center gap-3 text-[rgba(255,255,255,0.9)] text-sm">
                    <i className="fas fa-check text-[#d4a76a] text-sm flex-shrink-0"></i> Cozy ambiance
                  </span>
                </div>
              </div>
              {selectedOption === 'dine-in' && (
                <div
                  className="absolute top-4 right-4 w-10 h-10 bg-[#d4a76a] rounded-full flex items-center justify-center animate-checkIn"
                  style={{
                    animation: 'checkIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)',
                  }}
                >
                  <i className="fas fa-check-circle text-white text-xl"></i>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-6 animate-fadeIn px-4">
          <p className="text-[rgba(255,255,255,0.7)] text-sm">
            Select an option to continue to our menu
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes rotateIn {
          from {
            opacity: 0;
            transform: rotate(-180deg) scale(0);
          }
          to {
            opacity: 1;
            transform: rotate(0) scale(1);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-8px);
          }
        }

        @keyframes drift {
          0%, 100% {
            transform: translate(0, 0);
          }
          50% {
            transform: translate(20px, 20px);
          }
        }

        @keyframes checkIn {
          from {
            transform: scale(0) rotate(-180deg);
            opacity: 0;
          }
          to {
            transform: scale(1) rotate(0);
            opacity: 1;
          }
        }

        .animate-slideDown {
          animation: slideDown 0.8s ease-out 0.2s backwards;
        }

        .animate-rotateIn {
          animation: rotateIn 1s ease-out 0.4s backwards;
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out 0.6s backwards;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }

        .animate-drift {
          animation: drift 20s ease-in-out infinite;
        }

        .cubic-bezier-custom {
          transition-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        .cubic-bezier-jump {
          transition-timing-function: cubic-bezier(0.175, 0.885, 0.32, 1.275);
        }

        @media (max-width: 768px) {
          .text-5xl {
            font-size: 2.25rem;
          }

          .text-2xl {
            font-size: 1.5rem;
          }

          .text-lg {
            font-size: 1rem;
          }

          .px-4 {
            padding-left: 0.75rem;
            padding-right: 0.75rem;
          }

          .py-8 {
            padding-top: 1.5rem;
            padding-bottom: 1.5rem;
          }
        }

        @media (max-width: 480px) {
          .text-5xl {
            font-size: 2rem;
          }

          .text-3xl {
            font-size: 1.5rem;
          }

          .text-lg {
            font-size: 0.95rem;
          }

          .text-base {
            font-size: 0.85rem;
          }

          .text-2xl {
            font-size: 1.25rem;
          }

          .w-24 {
            width: 80px;
            height: 80px;
          }

          .text-4xl {
            font-size: 2.25rem;
          }

          .p-8 {
            padding: 1.5rem 1.25rem;
          }

          .px-5 {
            padding-left: 1rem;
            padding-right: 1rem;
          }

          .py-5 {
            padding-top: 1rem;
            padding-bottom: 1rem;
          }

          .gap-6 {
            gap: 1.5rem;
          }

          .mb-8 {
            margin-bottom: 1.5rem;
          }

          .w-10 {
            width: 35px;
            height: 35px;
          }

          .text-xl {
            font-size: 1.1rem;
          }
        }
      `}</style>
    </div>
  );
}