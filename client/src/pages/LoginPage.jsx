import { useState } from 'react';
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  PenTool,
  ArrowRight,
  Github,
} from 'lucide-react';

export default function LoginPage({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  // REAL LOGIN FUNCTION
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch(
        'http://localhost:5000/api/auth/login',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({
            email,
            password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        // Save JWT token
        localStorage.setItem('token', data.token);

        // Save user info
        localStorage.setItem(
          'user',
          JSON.stringify(data.user)
        );

        alert('Login successful!');

        // Navigate to dashboard
        onNavigate('dashboard');
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.error(error);

      alert('Something went wrong');
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex">

      {/* Left Decorative Panel */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-[#0d1525] to-[#0a0a0f]">

        {/* Background Effects */}
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl animate-pulse" />

          <div
            className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-blue-600/10 rounded-full blur-3xl animate-pulse"
            style={{ animationDelay: '1.5s' }}
          />

          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage:
                'linear-gradient(rgba(56,189,248,0.15) 1px, transparent 1px), linear-gradient(90deg, rgba(56,189,248,0.15) 1px, transparent 1px)',
              backgroundSize: '50px 50px',
            }}
          />
        </div>

        {/* Left Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">

          <div>
            <div className="flex items-center gap-2.5 mb-16">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                <PenTool className="w-5 h-5 text-white" />
              </div>

              <span className="text-xl font-bold text-cyan-400">
                SmartWriter
              </span>
            </div>

            <h2 className="text-3xl font-bold text-white mb-4">
              Welcome back to your
              <span className="block text-cyan-400">
                smart workspace
              </span>
            </h2>

            <p className="text-slate-400 leading-relaxed">
              Your AI-powered notes are waiting.
              Sign in to continue where you left off.
            </p>
          </div>

          {/* Features */}
          <div className="space-y-4">
            {[
              {
                title: 'AI Summarization',
                desc: 'Condense long notes instantly',
              },
              {
                title: 'Smart Chat',
                desc: 'Ask questions about your notes',
              },
              {
                title: 'Intelligent Search',
                desc: 'Find anything in seconds',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-cyan-500/15 border border-cyan-500/20 flex items-center justify-center flex-shrink-0">
                  <div className="w-2 h-2 rounded-full bg-cyan-400" />
                </div>

                <div>
                  <p className="text-sm font-medium text-white">
                    {item.title}
                  </p>

                  <p className="text-xs text-slate-500">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Testimonial */}
          <div className="backdrop-blur-xl bg-white/5 rounded-2xl p-5 border border-white/10">
            <p className="text-sm text-slate-300 italic mb-3">
              "SmartWriter has completely transformed how I
              take notes. The AI features are incredible."
            </p>

            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xs font-semibold">
                SC
              </div>

              <div>
                <p className="text-xs font-medium text-white">
                  Sarah Chen
                </p>

                <p className="text-xs text-slate-500">
                  Product Manager at Vercel
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Right Form */}
      <div className="flex-1 flex items-center justify-center p-6 md:p-12">

        <div className="w-full max-w-md animate-fade-in-up">

          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2.5 mb-10">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
              <PenTool className="w-5 h-5 text-white" />
            </div>

            <span className="text-xl font-bold text-cyan-400">
              SmartWriter
            </span>
          </div>

          {/* Heading */}
          <div className="mb-8">
            <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
              Sign in to your account
            </h1>

            <p className="text-slate-400">
              Welcome back! Please enter your details.
            </p>
          </div>

          {/* Social Buttons */}
          <div className="grid grid-cols-2 gap-3 mb-6">

            <button className="flex items-center justify-center gap-2 py-2.5 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-all">
              Google
            </button>

            <button className="flex items-center justify-center gap-2 py-2.5 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl text-sm text-slate-300 hover:text-white hover:bg-white/10 transition-all">
              <Github className="w-4 h-4" />
              GitHub
            </button>

          </div>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-white/10" />

            <span className="text-xs text-slate-500">
              or continue with email
            </span>

            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-4">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-1.5">
                Email
              </label>

              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />

                <input
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-2.5 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-medium text-slate-300">
                  Password
                </label>

                <button
                  type="button"
                  className="text-xs text-cyan-400 hover:text-cyan-300"
                >
                  Forgot password?
                </button>
              </div>

              <div className="relative">

                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />

                <input
                  type={
                    showPassword ? 'text' : 'password'
                  }
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-2.5 backdrop-blur-xl bg-white/5 border border-white/10 rounded-xl text-sm text-white placeholder-slate-500 outline-none focus:border-cyan-500/50 focus:ring-2 focus:ring-cyan-500/20 transition-all"
                  required
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowPassword(!showPassword)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300"
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>

              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold rounded-xl hover:opacity-90 transition-all hover:shadow-lg hover:shadow-cyan-500/25 disabled:opacity-60"
            >

              {loading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </>
              )}

            </button>

          </form>

          {/* Signup */}
          <p className="text-center text-sm text-slate-400 mt-6">
            Don&apos;t have an account?{' '}

            <button
              onClick={() => onNavigate('signup')}
              className="text-cyan-400 hover:text-cyan-300 font-medium"
            >
              Sign up for free
            </button>
          </p>

          {/* Back */}
          <button
            onClick={() => onNavigate('landing')}
            className="block text-center text-xs text-slate-600 hover:text-slate-400 mt-4 w-full"
          >
            Back to home
          </button>

        </div>
      </div>
    </div>
  );
}