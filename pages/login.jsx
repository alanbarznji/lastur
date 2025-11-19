import { useState } from 'react';
import { Lock, Mail, User } from 'lucide-react';
import { useDispatch } from 'react-redux';
import { LoginAction } from '@/Redux/Action/AuthAction';

export default function MenuLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const dispatch = useDispatch();
  const handleSubmit = async (e) => {
    e.preventDefault();
    setShowSuccess(true);
    await dispatch(LoginAction(email, password));
    setShowSuccess(false);
  };

  const handleGuestLogin = () => {
    alert('Welcome! Browsing menu as guest');
  };

  const handleForgotPassword = () => {
    alert('Password reset link would be sent to your email');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-5 font-['Segoe_UI',_Tahoma,_Geneva,_Verdana,_sans-serif]">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl p-10 animate-slideIn">
        {/* Logo Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-indigo-500 mb-2">🍽️ MenuHub</h1>
          <p className="text-sm text-gray-600">Access your digital menu</p>
        </div>

        {/* Success Message */}
        {showSuccess && (
          <div className="bg-green-500 text-white p-3 rounded-lg mb-6 text-center animate-fadeIn">
            Login successful! Redirecting...
          </div>
        )}

        {/* Login Area */}
        <div className="mb-8">
          {/* Email Input */}
          <div className="mb-6">
            <label className="block text-gray-800 font-semibold mb-2 text-sm">
              Email or Username
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email or username"
                className="w-full pl-12 pr-3.5 py-3.5 border-2 border-gray-200 rounded-xl text-base focus:outline-none transition-all duration-300 focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="mb-6">
            <label className="block text-gray-800 font-semibold mb-2 text-sm">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full pl-12 pr-3.5 py-3.5 border-2 border-gray-200 rounded-xl text-base focus:outline-none transition-all duration-300 focus:border-indigo-500"
              />
            </div>
          </div>

          {/* Remember Me & Forgot Password */}
          <div className="flex flex-wrap justify-between items-center gap-3 mb-6 text-sm">
            <label className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4.5 h-4.5 cursor-pointer mr-2"
              />
              <span className="text-gray-800">Remember me</span>
            </label>
            <button
              type="button"
              onClick={handleForgotPassword}
              className="font-semibold text-indigo-500 cursor-pointer hover:underline"
            >
              Forgot password?
            </button>
          </div>

          {/* Login Button */}
          <button
            onClick={handleSubmit}
            className="w-full py-4 bg-gradient-to-br from-indigo-500 to-purple-600 text-white font-semibold rounded-xl text-base cursor-pointer transition-all duration-300 hover:shadow-lg"
          >
            Login
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 my-8">
          <div className="flex-1 h-px bg-gray-200"></div>
          <span className="text-gray-400 text-sm">OR</span>
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>

        {/* Guest Button */}
        <button
          onClick={handleGuestLogin}
          className="w-full py-4 bg-white text-indigo-500 border-2 border-indigo-500 font-semibold rounded-xl text-base cursor-pointer transition-all duration-300 hover:bg-indigo-50 flex items-center justify-center gap-2"
        >
          <User size={20} />
          Continue as Guest
        </button>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        .animate-slideIn {
          animation: slideIn 0.5s ease-out;
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-in;
        }
      `}</style>
    </div>
  );
}