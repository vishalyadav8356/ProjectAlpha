import React from 'react'

const Home = () => {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_center,_#0a0015,_#050507_70%)] text-white">

      {/* HERO */}
      <section className="flex flex-col items-center justify-center text-center py-20 px-4">
        
        <h1 className="text-4xl sm:text-6xl font-bold tracking-widest drop-shadow-[0_0_20px_#7a00ff]">
          ⚔️ STREAKUP
        </h1>

        <p className="mt-4 text-gray-300 max-w-xl">
          Rise like a Shadow Monarch. Build habits. Maintain streaks. Level up your life.
        </p>

        <button className="mt-8 px-8 py-3 rounded bg-gradient-to-r from-purple-600 to-indigo-800 font-bold tracking-wide shadow-[0_0_20px_#7a00ff] hover:scale-105 transition">
          ENTER SYSTEM
        </button>
      </section>

      {/* FEATURES */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6 px-6 pb-20 max-w-6xl mx-auto">

        <div className="bg-white/5 border border-purple-500/20 p-6 rounded-xl backdrop-blur-lg shadow-[0_0_15px_rgba(122,0,255,0.3)]">
          <h3 className="text-xl font-semibold mb-2">📅 Daily Quests</h3>
          <p className="text-gray-400">
            Set your daily goals like quests and complete them to gain streak power.
          </p>
        </div>

        <div className="bg-white/5 border border-purple-500/20 p-6 rounded-xl backdrop-blur-lg shadow-[0_0_15px_rgba(122,0,255,0.3)]">
          <h3 className="text-xl font-semibold mb-2">🔥 Streak System</h3>
          <p className="text-gray-400">
            Maintain your streak. Break it, and lose power. Stay consistent to evolve.
          </p>
        </div>

        <div className="bg-white/5 border border-purple-500/20 p-6 rounded-xl backdrop-blur-lg shadow-[0_0_15px_rgba(122,0,255,0.3)]">
          <h3 className="text-xl font-semibold mb-2">📊 Level Up</h3>
          <p className="text-gray-400">
            Gain XP, unlock levels, and become the strongest version of yourself.
          </p>
        </div>

      </section>

      {/* MOTIVATION */}
      <section className="text-center px-4 pb-20">
        <h2 className="text-2xl sm:text-3xl mb-4 drop-shadow-[0_0_10px_#00e0ff]">
          🟣 “The moment you give up… is the moment you stop growing.”
        </h2>
        <p className="text-gray-400">— System Message</p>
      </section>

      {/* CTA */}
      <section className="text-center pb-20">
        <button className="px-10 py-4 rounded bg-gradient-to-r from-purple-600 to-indigo-800 font-bold shadow-[0_0_25px_#7a00ff] hover:scale-105 transition">
          START YOUR STREAK ⚡
        </button>
      </section>

    </div>

  )
}

export default Home