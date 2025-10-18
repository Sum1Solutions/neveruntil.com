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

function QuestionModal({ isOpen, onClose, context, onSubmit }) {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-[#0b1220] border border-white/20 rounded-2xl w-full max-w-xl p-6 text-white text-sm">
        <h3 className="text-lg font-semibold">Ask a question</h3>
        <p className="mt-2 text-white/70">Your question will include the current practice context (finger, moon, steps, insight) so replies can be tailored.</p>
        <form className="mt-3 flex flex-col gap-3" onSubmit={onSubmit}>
          <textarea required className="w-full h-28 p-3 rounded-xl bg-white/5 border border-white/10 outline-none" placeholder="Type your question..." name="question" />
          <div className="rounded-xl bg-white/5 border border-white/10 p-3 overflow-auto max-h-40">
            <pre className="text-xs whitespace-pre-wrap break-words">{JSON.stringify(context, null, 2)}</pre>
          </div>
          <div className="flex items-center justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm">Cancel</button>
            <button type="submit" className="px-4 py-2 rounded-xl bg-white/20 hover:bg-white/30 text-sm">Send</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function HeroMoon() {
  const [showModal, setShowModal] = React.useState(false);
  // Expect a looping GIF at /public/hero.gif
  const url = '/hero.gif';

  return (
    <div className="relative">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${url})` }} aria-hidden="true" />
      <div className="absolute inset-0 bg-[#0b1220]/70" aria-hidden="true" />
      <div className="relative mx-auto max-w-5xl px-4 py-24 md:py-32 text-center">
        <h1 className="text-4xl md:text-6xl leading-tight"><em>Don’t mistake the finger pointing at the moon for the moon itself.</em></h1>
        <p className="mt-1 text-sm text-white/70">— Zen saying</p>
        <p className="mt-6 text-lg md:text-xl text-white/90">It means thoughts point at life; direct experience is life.</p>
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
          <a href="#practice" className="text-xs underline text-white/80 hover:text-white mt-1">Jump to practice ↓</a>
        </div>
      </div>
      <DefinitionModal isOpen={showModal} onClose={() => setShowModal(false)} />
    </div>
  );
}

export default function NeverUntil() {
  const [fingerIdx, setFingerIdx] = React.useState(0);
  const [moonIdx, setMoonIdx] = React.useState(0);
  const [paired, setPaired] = React.useState(true);
  const [showInsights, setShowInsights] = React.useState(true);
  const [pairIdx, setPairIdx] = React.useState(0);
  const [showQuestion, setShowQuestion] = React.useState(false);
  const [recentFinger, setRecentFinger] = React.useState([]);
  const [recentMoon, setRecentMoon] = React.useState([]);
  const [recentPairs, setRecentPairs] = React.useState([]); // stores keys of pairs
  const [category, setCategory] = React.useState('All'); // All | Craving | Social | Pain | Aging
  const [difficulty, setDifficulty] = React.useState('All'); // All | Easy | Medium | Hard
  const fingerExamples = [
    "I can’t believe I failed that test.",
    "They don’t like me.",
    "I’ll never get this right.",
    "What if this goes wrong?",
    "I should have said something different.",
    "This always happens to me.",
    "I need to figure this out right now.",
    "Why did they do that?",
    "I’m falling behind.",
    "I wish I were more confident.",
    "I can’t stop thinking about it.",
    "I mustn’t make mistakes.",
    "They probably think I’m weird.",
    "I need a plan for everything.",
    "How will I explain this?",
    "I shouldn’t feel this way.",
    "It would be better if I were different.",
    "I have to fix this immediately.",
    "This is unacceptable.",
    "I’m not doing enough.",
    "I have to be certain first.",
    "What does this mean about me?",
    "I can’t relax yet.",
    "I need to control the outcome.",
    "Why can’t I stop worrying?",
    "If only I had more time.",
    "They should understand me.",
    "I’ll feel better when this is done.",
    "I have to make the perfect choice.",
    "I’m probably making a mistake.",
    // Adult-oriented situations
    "I can’t believe how I was treated.",
    "My arthritis is killing me today.",
    "What if I can’t afford retirement?",
    "I’m worried about my parents’ health.",
    "I should be further along in my career.",
    "The mortgage is stressing me out.",
    "I’m exhausted from caregiving.",
    "What if this pain never goes away?",
    "I don’t have the energy I used to.",
    "I’m falling behind on medical bills.",
    "I hate that I need help for simple things.",
    "I’m angry about how that meeting went.",
    "I feel invisible in this conversation.",
    "I should have advocated for myself more.",
    "I miss how things used to be."
  ];
  const moonExamples = [
    "Cool air on the tip of my nose.",
    "The rise and fall of my breath in my chest.",
    "Warmth where my hands touch each other.",
    "The texture of fabric against my skin.",
    "The weight of my body on the chair.",
    "A swallow moving down my throat.",
    "The sound of a distant car passing.",
    "Light shimmering on a screen.",
    "The stretch of my back as I sit up.",
    "Saliva pooling under my tongue.",
    "The soft flicker of a shadow on the wall.",
    "Heartbeat tapping in my neck.",
    "The smell of coffee in the room.",
    "The pause after an exhale.",
    "The quiet between two sounds.",
    "A tender ache in my shoulders.",
    "The temperature of the room on my cheeks.",
    "The shape of my feet inside my shoes.",
    "The contact of fingers on keys.",
    "Tongue resting on the roof of my mouth.",
    "The way light changes as a cloud moves.",
    "A bird call from outside.",
    "The scent of soap on my hands.",
    "A yawn arriving on its own.",
    "Coolness of an inhale through my nose.",
    "Warmth spreading in my chest.",
    "The quiet hum of electronics.",
    "The exact point where my feet meet the floor.",
    "The taste lingering after a sip of water.",
    "The subtle sway of my body while sitting.",
    // Adult-oriented direct experiences
    "A steady throb around my knuckles.",
    "Warmth spreading in my palms when I rub them.",
    "The pull at the back of my knees when I stand.",
    "The gentle stretch along my neck when I tilt my head.",
    "Tenderness around my lower back as I breathe.",
    "A soft buzzing in my feet after a walk.",
    "The cool rim of the mug against my lip.",
    "The texture of the page under my fingertips.",
    "The slight tremble in my thighs as I sit down.",
    "The warmth of sunlight on the back of my hand."
  ];
  const pairExamples = [
    {
      finger: "I want coffee.",
      moon: "The smell at the rim and warmth at my lip.",
      category: 'Craving',
      difficulty: 'Easy',
      insight: "Craving shows up as a thought. The body already offers coffee as smell and warmth—touch what is here."
    },
    // Pain & aging oriented
    {
      finger: "My back hurts and I can’t stand it.",
      moon: "A band of heat in my lower back that shifts slightly with each exhale.",
      category: 'Pain',
      difficulty: 'Medium',
      insight: "‘Can’t stand it’ is a thought. Track heat/shift on exhale; suffering eases when sensation is met."
    },
    {
      finger: "This pain means I’m broken.",
      moon: "Pressure at one exact point, then a softer area around it.",
      category: 'Pain',
      difficulty: 'Hard',
      insight: "Meaning is a story. Sensation has edges and gradients—meet the exact point and the soft ring."
    },
    {
      finger: "I don’t have the energy I used to.",
      moon: "The weight of my body supported by the chair and the temperature on my cheeks.",
      category: 'Aging',
      difficulty: 'Easy',
      insight: "Support and temperature are here now. Let the body name supports before the mind compares."
    },
    {
      finger: "I’m afraid of losing independence.",
      moon: "The rhythm of breath at my nostrils and the feeling of my feet in my shoes.",
      category: 'Aging',
      difficulty: 'Medium',
      insight: "Fear projects ahead. Rhythm and contact are present; begin with two anchors."
    },
    {
      finger: "I need coffee to feel okay.",
      moon: "Saliva gathering under my tongue; breath moving in my chest.",
      category: 'Craving',
      difficulty: 'Easy',
      insight: "Needing is a story. Sensations show what is true now—saliva, breath, warmth."
    },
    {
      finger: "I can’t focus without a coffee.",
      moon: "Weight of my body on the chair and the contact of feet with the floor.",
      category: 'Craving',
      difficulty: 'Medium',
      insight: "Grounding contact widens attention. The mind says ‘can’t’; the body shows support."
    },
    {
      finger: "If I don’t get coffee soon I’ll crash.",
      moon: "Cool air at the tip of my nose and the rise/fall of my belly.",
      category: 'Craving',
      difficulty: 'Medium',
      insight: "Forecasts are thoughts. Meet two reliable sensations and watch urgency soften."
    },
    {
      finger: "Coffee will fix how I feel.",
      moon: "A knot in my stomach that eases a little on the exhale.",
      category: 'Craving',
      difficulty: 'Hard',
      insight: "Notice the fixer-story. Feel the knot itself; relief begins with contact, not fixing."
    },
    {
      finger: "I want to do something I know I shouldn't.",
      moon: "Tingling in my hands and a pull in my belly that rises and falls.",
      category: 'Craving',
      difficulty: 'Medium',
      insight: "Notice urge-energy in hands/belly. Meet the energy; name it. Choices get clearer from contact."
    },
    {
      finger: "They don’t like me.",
      moon: "A warm ache in the center of my chest, pulsing and softening as I breathe.",
      category: 'Social',
      difficulty: 'Medium',
      insight: "Rejection is a story the mind tells; the body shows an ache. Meet the ache for one breath."
    },
    {
      finger: "I was excluded and it hurts.",
      moon: "Pressure in my throat and moisture gathering in my eyes.",
      category: 'Social',
      difficulty: 'Medium',
      insight: "Let the body say how it is. Pressure and moisture are real; the storyline can wait."
    },
    {
      finger: "My heart is breaking.",
      moon: "A tight band across my chest that loosens a little on the exhale.",
      category: 'Social',
      difficulty: 'Hard',
      insight: "Grief waves. Feel one wave at the shoreline of the chest."
    },
    {
      finger: "I feel ashamed.",
      moon: "Heat in my cheeks and a downward pull in my belly.",
      category: 'Social',
      difficulty: 'Hard',
      insight: "Shame contracts the body. Name heat and pull; let the breath widen the space a touch."
    },
    {
      finger: "I’m furious about what happened.",
      moon: "Buzzing in my hands and jaw, energy that rises and falls.",
      category: 'Social',
      difficulty: 'Hard',
      insight: "Anger is energy. Track the buzzing and its edges; you don’t have to act inside the surge."
    },
    {
      finger: "I feel unsafe right now.",
      moon: "The points of contact where my feet meet the floor and my back meets the chair.",
      category: 'Social',
      difficulty: 'Easy',
      insight: "Safety can begin with contact. Find two points of support and stay with them."
    },
    {
      finger: "I miss them so much.",
      moon: "A hollow space behind the sternum that fills and empties with each breath.",
      category: 'Social',
      difficulty: 'Medium',
      insight: "Missing is love in motion. Feel the hollow moving with the breath."
    },
    { finger: "I can’t believe how I was treated.", moon: "Tightness in my chest and warmth of my breath on the exhale." },
    { finger: "My arthritis is killing me today.", moon: "A steady throb around my knuckles, rising and fading." },
    { finger: "What if this pain never goes away?", moon: "The exact edges of sensation in my knee right now." },
    { finger: "I should be further along by now.", moon: "The feeling of my feet on the floor—pressure, temperature, contact." },
    { finger: "I’m exhausted from caregiving.", moon: "The weight of my body in the chair and the ease of one slow breath." },
    { finger: "I’m worried about my parents’ health.", moon: "Cool air on the tip of my nose as I inhale." },
    { finger: "I should have advocated for myself more.", moon: "The sensation of my tongue resting on the roof of my mouth." },
    { finger: "I miss how things used to be.", moon: "The warmth of sunlight on the back of my hand." },
    { finger: "The mortgage is stressing me out.", moon: "The texture of fabric against my skin—rough, smooth, soft." },
    { finger: "I feel invisible in this conversation.", moon: "The vibration of my phone on the desk, faint and brief." },
    { finger: "I’m angry about how that meeting went.", moon: "The temperature of the room on my cheeks." }
  ];

  // Filter active pairs by category/difficulty when paired mode is on, then order by difficulty Easy→Medium→Hard
  const activePairs = React.useMemo(() => {
    const filtered = pairExamples.filter(p =>
      (category === 'All' || p.category === category) &&
      (difficulty === 'All' || p.difficulty === difficulty)
    );
    const order = { Easy: 0, Medium: 1, Hard: 2 };
    return filtered.sort((a,b) => (order[a.difficulty] ?? 3) - (order[b.difficulty] ?? 3));
  }, [pairExamples, category, difficulty]);

  const fingerText = paired
    ? (activePairs.length ? activePairs[pairIdx % activePairs.length].finger : '')
    : fingerExamples[fingerIdx % fingerExamples.length];
  const moonText = paired
    ? (activePairs.length ? activePairs[pairIdx % activePairs.length].moon : '')
    : moonExamples[moonIdx % moonExamples.length];

  const insightText = React.useMemo(() => {
    if (!paired) return "Thoughts point; sensations touch. Notice the craving/control in the thought, and the simple contact in the body.";
    const p = (activePairs.length ? activePairs[pairIdx % activePairs.length] : undefined);
    return p.insight || "Suffering is the urge in the thought; relief begins by feeling what’s actually here now.";
  }, [paired, pairIdx, activePairs]);

  const step1Example = paired ? fingerText : "Name the thought or craving you notice.";
  const step2Example = paired
    ? `This is a thought (finger), not the experience itself (moon). ${insightText}`
    : "Recognize: thoughts point; experience touches."
  const step3Example = paired
    ? `${moonText} If gratitude or compassion arises, include it.`
    : "Choose one sensation now (contact, temperature, pressure, sound). If gratitude or compassion arises, include it.";

  const qaContext = {
    paired,
    finger: fingerText,
    moon: moonText,
    steps: [step1Example, step2Example, step3Example],
    insight: insightText,
  };

  function handleAskSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = {
      question: new FormData(form).get('question'),
      context: qaContext,
    };
    console.log('QA payload (to send via CF AI Gateway later):', data);
    setShowQuestion(false);
    form.reset();
  }

  function pickNovelIndex(length, recent) {
    const maxAttempts = 20;
    let attempt = 0;
    let idx = Math.floor(Math.random() * length);
    while (recent.includes(idx) && attempt < maxAttempts) {
      idx = Math.floor(Math.random() * length);
      attempt++;
    }
    return idx;
  }

  React.useEffect(() => {
    // Randomize initial selections on mount, avoiding immediate repeats
    setFingerIdx(0);
    setMoonIdx(0);
    setPairIdx(0);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // When filters change while paired is on, restart the sequence at the beginning
  React.useEffect(() => {
    if (paired) setPairIdx(0);
  }, [paired, category, difficulty]);

  function showNewPair() {
    if (paired) {
      if (!activePairs.length) return;
      setPairIdx((i) => (i + 1) % activePairs.length);
    } else {
      const fIdx = pickNovelIndex(fingerExamples.length, recentFinger);
      const mIdx = pickNovelIndex(moonExamples.length, recentMoon);
      setFingerIdx(fIdx);
      setMoonIdx(mIdx);
      setRecentFinger((prev) => {
        const next = [...prev, fIdx];
        if (next.length > 10) next.shift();
        return next;
      });
      setRecentMoon((prev) => {
        const next = [...prev, mIdx];
        if (next.length > 10) next.shift();
        return next;
      });
    }
  }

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

        <section id="practice" className="mx-auto max-w-5xl px-4 py-20 border-t border-white/10">
          <h2 className="text-2xl md:text-3xl mb-2">Try It Yourself</h2>
          <p className="text-white/70 text-sm">Suffering is the finger pointing at pain. Pain is a sensation right now. Practice noticing the difference: see the thought, then feel what’s here.</p>
          <div className="mt-4 flex items-center gap-3 flex-wrap">
            <label className="inline-flex items-center gap-2 text-sm text-white/80">
              <input type="checkbox" checked={paired} onChange={(e)=>setPaired(e.target.checked)} className="accent-[#7dd3fc]" />
              Correlated pairs (thought → matching sensation)
            </label>
            <label className="inline-flex items-center gap-2 text-sm text-white/80">
              <input type="checkbox" checked={showInsights} onChange={(e)=>setShowInsights(e.target.checked)} className="accent-[#7dd3fc]" />
              Show insights
            </label>
            <div className="inline-flex items-center gap-2 text-sm text-white/80">
              <span>Category</span>
              <select value={category} onChange={(e)=>setCategory(e.target.value)} className="bg-white/5 border border-white/10 rounded-lg px-2 py-1">
                <option>All</option>
                <option>Craving</option>
                <option>Social</option>
                <option>Pain</option>
                <option>Aging</option>
              </select>
            </div>
            <div className="inline-flex items-center gap-2 text-sm text-white/80">
              <span>Difficulty</span>
              <select value={difficulty} onChange={(e)=>setDifficulty(e.target.value)} className="bg-white/5 border border-white/10 rounded-lg px-2 py-1">
                <option>All</option>
                <option>Easy</option>
                <option>Medium</option>
                <option>Hard</option>
              </select>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-5 rounded-2xl border border-white/10 backdrop-blur bg-white/5">
              <h3 className="text-lg font-medium">Finger (Thought)</h3>
              <p className="mt-3 text-[#a9b4ce]"><em>{fingerText}</em></p>
            </div>
            <div className="p-5 rounded-2xl border border-white/10 backdrop-blur bg-white/5">
              <h3 className="text-lg font-medium">Moon (Direct Experience)</h3>
              <p className="mt-3 text-white/90"><em>{moonText}</em></p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-4 rounded-xl border border-white/10 bg-white/5">
              <div className="text-xs uppercase tracking-wide text-white/60">Step 1</div>
              <div className="mt-1 text-sm font-medium">See the finger</div>
              <p className="mt-1 text-sm text-white/80">{step1Example}</p>
            </div>
            <div className="p-4 rounded-xl border border-white/10 bg-white/5">
              <div className="text-xs uppercase tracking-wide text-white/60">Step 2</div>
              <div className="mt-1 text-sm font-medium">Recognize finger, not moon</div>
              <p className="mt-1 text-sm text-white/80">{step2Example}</p>
            </div>
            <div className="p-4 rounded-xl border border-white/10 bg-white/5">
              <div className="text-xs uppercase tracking-wide text-white/60">Step 3</div>
              <div className="mt-1 text-sm font-medium">Feel the moon</div>
              <p className="mt-1 text-sm text-white/80">{step3Example}</p>
            </div>
          </div>
          <div className="mt-4 flex items-center justify-center">
            <button onClick={showNewPair} className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm">
              New Examples
            </button>
            <button onClick={() => setShowQuestion(true)} className="ml-2 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-sm">
              Ask a question
            </button>
          </div>
          {showInsights && (
            <div className="mt-4 p-4 rounded-xl border border-white/10 bg-white/5 text-sm text-white/80">
              <p><strong>Insight:</strong> {insightText}</p>
            </div>
          )}
          <QuestionModal isOpen={showQuestion} onClose={() => setShowQuestion(false)} context={qaContext} onSubmit={handleAskSubmit} />
        </section>
      </main>

      <footer className="border-t border-white/10 py-10 text-center text-sm text-white/60">
        © {new Date().getFullYear()} Sum1Solutions LLC • <a href="https://sum1solutions.com" className="underline hover:text-white">sum1solutions.com</a> • “Don’t mistake the finger for the moon.” — Zen saying
      </footer>
    </div>
  );
}
