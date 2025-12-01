// pages/ReviewPage.jsx - Mobile Optimized with Unified Navbar
import { GetReviewAction, InsertReviewAction } from '@/Redux/Action/ReviewAction';
import { useTranslation } from '@/src/data/useTranslation';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { FaStar, FaTimes, FaCheck, FaPaperPlane, FaInbox, FaThumbsUp, FaThumbsDown } from 'react-icons/fa';
import Navbar from './Components/MenuePage/Navbar';
 

export default function ReviewPage() {
  const [language, setLanguage] = useState('en');
  const [showSuccess, setShowSuccess] = useState(false);
  const [showReviewsModal, setShowReviewsModal] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  
  const dispatch = useDispatch();
  const { t } = useTranslation(language);
  
  useEffect(() => {
    dispatch(GetReviewAction());
  }, []);

  const allReviews = useSelector(state => state.Review.Review) || [];

  useEffect(() => {
    const storedDarkMode = localStorage.getItem("darkMode");
    if (storedDarkMode) {
      setDarkMode(storedDarkMode === "true");
    }

    const storedLanguage = localStorage.getItem("language");
    if (storedLanguage) {
      setLanguage(storedLanguage);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("language", language);
    document.documentElement.setAttribute("dir", language === "ar" ? "rtl" : "ltr");
  }, [language]);

  const getRatingLabel = (value) => {
    const labels = {
      excellent: language === 'ar' ? 'ممتاز' : 'Excellent',
      veryGood: language === 'ar' ? 'جيد جداً' : 'Very Good',
      good: language === 'ar' ? 'جيد' : 'Good',
      poor: language === 'ar' ? 'ضعيف' : 'Poor'
    };
    return labels[value] || value;
  };

  const getRatingColor = (value) => {
    const colors = {
      excellent: 'bg-emerald-500',
      veryGood: 'bg-blue-500',
      good: 'bg-amber-500',
      poor: 'bg-red-500'
    };
    return colors[value] || 'bg-gray-500';
  };

  const formatDate = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    return date.toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const [formData, setFormData] = useState({
    customerService: '',
    foodTaste: '',
    cleanliness: '',
    atmosphere: '',
    newDishes: '',
    suggestions: '',
    favoriteThings: '',
    recommend: ''
  });

  const ratingOptions = [
    { value: 'excellent', label: language === 'ar' ? 'ممتاز' : 'Excellent', emoji: '😍' },
    { value: 'veryGood', label: language === 'ar' ? 'جيد جداً' : 'Very Good', emoji: '😊' },
    { value: 'good', label: language === 'ar' ? 'جيد' : 'Good', emoji: '🙂' },
    { value: 'poor', label: language === 'ar' ? 'ضعيف' : 'Poor', emoji: '😞' }
  ];

  const handleRatingChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.customerService || !formData.foodTaste || 
        !formData.cleanliness || !formData.atmosphere) {
      alert(language === 'ar' ? 'يرجى ملء جميع الحقول المطلوبة' : 'Please fill all required fields');
      return;
    }

    dispatch(InsertReviewAction(
      formData.customerService,
      formData.foodTaste,
      formData.ratingambience,
      formData.cleanliness,
      formData.newDishes,
      formData.favoriteThings,
      formData.recommend === 'yes',
      formData.suggestions,
      formData.atmosphere,
    ));

    setShowSuccess(true);
  };

  return (
    <div 
      className={`min-h-screen ${darkMode ? 'bg-gray-900' : 'bg-gray-100'}`}
      dir={language === 'ar' ? 'rtl' : 'ltr'}
    >
      {/* Unified Navbar - No Search, Show Reviews */}
      <Navbar
        language={language}
        setLanguage={setLanguage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        showSearch={false}
        showReviews={true}
        onOpenReviews={() => setShowReviewsModal(true)}
        t={t}
      />

      {/* ========== HEADER ========== */}
      <div className="bg-gradient-to-b from-[#B54A3A]/10 to-transparent pt-6 pb-4 px-4">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-[#B54A3A] to-[#8B3A2E] shadow-lg mb-3">
            <FaStar className="text-white" size={22} />
          </div>
          <h1 className={`text-xl font-bold mb-1 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            {language === 'ar' ? 'تقييم العملاء' : 'Customer Feedback'}
          </h1>
          <p className={`text-xs ${darkMode ? 'text-gray-400' : 'text-gray-500'}`}>
            {language === 'ar' ? 'رأيك يهمنا!' : 'Your opinion matters!'}
          </p>
        </div>
      </div>

      {/* ========== FORM ========== */}
      <form className="px-3 pb-24" onSubmit={handleSubmit}>
        
        {/* Rating Questions */}
        {[
          { key: 'customerService', title: language === 'ar' ? 'خدمة العملاء' : 'Customer Service' },
          { key: 'foodTaste', title: language === 'ar' ? 'طعم الطعام' : 'Food Taste' },
          { key: 'cleanliness', title: language === 'ar' ? 'النظافة' : 'Cleanliness' },
          { key: 'atmosphere', title: language === 'ar' ? 'الأجواء' : 'Atmosphere' }
        ].map((question, idx) => (
          <div 
            key={question.key}
            className={`mb-3 p-3 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm`}
          >
            <h3 className={`text-sm font-semibold mb-2 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-gradient-to-br from-[#B54A3A] to-[#8B3A2E] text-white text-[10px] font-bold flex-shrink-0">
                {idx + 1}
              </span>
              <span>{question.title}</span>
            </h3>
            
            {/* 4 Column Grid for ratings */}
            <div className="grid grid-cols-4 gap-1.5">
              {ratingOptions.map(option => (
                <label key={option.value} className="relative cursor-pointer">
                  <input
                    type="radio"
                    name={question.key}
                    value={option.value}
                    checked={formData[question.key] === option.value}
                    onChange={(e) => handleRatingChange(question.key, e.target.value)}
                    className="sr-only"
                  />
                  <div className={`flex flex-col items-center py-2 px-1 rounded-lg border-2 transition-all ${
                    formData[question.key] === option.value
                      ? 'border-[#B54A3A] bg-[#B54A3A]/10'
                      : darkMode 
                        ? 'border-gray-700 bg-gray-700/50' 
                        : 'border-gray-200 bg-gray-50'
                  }`}>
            
                    <span className={`text-[9px] font-medium text-center leading-tight mt-0.5 ${
                      formData[question.key] === option.value
                        ? 'text-[#B54A3A]'
                        : darkMode ? 'text-gray-400' : 'text-gray-500'
                    }`}>
                      {option.label}
                    </span>
                  </div>
                  {formData[question.key] === option.value && (
                    <div className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#B54A3A] flex items-center justify-center">
                      <FaCheck className="text-white" size={6} />
                    </div>
                  )}
                </label>
              ))}
            </div>
          </div>
        ))}

        {/* Text Questions */}
        {[
          { key: 'newDishes', title: language === 'ar' ? 'اقتراحات أطباق جديدة؟' : 'New dish suggestions?', rows: 2 },
          { key: 'suggestions', title: language === 'ar' ? 'أفكار للتحسين؟' : 'Improvement ideas?', rows: 2 },
          { key: 'favoriteThings', title: language === 'ar' ? 'ماذا أعجبك؟' : 'What did you like?', rows: 2 }
        ].map((question, idx) => (
          <div 
            key={question.key}
            className={`mb-3 p-3 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm`}
          >
            <h3 className={`text-sm font-semibold mb-2 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-gradient-to-br from-[#B54A3A] to-[#8B3A2E] text-white text-[10px] font-bold flex-shrink-0">
                {idx + 5}
              </span>
              <span>{question.title}</span>
            </h3>
            <textarea
              rows={question.rows}
              value={formData[question.key]}
              onChange={(e) => handleInputChange(question.key, e.target.value)}
              placeholder={language === 'ar' ? 'اكتب هنا...' : 'Write here...'}
              className={`w-full px-3 py-2 rounded-lg border transition-all resize-none text-sm ${
                darkMode 
                  ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-500 focus:border-[#B54A3A]' 
                  : 'bg-gray-50 border-gray-200 text-gray-800 placeholder-gray-400 focus:border-[#B54A3A]'
              } focus:outline-none`}
            />
          </div>
        ))}

        {/* Recommend Question */}
        <div className={`mb-4 p-3 rounded-xl ${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm`}>
          <h3 className={`text-sm font-semibold mb-2 flex items-center gap-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>
            <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-gradient-to-br from-[#B54A3A] to-[#8B3A2E] text-white text-[10px] font-bold">
              8
            </span>
            <span>{language === 'ar' ? 'هل توصي بنا؟' : 'Would you recommend us?'}</span>
          </h3>
          <div className="grid grid-cols-2 gap-2">
            {[
              { value: 'yes', label: language === 'ar' ? 'نعم' : 'Yes', icon: FaThumbsUp, color: 'emerald' },
              { value: 'no', label: language === 'ar' ? 'لا' : 'No', icon: FaThumbsDown, color: 'red' }
            ].map(option => (
              <label key={option.value} className="cursor-pointer">
                <input
                  type="radio"
                  name="recommend"
                  value={option.value}
                  checked={formData.recommend === option.value}
                  onChange={(e) => handleRatingChange('recommend', e.target.value)}
                  className="sr-only"
                />
                <div className={`flex items-center justify-center gap-2 py-3 rounded-lg border-2 transition-all ${
                  formData.recommend === option.value
                    ? option.value === 'yes' 
                      ? 'border-emerald-500 bg-emerald-500/10' 
                      : 'border-red-500 bg-red-500/10'
                    : darkMode 
                      ? 'border-gray-700 bg-gray-700/50' 
                      : 'border-gray-200 bg-gray-50'
                }`}>
                  <option.icon className={`${
                    formData.recommend === option.value
                      ? option.value === 'yes' ? 'text-emerald-500' : 'text-red-500'
                      : darkMode ? 'text-gray-400' : 'text-gray-400'
                  }`} size={16} />
                  <span className={`font-semibold text-sm ${
                    formData.recommend === option.value
                      ? option.value === 'yes' ? 'text-emerald-500' : 'text-red-500'
                      : darkMode ? 'text-gray-300' : 'text-gray-600'
                  }`}>
                    {option.label}
                  </span>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-3.5 bg-gradient-to-r from-[#B54A3A] to-[#8B3A2E] active:opacity-90 text-white font-bold text-base rounded-xl shadow-lg shadow-[#B54A3A]/30 flex items-center justify-center gap-2"
        >
          <span>{language === 'ar' ? 'إرسال' : 'Submit'}</span>
          <FaPaperPlane size={14} />
        </button>
      </form>

      {/* ========== SUCCESS MODAL ========== */}
      {showSuccess && (
        <>
          <div 
            className="fixed inset-0 bg-black/60 z-50 animate-fadeIn"
            onClick={() => setShowSuccess(false)}
          />
          <div className="fixed inset-x-4 top-1/2 -translate-y-1/2 z-50 animate-slideUp">
            <div className="bg-white rounded-2xl overflow-hidden shadow-2xl text-center p-6 max-w-sm mx-auto">
              <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-emerald-400 to-emerald-600 flex items-center justify-center shadow-lg">
                <FaCheck className="text-white" size={28} />
              </div>
              <h2 className="text-xl font-bold text-gray-800 mb-1">
                {language === 'ar' ? 'شكراً لك!' : 'Thank You!'}
              </h2>
              <p className="text-gray-500 text-sm mb-4">
                {language === 'ar' ? 'تم إرسال تقييمك بنجاح' : 'Your feedback was submitted successfully'}
              </p>
              <button
                onClick={() => setShowSuccess(false)}
                className="w-full py-2.5 bg-gradient-to-r from-[#B54A3A] to-[#8B3A2E] text-white font-semibold rounded-xl"
              >
                {language === 'ar' ? 'إغلاق' : 'Close'}
              </button>
            </div>
          </div>
        </>
      )}

      {/* ========== REVIEWS MODAL ========== */}
      {showReviewsModal && (
        <>
          <div 
            className="fixed inset-0 bg-black/60 z-50 animate-fadeIn"
            onClick={() => setShowReviewsModal(false)}
          />
          <div 
            className="fixed inset-x-0 bottom-0 top-12 z-50 animate-slideUp"
            dir={language === 'ar' ? 'rtl' : 'ltr'}
          >
            <div className="bg-white rounded-t-3xl h-full flex flex-col shadow-2xl">
              {/* Modal Header */}
              <div className="bg-gradient-to-r from-[#B54A3A] to-[#8B3A2E] px-4 py-3 flex items-center justify-between rounded-t-3xl flex-shrink-0">
                <div className="flex items-center gap-2">
                  <FaStar className="text-white" size={16} />
                  <h2 className="text-white font-bold text-base">
                    {language === 'ar' ? 'جميع التقييمات' : 'All Reviews'}
                  </h2>
                </div>
                <button
                  onClick={() => setShowReviewsModal(false)}
                  className="w-8 h-8 rounded-full bg-white/20 active:bg-white/30 flex items-center justify-center"
                >
                  <FaTimes className="text-white" size={14} />
                </button>
              </div>

              {/* Modal Content */}
              <div className="flex-1 overflow-y-auto p-3">
                {allReviews?.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-16 text-gray-400">
                    <FaInbox size={40} className="mb-3" />
                    <p className="text-sm">
                      {language === 'ar' ? 'لا توجد تقييمات بعد' : 'No reviews yet'}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {allReviews?.map((review, index) => (
                      <div 
                        key={index} 
                        className="bg-gray-50 rounded-xl p-3 border border-gray-100"
                      >
                        {/* Review Header */}
                        <div className="flex items-center justify-between mb-2 pb-2 border-b border-gray-200">
                          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-[#B54A3A]/10 text-[#B54A3A] font-semibold text-xs">
                            <FaStar size={10} />
                            #{allReviews.length - index}
                          </span>
                          <span className="text-gray-400 text-[10px]">
                            {formatDate(review.timestamp)}
                          </span>
                        </div>

                        {/* Ratings Grid */}
                        <div className="grid grid-cols-2 gap-1.5 mb-2">
                          {[
                            { key: 'customerService', label: language === 'ar' ? 'الخدمة' : 'Service' },
                            { key: 'foodTaste', label: language === 'ar' ? 'الطعم' : 'Taste' },
                            { key: 'cleanliness', label: language === 'ar' ? 'النظافة' : 'Clean' },
                            { key: 'atmosphere', label: language === 'ar' ? 'الأجواء' : 'Ambiance' }
                          ].map(item => (
                            <div key={item.key} className="flex items-center justify-between bg-white rounded-lg p-1.5 px-2">
                              <span className="text-gray-500 text-[10px]">{item.label}</span>
                              <span className={`text-[9px] font-semibold px-1.5 py-0.5 rounded-full text-white ${getRatingColor(review[item.key])}`}>
                                {getRatingLabel(review[item.key])}
                              </span>
                            </div>
                          ))}
                        </div>

                        {/* Text Feedback */}
                        {(review.newDishes || review.suggestions || review.favoriteThings) && (
                          <div className="space-y-1.5">
                            {review.favoriteThings && (
                              <p className="text-xs text-gray-600 bg-white rounded-lg p-2">
                                <span className="font-medium text-gray-700">👍 </span>
                                {review.favoriteThings}
                              </p>
                            )}
                            {review.suggestions && (
                              <p className="text-xs text-gray-600 bg-white rounded-lg p-2">
                                <span className="font-medium text-gray-700">💡 </span>
                                {review.suggestions}
                              </p>
                            )}
                          </div>
                        )}

                        {/* Recommend Badge */}
                        {review.recommend !== undefined && review.recommend !== '' && (
                          <div className="flex items-center gap-1.5 mt-2 pt-2 border-t border-gray-200">
                            <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                              review.recommend === true || review.recommend === 'yes'
                                ? 'bg-emerald-100 text-emerald-600'
                                : 'bg-red-100 text-red-600'
                            }`}>
                              {review.recommend === true || review.recommend === 'yes' ? (
                                <><FaThumbsUp size={8} /> {language === 'ar' ? 'يوصي' : 'Recommends'}</>
                              ) : (
                                <><FaThumbsDown size={8} /> {language === 'ar' ? 'لا يوصي' : 'Not recommended'}</>
                              )}
                            </span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </>
      )}

      {/* ========== STYLES ========== */}
      <style jsx global>{`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out forwards;
        }
        
        .animate-slideUp {
          animation: slideUp 0.25s ease-out forwards;
        }
      `}</style>
    </div>
  );
}