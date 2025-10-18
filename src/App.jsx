import React from "react";

function DefinitionModal({ isOpen, onClose }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-[#0b1220] border border-white/20 rounded-2xl max-w-md p-6 text-white text-sm">
        <h3 className="text-xl mb-3 font-semibold">Metaphor vs. Analogy</h3>
        <p className="mb-2"><strong>Metaphor:</strong> Saying one thing <em>is</em> another to show a deep connection.<br />
        Example: “The finger <em>is</em> a thought pointing at life.”</p>
        <p><strong>Analogy:</strong> Comparing two things to show how they work the same way.<br />
        Example: “A finger points to the moon like a thought points to reality.”</p>
        <button onClick={onClose} className="mt-4 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm">Close</button>
      </div>
    </div>
  );
}

function HeroMoon() {
  const [showModal, setShowModal] = React.useState(false);
  const images = [
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2400&q=80',
    'https://images.unsplash.com/photo-1688435801066-8a9b6c3b3b0c?auto=format&fit=crop&w=2400&q=80',
    'https://images.unsplash.com/photo-1698532870401-2a6f4b7d2c4b?auto=format&fit=crop&w=2400&q=80'
  ];
  const url = images[Math.floor(Math.random() * images.length)];

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${url})` }} aria-hidden="true" />
      <div className="absolute inset-0 bg-[#0b1220]/70" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-4 py-24 md:py-32 text-center">
        <h1 className="text-4xl md:text-6xl leading-tight">
          You’re by the ocean. A full moon rises over the water.
          <br className="hidden md:block" />
          <span className="text-[#a9b4ce]">You point at it with your finger.</span>
        </h1>
        <p className="mt-6 text-lg md:text-xl text-white/90">
          Your finger can point to the moon, but it can’t touch it. Thoughts are like that — they point at life,
          but they aren’t the same as <em>living</em> it. That’s the whole idea of this site.
        </p>
        <div className="mt-6 flex flex-col items-center gap-3">
          <p className="text-base md:text-lg text-white/90">
            Think of it this way:
          </p>
          <button
            onClick={() => setShowModal(true)}
            className="inline-flex flex-col items-center gap-1 text-sm md:text-base text-white/90 bg-white/10 hover:bg-white/20 px-4 py-3 rounded-xl"
          >
            <span><strong>Metaphor:</strong> The finger and moon story shows how we mistake symbols for reality.</span>
            <span><strong>Analogy:</strong> A finger points to the moon just like a thought points to an experience.</span>
            <span className="opacity-70 text-xs mt-1">(Tap to learn more)</span>
          </button>
          <p className="text-xs text-white/60 mt-2 italic">Zen saying: “Don’t mistake the finger pointing at the moon for the moon itself.”</p>
        </div>
      </div>
      <DefinitionModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}

export default function NeverUntil() {
  const [showFinger, setShowFinger] = React.useState(true);
  const fingerExamples = ["I can’t believe I failed that test.", "They don’t like me.", "I’ll never get this right."];
  const moonExamples = ["The glow of a full moon.", "A deep breath that fills my chest.", "The sound of wind in the trees."];
  const fingerText = fingerExamples[Math.floor(Math.random() * fingerExamples.length)];
  const moonText = moonExamples[Math.floor(Math.random() * moonExamples.length)];

  return (
    <div className="min-h-screen bg-[#0b1220] text-[#e6e9ef] font-sans">
      <header className="sticky top-0 z-30 bg-[#0b1220]/80 backdrop-blur border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="inline-flex items-center gap-3">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-white/10">
              <svg width="20" height="20" viewBox="0 0 96 96" aria-hidden="true">
                <rect width="96" height="96" rx="20" fill="#0b1220" />
                <circle cx="60" cy="36" r="18" fill="#e6e9ef" />
                <circle cx="66" cy="30" r="18" fill="#0b1220" />
                <rect x="18" y="52" width="12" height="26" rx="6" fill="#a9b4ce" />
                <rect x="18" y="48" width="12" height="6" rx="3" fill="#a9b4ce" />
              </svg>
            </span>
            <span className="tracking-wide">Never<span className="text-[#7dd3fc]">Until</span></span>
          </div>
        </div>
      </header>

      <main>
        <section className="relative overflow-hidden">
          <HeroMoon />
        </section>

        <section id="idea" className="mx-auto max-w-4xl px-4 py-20">
          <h2 className="text-2xl md:text-3xl mb-4">What It Means</h2>
          <p className="text-white/80 leading-relaxed">
            We spend a lot of time thinking about what’s happening—worrying, replaying, explaining.
            But when we stop and notice what’s really here—our breath, the air, a sound, a feeling—we’re no longer just pointing at life.
            We’re actually touching it.
          </p>
        </section>

        <section id="practice" className="mx-auto max-w-4xl px-4 py-20 border-t border-white/10">
          <h2 className="text-2xl md:text-3xl mb-6">Try It Yourself</h2>
          <div className="mt-8 p-5 rounded-2xl border border-white/10 backdrop-blur bg-white/5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-white/70">Interactive pointer:</p>
                <h3 className="text-lg font-medium">Finger → Moon</h3>
              </div>
              <button onClick={() => setShowFinger((s)=>!s)} className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm">
                {showFinger ? 'Show Moon' : 'Show Finger'}
              </button>
            </div>
            <div className="mt-4">
              {showFinger ? (
                <p className="text-[#a9b4ce]"><em>{fingerText}</em></p>
              ) : (
                <p className="text-white/90"><em>{moonText}</em></p>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 py-10 text-center text-sm text-white/60">
        © {new Date().getFullYear()} Sum1Solutions LLC • <a href="https://sum1solutions.com" className="underline hover:text-white">sum1solutions.com</a> • “Don’t mistake the finger for the moon.” — Zen saying
      </footer>
    </div>
  );
}
