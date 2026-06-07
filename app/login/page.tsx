export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0b0705] px-4 relative overflow-hidden">
      {/* Ambient warm glows */}
      <div className="absolute inset-0 bg-radial-gradient from-[#ea580c]/5 via-transparent to-transparent opacity-50 pointer-events-none" />

      <div className="relative z-10 w-full max-w-md p-8 rounded-3xl bg-[#150e0b] border border-[#ea580c]/15 shadow-2xl backdrop-blur-xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#ea580c]/10 border border-[#ea580c]/20 text-[#ea580c] text-xl font-bold mb-4">
            ☕
          </div>
          <h2 className="text-2xl font-extrabold text-white">
            Admin Login
          </h2>
          <p className="text-[#d6c6b8] text-sm mt-2">
            Sign in to manage Bunty Ki Tapree
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#d6c6b8] mb-1.5 uppercase tracking-wider">Email Address</label>
            <input
              type="email"
              placeholder="admin@buntykitapree.com"
              className="w-full px-4 py-3 bg-[#0b0705] border border-[#ea580c]/15 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-[#ea580c]/50 transition-colors text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#d6c6b8] mb-1.5 uppercase tracking-wider">Password</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-[#0b0705] border border-[#ea580c]/15 rounded-xl text-white placeholder-slate-600 focus:outline-none focus:border-[#ea580c]/50 transition-colors text-sm"
            />
          </div>

          <button
            className="w-full py-3 bg-gradient-to-r from-[#ea580c] to-[#f59e0b] hover:from-[#f97316] hover:to-[#fbbf24] text-slate-950 font-black rounded-xl transition-all shadow-lg shadow-[#ea580c]/10 hover:shadow-[#ea580c]/20 active:scale-[0.98] mt-6 cursor-pointer"
          >
            Login to Console
          </button>
        </div>

        <div className="text-center mt-6">
          <a href="/" className="text-[#d6c6b8] hover:text-[#ea580c] transition-colors text-xs font-medium">
            ← Back to Tapree Dashboard
          </a>
        </div>
      </div>
    </div>
  );
}