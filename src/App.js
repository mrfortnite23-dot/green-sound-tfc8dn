import { useState, useEffect } from "react";

const STORAGE_KEY = "glowup_tracker_v4";

const SCHEDULE = {
  morning: [
    { id: "wake", label: "Wake up 7am", category: "habit" },
    { id: "wash_face", label: "Wash face (acne cleanser)", category: "skin" },
    {
      id: "brush_teeth",
      label: "Brush teeth + mouthwash",
      category: "hygiene",
    },
    { id: "nails_check", label: "No nail biting check-in", category: "habit" },
  ],
  afternoon: [
    {
      id: "ball",
      label: "🏀 Basketball (aim for 5x/week)",
      category: "fitness",
    },
    { id: "water", label: "Drink water (2–3L today)", category: "diet" },
  ],
  evening: [
    {
      id: "skincare",
      label: "Skincare routine (cleanser + benzoyl peroxide)",
      category: "skin",
    },
    {
      id: "hygiene_night",
      label: "Shower + full hygiene",
      category: "hygiene",
    },
    { id: "teeth_night", label: "Brush teeth + floss", category: "hygiene" },
    {
      id: "stretch",
      label: "Stretch / light mobility (10 min)",
      category: "fitness",
    },
    {
      id: "reflect",
      label: "1 min reflection — what went well?",
      category: "habit",
    },
  ],
};

const FOOD_DB = {
  protein: [
    { id: "f_eggs2", name: "2 Eggs", cal: 140, protein: 12, carbs: 1, fat: 10 },
    { id: "f_eggs4", name: "4 Eggs", cal: 280, protein: 24, carbs: 2, fat: 20 },
    {
      id: "f_chicken150",
      name: "Chicken Breast (150g)",
      cal: 165,
      protein: 31,
      carbs: 0,
      fat: 4,
    },
    {
      id: "f_chicken200",
      name: "Chicken Breast (200g)",
      cal: 220,
      protein: 41,
      carbs: 0,
      fat: 5,
    },
    {
      id: "f_tuna",
      name: "Canned Tuna (1 can)",
      cal: 120,
      protein: 26,
      carbs: 0,
      fat: 1,
    },
    {
      id: "f_salmon",
      name: "Salmon (150g)",
      cal: 250,
      protein: 34,
      carbs: 0,
      fat: 13,
    },
    {
      id: "f_greek_yogurt",
      name: "Greek Yogurt (1 cup)",
      cal: 130,
      protein: 17,
      carbs: 9,
      fat: 0,
    },
    {
      id: "f_protein_shake",
      name: "Protein Shake",
      cal: 150,
      protein: 25,
      carbs: 5,
      fat: 3,
    },
    {
      id: "f_cottage",
      name: "Cottage Cheese (1 cup)",
      cal: 180,
      protein: 25,
      carbs: 7,
      fat: 5,
    },
    {
      id: "f_turkey",
      name: "Turkey Breast (150g)",
      cal: 160,
      protein: 30,
      carbs: 0,
      fat: 3,
    },
  ],
  carbs: [
    {
      id: "f_oats",
      name: "Oats (1 cup cooked)",
      cal: 150,
      protein: 5,
      carbs: 27,
      fat: 3,
    },
    {
      id: "f_rice",
      name: "White Rice (1 cup)",
      cal: 200,
      protein: 4,
      carbs: 44,
      fat: 0,
    },
    {
      id: "f_brown_rice",
      name: "Brown Rice (1 cup)",
      cal: 215,
      protein: 5,
      carbs: 45,
      fat: 2,
    },
    {
      id: "f_sweet_potato",
      name: "Sweet Potato (medium)",
      cal: 103,
      protein: 2,
      carbs: 24,
      fat: 0,
    },
    {
      id: "f_bread",
      name: "Whole Wheat Bread (2 slices)",
      cal: 160,
      protein: 7,
      carbs: 30,
      fat: 2,
    },
    { id: "f_banana", name: "Banana", cal: 105, protein: 1, carbs: 27, fat: 0 },
    { id: "f_apple", name: "Apple", cal: 80, protein: 0, carbs: 21, fat: 0 },
    {
      id: "f_pasta",
      name: "Pasta (1 cup cooked)",
      cal: 220,
      protein: 8,
      carbs: 43,
      fat: 1,
    },
  ],
  veggies: [
    {
      id: "f_broccoli",
      name: "Broccoli (1 cup)",
      cal: 55,
      protein: 4,
      carbs: 11,
      fat: 1,
    },
    {
      id: "f_spinach",
      name: "Spinach (1 cup)",
      cal: 7,
      protein: 1,
      carbs: 1,
      fat: 0,
    },
    {
      id: "f_mixed_veg",
      name: "Mixed Veggies (1 cup)",
      cal: 60,
      protein: 3,
      carbs: 12,
      fat: 0,
    },
    {
      id: "f_salad",
      name: "Side Salad",
      cal: 40,
      protein: 2,
      carbs: 7,
      fat: 1,
    },
  ],
  extras: [
    {
      id: "f_olive_oil",
      name: "Olive Oil (1 tbsp)",
      cal: 120,
      protein: 0,
      carbs: 0,
      fat: 14,
    },
    {
      id: "f_peanut_butter",
      name: "Peanut Butter (2 tbsp)",
      cal: 190,
      protein: 8,
      carbs: 6,
      fat: 16,
    },
    {
      id: "f_milk",
      name: "Milk (1 cup)",
      cal: 120,
      protein: 8,
      carbs: 12,
      fat: 5,
    },
    {
      id: "f_cheese",
      name: "Cheese (1 slice)",
      cal: 80,
      protein: 5,
      carbs: 0,
      fat: 6,
    },
    {
      id: "f_almonds",
      name: "Almonds (1 oz)",
      cal: 164,
      protein: 6,
      carbs: 6,
      fat: 14,
    },
  ],
};

const GOALS_LIST = [
  {
    id: "doctor_phimosis",
    label: "Book urology appointment (phimosis)",
    urgent: true,
  },
  {
    id: "doctor_acne",
    label: "Book dermatologist (acne + gynecomastia check)",
    urgent: true,
  },
  { id: "dentist", label: "Book orthodontist consult (teeth)", urgent: false },
  { id: "keloid", label: "Research keloid treatment options", urgent: false },
];

const CHANNELS = [
  {
    id: "hondro",
    name: "HondroTheGreat",
    handle: "@HondroTheGreat",
    platform: "YouTube + TikTok",
    niche: "Horror Gaming · FNAF Fan Games · Skits · Gaming Clips",
    color: "#ef4444",
    icon: "🎮",
    dailyTasks: [
      { id: "h_record", label: "Record gameplay / skit footage" },
      { id: "h_edit", label: "Edit video or clip" },
      { id: "h_post_yt", label: "Post / schedule YouTube video" },
      { id: "h_clip_tiktok", label: "Cut & post TikTok clip" },
      { id: "h_engage", label: "Reply to comments (10 min)" },
      { id: "h_plan", label: "Plan next video idea" },
    ],
    ideas: [
      "Play the scariest FNAF fan game you've never tried — first reaction, no editing cuts",
      '"I played every FNAF fan game in 24 hours" marathon video',
      "Ranking every FNAF fan game you've played tier list",
      "Horror game skit: you're the night guard and things go wrong IRL",
      '"Games that traumatized me as a kid" — mix of horror + nostalgia',
      "Playing a FNAF fan game blindfolded (with a friend guiding you)",
      "Reacting to your own old videos — cringe compilation",
      '"I let my followers choose the scariest game I play"',
      "Speed run a FNAF fan game — try to beat a record",
      "Commentary-only gameplay: roasting the game's lore while playing",
      "Collab with another small horror gaming channel",
      '"Games that are so bad they\'re scary" — hidden gems',
    ],
  },
  {
    id: "aiden",
    name: "theaidensanchez",
    handle: "@theaidensanchez",
    platform: "YouTube",
    niche:
      "Personal Brand · Vlogs · Cinematic · Short Films · Reviews · Interviews · Sponsorships",
    color: "#4a9eff",
    icon: "🎥",
    dailyTasks: [
      { id: "a_film", label: "Film vlog / cinematic footage" },
      { id: "a_edit", label: "Edit video / color grade" },
      { id: "a_post", label: "Post / schedule video" },
      { id: "a_story", label: "Post to Stories / Community tab" },
      { id: "a_engage", label: "Engage with comments & audience" },
      { id: "a_outreach", label: "Reach out for collab or sponsorship" },
    ],
    ideas: [
      '"Day in my life" — but actually cinematic, not just a vlog',
      "Short film: write a 5-min story you've had in your head — shoot it with your phone",
      '"Honest review of my own life" — self-reflection video, vulnerable and real',
      "Interview someone in your city with an interesting story (not famous, just real)",
      '"I tried to live like [creator you admire] for a week"',
      "Cinematic basketball video — make your morning runs look like an ESPN feature",
      '"Things I wish I knew at [your age - 2]" — advice video with b-roll',
      "Mini-documentary: film your own glow-up journey over 30 days",
      "Review a movie nobody talks about anymore — give it a second life",
      '"A day with no phone" — document it cinematically with a camera',
      "Behind-the-scenes of running all your channels",
      "Sponsor pitch video: make a mock ad for a brand you actually use",
    ],
  },
  {
    id: "live",
    name: "HondroTheGreat Live",
    handle: "@HondroTheGreatLive",
    platform: "YouTube Live / Streaming",
    niche: "Live Horror Gaming · FNAF · Live Reactions · Stream Highlights",
    color: "#f97316",
    icon: "📡",
    dailyTasks: [
      { id: "l_setup", label: "Set up stream / test audio + cam" },
      {
        id: "l_announce",
        label: "Post stream announcement (Community / socials)",
      },
      { id: "l_stream", label: "Go live" },
      { id: "l_clips", label: "Clip the best moments post-stream" },
      { id: "l_highlights", label: "Upload highlight video from stream" },
      { id: "l_schedule", label: "Plan next stream date/game" },
    ],
    ideas: [
      '"Horror game marathon" 4-hour stream — try to beat 5 games in one sitting',
      '"Viewer picks the game" — community votes before going live',
      "Late-night horror stream (start at midnight for the vibe)",
      "Play a FNAF fan game with a viewer on call reacting live",
      '"Don\'t scream challenge" — forfeit every time you react',
      "First playthrough of a game chat has been begging you to play",
      '"Blindfolded horror" stream — chat guides you through',
      "React live to FNAF fan game trailers / new releases",
      "Sub-only game night: play a multiplayer game with subscribers",
      "Speed run attempt live — let chat witness the failure and success",
    ],
  },
  {
    id: "tortos",
    name: "Four Tortos",
    handle: "@FourTortos",
    platform: "YouTube",
    niche: "Squad Content · Challenges · AMP/4Fun/Airrack Style · High Energy",
    color: "#10b981",
    icon: "👥",
    dailyTasks: [
      { id: "t_plan", label: "Plan / pitch video idea to the squad" },
      { id: "t_coordinate", label: "Coordinate filming day with everyone" },
      { id: "t_film", label: "Film squad video / challenge" },
      { id: "t_edit", label: "Edit the video" },
      { id: "t_post", label: "Post / schedule video" },
      { id: "t_promote", label: "Cross-promote on each person's socials" },
    ],
    ideas: [
      '"Last to stop [activity] wins $50" — classic but works every time',
      "Extreme hide and seek in a big location (mall, park, school)",
      '"We tried to survive on $20 for 24 hours" — goes wrong obviously',
      "Squad cooking competition — worst cook has to eat everyone's dish",
      '"Switching lives for a day" — each person does the other\'s daily routine',
      "Squad sports tournament — basketball, ping pong, anything competitive",
      '"Blindfolded makeovers" — you do each other\'s outfits and haircuts',
      "Road trip with no destination — drive until you find something interesting",
      '"We only spoke in [accent/language] for 24 hours in public"',
      "Every man for himself scavenger hunt across your city",
      '"4 people, 1 AirBnB, 48 hours" — just document what happens',
      "Prank war video — escalating pranks across multiple days",
    ],
  },
];

const PRODUCTION_MILESTONES = [
  {
    id: "pm_name",
    label: "Come up with a production company name",
    phase: "🌱 Foundation",
  },
  {
    id: "pm_niche",
    label:
      "Define what the company does (video production? creator management? both?)",
    phase: "🌱 Foundation",
  },
  {
    id: "pm_llc",
    label: "Research how to register an LLC in your state",
    phase: "🌱 Foundation",
  },
  {
    id: "pm_brand",
    label: "Create a logo / basic brand identity",
    phase: "🎨 Branding",
  },
  {
    id: "pm_social",
    label: "Secure social media handles for the company",
    phase: "🎨 Branding",
  },
  { id: "pm_email", label: "Set up a business email", phase: "🎨 Branding" },
  {
    id: "pm_portfolio",
    label: "Build a basic portfolio / website",
    phase: "🚀 Launch",
  },
  {
    id: "pm_first_client",
    label: "Land first client or collab",
    phase: "🚀 Launch",
  },
  {
    id: "pm_contract",
    label: "Have a basic contract template ready",
    phase: "🚀 Launch",
  },
  {
    id: "pm_revenue",
    label: "Make first $100 from the company",
    phase: "💰 Revenue",
  },
];

const COMPANY_IDEAS = [
  "Produce music videos for local/indie artists in your city",
  "Offer short-form content editing packages for small businesses on TikTok/Reels",
  "Create a YouTube channel management service for creators who can't edit",
  "Shoot cinematic brand promos for local restaurants or clothing brands",
  "Produce a mini-documentary series about people in your city",
  "Build a talent roster — sign your squad and manage Four Tortos as a packaged deal",
  "Offer event coverage (birthday parties, local events) as entry-level revenue",
  "Create a behind-the-scenes YouTube series documenting building the company",
  "Partner with a local music artist to do their entire digital presence",
  "Pitch your production company to small YouTubers who need editors + strategy",
];

const CONTENT_SCHEDULE = [
  {
    day: "Mon",
    channel: "HondroTheGreat",
    type: "Record gameplay",
    color: "#ef4444",
  },
  {
    day: "Tue",
    channel: "HondroTheGreat",
    type: "Edit + Post YT + TikTok clips",
    color: "#ef4444",
  },
  {
    day: "Wed",
    channel: "theaidensanchez",
    type: "Film vlog / cinematic content",
    color: "#4a9eff",
  },
  {
    day: "Thu",
    channel: "theaidensanchez",
    type: "Edit + Post",
    color: "#4a9eff",
  },
  {
    day: "Fri",
    channel: "Four Tortos",
    type: "Squad filming day",
    color: "#10b981",
  },
  {
    day: "Sat",
    channel: "HondroTheGreat Live",
    type: "Go live + clip highlights",
    color: "#f97316",
  },
  {
    day: "Sun",
    channel: "All",
    type: "Plan next week + Four Tortos edit",
    color: "#8b5cf6",
  },
];

const CATEGORY_COLORS = {
  habit: "#f59e0b",
  skin: "#10b981",
  hygiene: "#3b82f6",
  diet: "#f97316",
  fitness: "#ef4444",
  medical: "#8b5cf6",
};
const CAL_TARGET = 2000;
const PROTEIN_TARGET = 150;

function getTodayKey() {
  return new Date().toISOString().split("T")[0];
}
function getWeekDays() {
  const days = [];
  const today = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    days.push(d.toISOString().split("T")[0]);
  }
  return days;
}

function IdeaGenerator({ channel, companyIdeas }) {
  const [idea, setIdea] = useState(null);
  const [animating, setAnimating] = useState(false);
  const ideas = companyIdeas || channel.ideas;

  function generate() {
    setAnimating(true);
    setTimeout(() => {
      const pool = ideas.filter((i) => i !== idea);
      setIdea(pool[Math.floor(Math.random() * pool.length)]);
      setAnimating(false);
    }, 300);
  }

  return (
    <div
      style={{
        background: "#0d0d1a",
        border: `1px solid ${channel ? channel.color + "40" : "#3a1a5f"}`,
        borderRadius: 12,
        padding: 16,
        marginTop: 20,
      }}
    >
      <div
        style={{
          fontSize: 11,
          color: channel ? channel.color : "#8b5cf6",
          letterSpacing: 3,
          marginBottom: 10,
          textTransform: "uppercase",
        }}
      >
        💡 {companyIdeas ? "Company" : channel.name} Idea Generator
      </div>
      {idea ? (
        <div
          style={{
            fontSize: 14,
            color: "#e0e0e0",
            lineHeight: 1.6,
            padding: "12px 14px",
            background: "#111120",
            borderRadius: 8,
            marginBottom: 12,
            opacity: animating ? 0 : 1,
            transition: "opacity 0.3s",
            borderLeft: `3px solid ${channel ? channel.color : "#8b5cf6"}`,
          }}
        >
          {idea}
        </div>
      ) : (
        <div
          style={{
            fontSize: 13,
            color: "#555",
            marginBottom: 12,
            fontStyle: "italic",
          }}
        >
          Tap the button to get a video idea ↓
        </div>
      )}
      <button
        onClick={generate}
        style={{
          width: "100%",
          padding: "11px",
          background: channel ? channel.color + "22" : "#1a0d2e",
          border: `1px solid ${channel ? channel.color + "60" : "#8b5cf660"}`,
          borderRadius: 8,
          color: channel ? channel.color : "#8b5cf6",
          fontSize: 13,
          cursor: "pointer",
          fontFamily: "inherit",
          fontWeight: "bold",
        }}
      >
        {idea ? "🎲 Generate another idea" : "🎲 Generate idea"}
      </button>
    </div>
  );
}

export default function GlowUpTracker() {
  const [data, setData] = useState({});
  const [tab, setTab] = useState("today");
  const [foodTab, setFoodTab] = useState("protein");
  const [showAddFood, setShowAddFood] = useState(false);
  const [customFood, setCustomFood] = useState({
    name: "",
    cal: "",
    protein: "",
  });
  const [workSection, setWorkSection] = useState("hondro");
  const [newTask, setNewTask] = useState("");
  const [addingTaskTo, setAddingTaskTo] = useState(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) setData(JSON.parse(saved));
    } catch {}
  }, []);

  function save(nd) {
    setData(nd);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nd));
    } catch {}
  }
  function toggle(id) {
    const t = getTodayKey();
    const dd = data[t] || {};
    save({ ...data, [t]: { ...dd, [id]: !dd[id] } });
  }
  function toggleGoal(id) {
    const g = data._goals || {};
    save({ ...data, _goals: { ...g, [id]: !g[id] } });
  }
  function toggleMilestone(id) {
    const m = data._milestones || {};
    save({ ...data, _milestones: { ...m, [id]: !m[id] } });
  }
  function toggleFood(food) {
    const t = getTodayKey();
    const dd = data[t] || {};
    const eaten = dd._eaten || {};
    save({
      ...data,
      [t]: {
        ...dd,
        _eaten: { ...eaten, [food.id]: eaten[food.id] ? null : food },
      },
    });
  }
  function addCustomFood() {
    if (!customFood.name || !customFood.cal) return;
    const food = {
      id: "custom_" + Date.now(),
      name: customFood.name,
      cal: parseInt(customFood.cal) || 0,
      protein: parseInt(customFood.protein) || 0,
      carbs: 0,
      fat: 0,
    };
    toggleFood(food);
    setCustomFood({ name: "", cal: "", protein: "" });
    setShowAddFood(false);
  }
  function addCustomTask(chId) {
    if (!newTask.trim()) return;
    const t = getTodayKey();
    const dd = data[t] || {};
    const ct = dd._customTasks || {};
    const chT = ct[chId] || [];
    const tid = "ct_" + Date.now();
    save({
      ...data,
      [t]: {
        ...dd,
        _customTasks: {
          ...ct,
          [chId]: [...chT, { id: tid, label: newTask.trim() }],
        },
      },
    });
    setNewTask("");
    setAddingTaskTo(null);
  }
  function removeCustomTask(chId, tid) {
    const t = getTodayKey();
    const dd = data[t] || {};
    const ct = dd._customTasks || {};
    save({
      ...data,
      [t]: {
        ...dd,
        _customTasks: {
          ...ct,
          [chId]: (ct[chId] || []).filter((x) => x.id !== tid),
        },
      },
    });
  }

  const today = getTodayKey();
  const todayData = data[today] || {};
  const goalData = data._goals || {};
  const milestoneData = data._milestones || {};
  const eaten = todayData._eaten || {};
  const eatenFoods = Object.values(eaten).filter(Boolean);
  const totalCal = eatenFoods.reduce((s, f) => s + (f.cal || 0), 0);
  const totalProtein = eatenFoods.reduce((s, f) => s + (f.protein || 0), 0);
  const calPct = Math.min(100, Math.round((totalCal / CAL_TARGET) * 100));
  const proteinPct = Math.min(
    100,
    Math.round((totalProtein / PROTEIN_TARGET) * 100)
  );
  const allItems = [
    ...SCHEDULE.morning,
    ...SCHEDULE.afternoon,
    ...SCHEDULE.evening,
  ];
  const completedToday = allItems.filter((i) => todayData[i.id]).length;
  const totalItems = allItems.length;
  const pct = Math.round((completedToday / totalItems) * 100);
  const weekDays = getWeekDays();
  const ballDays = weekDays.filter((d) => (data[d] || {})["ball"]).length;
  const completedMilestones = PRODUCTION_MILESTONES.filter(
    (m) => milestoneData[m.id]
  ).length;

  const S = {
    sectionLabel: {
      fontSize: 11,
      color: "#888",
      letterSpacing: 3,
      marginBottom: 10,
      textTransform: "uppercase",
    },
    checkCircle: (done) => ({
      width: 20,
      height: 20,
      borderRadius: "50%",
      border: `2px solid ${done ? "#10b981" : "#333"}`,
      background: done ? "#10b981" : "transparent",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      fontSize: 11,
      color: "#fff",
    }),
    checkBox: (done) => ({
      width: 20,
      height: 20,
      borderRadius: 4,
      border: `2px solid ${done ? "#10b981" : "#444"}`,
      background: done ? "#10b981" : "transparent",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      fontSize: 11,
      color: "#fff",
    }),
  };

  const workNav = [
    { id: "hondro", label: "🎮 Hondro" },
    { id: "aiden", label: "🎥 Aiden" },
    { id: "live", label: "📡 Live" },
    { id: "tortos", label: "👥 Tortos" },
    { id: "schedule", label: "📅 Sched" },
    { id: "company", label: "🏢 Co." },
  ];

  const activeChannel = CHANNELS.find((c) => c.id === workSection);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#0a0a0f",
        color: "#f0f0f0",
        fontFamily: "'DM Mono','Courier New',monospace",
        paddingBottom: 80,
      }}
    >
      {/* HEADER */}
      <div
        style={{
          background: "linear-gradient(135deg,#1a1a2e,#16213e,#0f3460)",
          padding: "28px 20px 20px",
          borderBottom: "1px solid #1e3a5f",
        }}
      >
        <div
          style={{
            fontSize: 11,
            color: "#4a9eff",
            letterSpacing: 4,
            marginBottom: 6,
            textTransform: "uppercase",
          }}
        >
          glow up protocol
        </div>
        <div style={{ fontSize: 26, fontWeight: "bold", letterSpacing: -1 }}>
          Daily Tracker
        </div>
        <div style={{ fontSize: 12, color: "#888", marginTop: 4 }}>
          {new Date().toLocaleDateString("en-US", {
            weekday: "long",
            month: "long",
            day: "numeric",
          })}
        </div>
        <div style={{ marginTop: 16 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontSize: 11,
              color: "#aaa",
              marginBottom: 6,
            }}
          >
            <span>TODAY'S PROGRESS</span>
            <span style={{ color: pct === 100 ? "#10b981" : "#4a9eff" }}>
              {completedToday}/{totalItems} — {pct}%
            </span>
          </div>
          <div
            style={{
              height: 6,
              background: "#1e2a3a",
              borderRadius: 3,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                height: "100%",
                width: `${pct}%`,
                background:
                  pct === 100
                    ? "linear-gradient(90deg,#10b981,#34d399)"
                    : "linear-gradient(90deg,#4a9eff,#0f3460)",
                borderRadius: 3,
                transition: "width 0.4s",
              }}
            />
          </div>
        </div>
        <div
          style={{ display: "flex", gap: 8, marginTop: 12, flexWrap: "wrap" }}
        >
          {[
            {
              icon: "🏀",
              text: `${ballDays}/5 week`,
              color: ballDays >= 5 ? "#10b981" : "#f59e0b",
            },
            {
              icon: "🔥",
              text: `${totalCal}/${CAL_TARGET}cal`,
              color: calPct >= 100 ? "#10b981" : "#f97316",
            },
            {
              icon: "💪",
              text: `${totalProtein}g protein`,
              color: proteinPct >= 100 ? "#10b981" : "#3b82f6",
            },
            {
              icon: "🏢",
              text: `${completedMilestones}/${PRODUCTION_MILESTONES.length} co.`,
              color: "#8b5cf6",
            },
          ].map((pill, i) => (
            <div
              key={i}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                background: "#0d1f2d",
                border: "1px solid #1e3a5f",
                borderRadius: 20,
                padding: "5px 10px",
                fontSize: 11,
              }}
            >
              {pill.icon} <span style={{ color: pill.color }}>{pill.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* MAIN TABS */}
      <div
        style={{
          display: "flex",
          borderBottom: "1px solid #1a1a2e",
          background: "#0d0d18",
          position: "sticky",
          top: 0,
          zIndex: 10,
        }}
      >
        {[
          { id: "today", label: "Today" },
          { id: "work", label: "Work" },
          { id: "calories", label: "Cals" },
          { id: "goals", label: "Goals" },
          { id: "week", label: "Week" },
        ].map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              flex: 1,
              background: "none",
              border: "none",
              borderBottom:
                tab === t.id ? "2px solid #4a9eff" : "2px solid transparent",
              color: tab === t.id ? "#4a9eff" : "#666",
              padding: "12px 2px",
              fontSize: 11,
              cursor: "pointer",
              letterSpacing: 1,
              textTransform: "uppercase",
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div style={{ padding: "16px" }}>
        {/* TODAY */}
        {tab === "today" && (
          <div>
            {[
              { key: "morning", label: "☀️ Morning", items: SCHEDULE.morning },
              {
                key: "afternoon",
                label: "⚡ Afternoon",
                items: SCHEDULE.afternoon,
              },
              { key: "evening", label: "🌙 Evening", items: SCHEDULE.evening },
            ].map((section) => (
              <div key={section.key} style={{ marginBottom: 24 }}>
                <div style={S.sectionLabel}>{section.label}</div>
                {section.items.map((item) => {
                  const done = !!todayData[item.id];
                  return (
                    <div
                      key={item.id}
                      onClick={() => toggle(item.id)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        padding: "12px 14px",
                        marginBottom: 8,
                        background: done ? "#0d1f0d" : "#111120",
                        border: `1px solid ${done ? "#1a4a1a" : "#1e1e30"}`,
                        borderLeft: `3px solid ${
                          CATEGORY_COLORS[item.category]
                        }`,
                        borderRadius: 8,
                        cursor: "pointer",
                        opacity: done ? 0.7 : 1,
                      }}
                    >
                      <div style={S.checkCircle(done)}>{done ? "✓" : ""}</div>
                      <span
                        style={{
                          fontSize: 14,
                          textDecoration: done ? "line-through" : "none",
                          color: done ? "#666" : "#e0e0e0",
                        }}
                      >
                        {item.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* WORK */}
        {tab === "work" && (
          <div>
            {/* Work sub-nav */}
            <div
              style={{
                display: "flex",
                gap: 6,
                marginBottom: 18,
                overflowX: "auto",
                paddingBottom: 4,
              }}
            >
              {workNav.map((s) => (
                <button
                  key={s.id}
                  onClick={() => setWorkSection(s.id)}
                  style={{
                    background: workSection === s.id ? "#1e3a5f" : "#111120",
                    border: `1px solid ${
                      workSection === s.id ? "#4a9eff" : "#1e1e30"
                    }`,
                    borderRadius: 20,
                    padding: "6px 12px",
                    fontSize: 11,
                    color: workSection === s.id ? "#4a9eff" : "#888",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {/* Channel pages */}
            {activeChannel && (
              <div>
                {/* Channel card */}
                <div
                  style={{
                    background: `${activeChannel.color}12`,
                    border: `1px solid ${activeChannel.color}40`,
                    borderRadius: 12,
                    padding: "14px",
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      marginBottom: 8,
                    }}
                  >
                    <span style={{ fontSize: 28 }}>{activeChannel.icon}</span>
                    <div>
                      <div
                        style={{
                          fontSize: 16,
                          fontWeight: "bold",
                          color: activeChannel.color,
                        }}
                      >
                        {activeChannel.name}
                      </div>
                      <div style={{ fontSize: 11, color: "#888" }}>
                        {activeChannel.handle} · {activeChannel.platform}
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "#aaa",
                      background: "#0d0d1a",
                      borderRadius: 6,
                      padding: "7px 10px",
                      lineHeight: 1.6,
                    }}
                  >
                    {activeChannel.niche}
                  </div>
                </div>

                {/* Daily tasks */}
                <div style={S.sectionLabel}>Today's Tasks</div>
                {activeChannel.dailyTasks.map((task) => {
                  const done = !!todayData[task.id];
                  return (
                    <div
                      key={task.id}
                      onClick={() => toggle(task.id)}
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 12,
                        padding: "12px 14px",
                        marginBottom: 8,
                        background: done ? "#0d1f0d" : "#111120",
                        border: `1px solid ${done ? "#1a4a1a" : "#1e1e30"}`,
                        borderLeft: `3px solid ${
                          done ? "#10b981" : activeChannel.color
                        }`,
                        borderRadius: 8,
                        cursor: "pointer",
                        opacity: done ? 0.7 : 1,
                      }}
                    >
                      <div style={S.checkCircle(done)}>{done ? "✓" : ""}</div>
                      <span
                        style={{
                          fontSize: 14,
                          textDecoration: done ? "line-through" : "none",
                          color: done ? "#666" : "#e0e0e0",
                        }}
                      >
                        {task.label}
                      </span>
                    </div>
                  );
                })}

                {/* Custom tasks */}
                {((todayData._customTasks || {})[activeChannel.id] || []).map(
                  (task) => {
                    const done = !!todayData[task.id];
                    return (
                      <div
                        key={task.id}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 8,
                          padding: "11px 14px",
                          marginBottom: 8,
                          background: done ? "#0d1f0d" : "#111120",
                          border: `1px solid ${done ? "#1a4a1a" : "#1e1e30"}`,
                          borderLeft: `3px solid ${done ? "#10b981" : "#555"}`,
                          borderRadius: 8,
                        }}
                      >
                        <div
                          style={S.checkCircle(done)}
                          onClick={() => toggle(task.id)}
                        >
                          {done ? "✓" : ""}
                        </div>
                        <span
                          onClick={() => toggle(task.id)}
                          style={{
                            flex: 1,
                            fontSize: 14,
                            textDecoration: done ? "line-through" : "none",
                            color: done ? "#666" : "#e0e0e0",
                            cursor: "pointer",
                          }}
                        >
                          {task.label}
                        </span>
                        <button
                          onClick={() =>
                            removeCustomTask(activeChannel.id, task.id)
                          }
                          style={{
                            background: "none",
                            border: "none",
                            color: "#555",
                            cursor: "pointer",
                            fontSize: 14,
                            padding: "2px 6px",
                          }}
                        >
                          ✕
                        </button>
                      </div>
                    );
                  }
                )}

                {addingTaskTo === activeChannel.id ? (
                  <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
                    <input
                      placeholder="Add a task..."
                      value={newTask}
                      onChange={(e) => setNewTask(e.target.value)}
                      onKeyDown={(e) =>
                        e.key === "Enter" && addCustomTask(activeChannel.id)
                      }
                      autoFocus
                      style={{
                        flex: 1,
                        background: "#111120",
                        border: "1px solid #1e1e30",
                        borderRadius: 6,
                        padding: "10px 12px",
                        color: "#e0e0e0",
                        fontSize: 13,
                      }}
                    />
                    <button
                      onClick={() => addCustomTask(activeChannel.id)}
                      style={{
                        padding: "10px 14px",
                        background: activeChannel.color,
                        border: "none",
                        borderRadius: 6,
                        color: "#fff",
                        fontSize: 13,
                        cursor: "pointer",
                      }}
                    >
                      +
                    </button>
                    <button
                      onClick={() => setAddingTaskTo(null)}
                      style={{
                        padding: "10px 12px",
                        background: "#1a1a2a",
                        border: "1px solid #333",
                        borderRadius: 6,
                        color: "#888",
                        fontSize: 13,
                        cursor: "pointer",
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => setAddingTaskTo(activeChannel.id)}
                    style={{
                      width: "100%",
                      padding: "10px",
                      background: "#111120",
                      border: "1px dashed #333",
                      borderRadius: 8,
                      color: "#888",
                      fontSize: 12,
                      cursor: "pointer",
                      marginTop: 4,
                    }}
                  >
                    + Add task for today
                  </button>
                )}

                {/* Channel goals */}
                <div style={{ marginTop: 24 }}>
                  <div style={S.sectionLabel}>Channel Goals</div>
                  {[
                    {
                      id: `${activeChannel.id}_100subs`,
                      label: "Hit 100 subscribers",
                    },
                    {
                      id: `${activeChannel.id}_1ksubs`,
                      label: "Hit 1,000 subscribers",
                    },
                    {
                      id: `${activeChannel.id}_monetize`,
                      label: "Get monetized (1K subs + 4K watch hours)",
                    },
                    {
                      id: `${activeChannel.id}_consistent`,
                      label: "Post consistently for 30 days straight",
                    },
                    {
                      id: `${activeChannel.id}_viral`,
                      label: "Get a video to 10K+ views",
                    },
                    ...(activeChannel.id === "aiden"
                      ? [
                          {
                            id: "aiden_sponsor",
                            label: "Land first paid sponsorship",
                          },
                          {
                            id: "aiden_shortfilm",
                            label: "Publish first short film",
                          },
                        ]
                      : []),
                    ...(activeChannel.id === "live"
                      ? [
                          {
                            id: "live_50concurrent",
                            label: "Get 50 concurrent viewers on a stream",
                          },
                        ]
                      : []),
                    ...(activeChannel.id === "tortos"
                      ? [
                          {
                            id: "tortos_collab",
                            label: "Do a collab with a bigger creator",
                          },
                          {
                            id: "tortos_viral_challenge",
                            label: "Get a challenge video to 50K views",
                          },
                        ]
                      : []),
                  ].map((goal) => {
                    const done = !!milestoneData[goal.id];
                    return (
                      <div
                        key={goal.id}
                        onClick={() => toggleMilestone(goal.id)}
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 12,
                          padding: "12px 14px",
                          marginBottom: 8,
                          background: done ? "#0d1f0d" : "#111120",
                          border: `1px solid ${done ? "#1a4a1a" : "#1e1e30"}`,
                          borderLeft: `3px solid ${
                            done ? "#10b981" : activeChannel.color
                          }`,
                          borderRadius: 8,
                          cursor: "pointer",
                        }}
                      >
                        <div style={S.checkBox(done)}>{done ? "✓" : ""}</div>
                        <span
                          style={{
                            fontSize: 13,
                            textDecoration: done ? "line-through" : "none",
                            color: done ? "#666" : "#e0e0e0",
                          }}
                        >
                          {goal.label}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Idea generator */}
                <IdeaGenerator channel={activeChannel} />
              </div>
            )}

            {/* Schedule */}
            {workSection === "schedule" && (
              <div>
                <div style={S.sectionLabel}>Weekly Content Schedule</div>
                <div
                  style={{
                    background: "#0d1525",
                    border: "1px solid #1e3a5f",
                    borderRadius: 10,
                    padding: "12px 14px",
                    marginBottom: 16,
                    fontSize: 13,
                    color: "#4a9eff",
                    lineHeight: 1.6,
                  }}
                >
                  📌 One channel per day — rotate so you stay consistent without
                  burning out.
                </div>
                {CONTENT_SCHEDULE.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      padding: "12px 14px",
                      marginBottom: 8,
                      background: "#111120",
                      border: "1px solid #1e1e30",
                      borderLeft: `3px solid ${item.color}`,
                      borderRadius: 8,
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        fontSize: 12,
                        color: "#888",
                        flexShrink: 0,
                        fontWeight: "bold",
                      }}
                    >
                      {item.day}
                    </div>
                    <div>
                      <div style={{ fontSize: 13, color: item.color }}>
                        {item.channel}
                      </div>
                      <div
                        style={{ fontSize: 12, color: "#888", marginTop: 2 }}
                      >
                        {item.type}
                      </div>
                    </div>
                  </div>
                ))}
                <div
                  style={{
                    marginTop: 16,
                    background: "#0d0d1a",
                    border: "1px solid #1e1e30",
                    borderRadius: 10,
                    padding: 14,
                  }}
                >
                  <div style={{ fontSize: 12, color: "#888", marginBottom: 8 }}>
                    💡 PRO TIPS
                  </div>
                  <div style={{ fontSize: 13, color: "#ccc", lineHeight: 1.9 }}>
                    Batch record when energy is high — film 2-3 videos in one
                    session.
                    <br />
                    TikTok clips: pull the best 30-60s from each HondroTheGreat
                    video.
                    <br />
                    Four Tortos needs everyone — plan ahead, treat it like a
                    work day.
                    <br />
                    Consistency &gt; quality at the start. Post even when it's
                    not perfect.
                  </div>
                </div>
              </div>
            )}

            {/* Company */}
            {workSection === "company" && (
              <div>
                <div
                  style={{
                    background: "linear-gradient(135deg,#1a0d2e,#0d1a2e)",
                    border: "1px solid #3a1a5f",
                    borderRadius: 12,
                    padding: "16px",
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      fontSize: 11,
                      color: "#8b5cf6",
                      letterSpacing: 3,
                      marginBottom: 6,
                      textTransform: "uppercase",
                    }}
                  >
                    Production Company
                  </div>
                  <div
                    style={{
                      fontSize: 20,
                      fontWeight: "bold",
                      color: "#e0e0e0",
                    }}
                  >
                    Under Construction 🏗️
                  </div>
                  <div
                    style={{
                      fontSize: 13,
                      color: "#888",
                      marginTop: 6,
                      lineHeight: 1.6,
                    }}
                  >
                    You haven't launched it yet — that's fine. Knock off
                    milestones one at a time.
                  </div>
                  <div
                    style={{
                      marginTop: 12,
                      background: "#0d0d1a",
                      borderRadius: 8,
                      padding: "10px 12px",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        fontSize: 12,
                        marginBottom: 6,
                      }}
                    >
                      <span style={{ color: "#8b5cf6" }}>Progress</span>
                      <span style={{ color: "#888" }}>
                        {completedMilestones}/{PRODUCTION_MILESTONES.length}
                      </span>
                    </div>
                    <div
                      style={{
                        height: 6,
                        background: "#1a1a2a",
                        borderRadius: 3,
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          height: "100%",
                          width: `${Math.round(
                            (completedMilestones /
                              PRODUCTION_MILESTONES.length) *
                              100
                          )}%`,
                          background: "linear-gradient(90deg,#8b5cf6,#4a9eff)",
                          borderRadius: 3,
                          transition: "width 0.3s",
                        }}
                      />
                    </div>
                  </div>
                </div>

                {[
                  "🌱 Foundation",
                  "🎨 Branding",
                  "🚀 Launch",
                  "💰 Revenue",
                ].map((phase) => (
                  <div key={phase} style={{ marginBottom: 20 }}>
                    <div style={S.sectionLabel}>{phase}</div>
                    {PRODUCTION_MILESTONES.filter((m) => m.phase === phase).map(
                      (m) => {
                        const done = !!milestoneData[m.id];
                        return (
                          <div
                            key={m.id}
                            onClick={() => toggleMilestone(m.id)}
                            style={{
                              display: "flex",
                              alignItems: "flex-start",
                              gap: 12,
                              padding: "12px 14px",
                              marginBottom: 8,
                              background: done ? "#0d1f0d" : "#111120",
                              border: `1px solid ${
                                done ? "#1a4a1a" : "#1e1e30"
                              }`,
                              borderLeft: `3px solid ${
                                done ? "#10b981" : "#8b5cf6"
                              }`,
                              borderRadius: 8,
                              cursor: "pointer",
                            }}
                          >
                            <div style={{ ...S.checkBox(done), marginTop: 1 }}>
                              {done ? "✓" : ""}
                            </div>
                            <span
                              style={{
                                fontSize: 13,
                                textDecoration: done ? "line-through" : "none",
                                color: done ? "#666" : "#e0e0e0",
                                lineHeight: 1.5,
                              }}
                            >
                              {m.label}
                            </span>
                          </div>
                        );
                      }
                    )}
                  </div>
                ))}

                <IdeaGenerator
                  channel={{ id: "company", name: "Company", color: "#8b5cf6" }}
                  companyIdeas={COMPANY_IDEAS}
                />
              </div>
            )}
          </div>
        )}

        {/* CALORIES */}
        {tab === "calories" && (
          <div>
            <div style={{ marginBottom: 20 }}>
              {[
                {
                  label: "🔥 Calories",
                  cur: totalCal,
                  target: CAL_TARGET,
                  pct: calPct,
                  color: "#f97316",
                  over: totalCal > CAL_TARGET,
                  unit: "",
                },
                {
                  label: "💪 Protein",
                  cur: totalProtein,
                  target: PROTEIN_TARGET,
                  pct: proteinPct,
                  color: "#10b981",
                  over: false,
                  unit: "g",
                },
              ].map((bar, i) => (
                <div
                  key={i}
                  style={{
                    background: "#0d0d1a",
                    border: "1px solid #1e1e30",
                    borderRadius: 10,
                    padding: 14,
                    marginBottom: 10,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      fontSize: 12,
                      marginBottom: 8,
                    }}
                  >
                    <span style={{ color: bar.color, fontWeight: "bold" }}>
                      {bar.label}
                    </span>
                    <span style={{ color: bar.over ? "#ef4444" : bar.color }}>
                      {bar.cur}
                      {bar.unit} / {bar.target}
                      {bar.unit}
                    </span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      background: "#1a1a2a",
                      borderRadius: 4,
                      overflow: "hidden",
                      marginBottom: 6,
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${bar.pct}%`,
                        background: bar.over
                          ? "#ef4444"
                          : `linear-gradient(90deg,${bar.color},${bar.color}aa)`,
                        borderRadius: 4,
                        transition: "width 0.3s",
                      }}
                    />
                  </div>
                  <div style={{ fontSize: 11, color: "#666" }}>
                    {i === 0
                      ? bar.cur > CAL_TARGET
                        ? `${bar.cur - CAL_TARGET} cal over`
                        : `${CAL_TARGET - bar.cur} cal remaining`
                      : bar.cur >= PROTEIN_TARGET
                      ? "✓ Protein goal hit!"
                      : `${PROTEIN_TARGET - bar.cur}g remaining`}
                  </div>
                </div>
              ))}
            </div>

            {eatenFoods.length > 0 && (
              <div style={{ marginBottom: 20 }}>
                <div style={S.sectionLabel}>Today's Log</div>
                {eatenFoods.map((food) => (
                  <div
                    key={food.id}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 12px",
                      marginBottom: 6,
                      background: "#0d1f0d",
                      border: "1px solid #1a4a1a",
                      borderRadius: 8,
                    }}
                  >
                    <div>
                      <div style={{ fontSize: 13, color: "#e0e0e0" }}>
                        {food.name}
                      </div>
                      <div
                        style={{ fontSize: 11, color: "#888", marginTop: 2 }}
                      >
                        {food.cal} cal · {food.protein}g protein
                      </div>
                    </div>
                    <button
                      onClick={() => toggleFood(food)}
                      style={{
                        background: "none",
                        border: "none",
                        color: "#ef4444",
                        cursor: "pointer",
                        fontSize: 16,
                        padding: "4px 8px",
                      }}
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div style={S.sectionLabel}>Add Food</div>
            <div
              style={{
                display: "flex",
                gap: 6,
                marginBottom: 12,
                overflowX: "auto",
                paddingBottom: 4,
              }}
            >
              {[
                { id: "protein", label: "🥩 Protein" },
                { id: "carbs", label: "🍚 Carbs" },
                { id: "veggies", label: "🥦 Veggies" },
                { id: "extras", label: "➕ Extras" },
              ].map((ft) => (
                <button
                  key={ft.id}
                  onClick={() => setFoodTab(ft.id)}
                  style={{
                    background: foodTab === ft.id ? "#1e3a5f" : "#111120",
                    border: `1px solid ${
                      foodTab === ft.id ? "#4a9eff" : "#1e1e30"
                    }`,
                    borderRadius: 20,
                    padding: "6px 14px",
                    fontSize: 12,
                    color: foodTab === ft.id ? "#4a9eff" : "#888",
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                  }}
                >
                  {ft.label}
                </button>
              ))}
            </div>
            {FOOD_DB[foodTab].map((food) => {
              const isEaten = !!eaten[food.id];
              return (
                <div
                  key={food.id}
                  onClick={() => toggleFood(food)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "11px 14px",
                    marginBottom: 8,
                    background: isEaten ? "#0d1f0d" : "#111120",
                    border: `1px solid ${isEaten ? "#1a4a1a" : "#1e1e30"}`,
                    borderLeft: `3px solid ${isEaten ? "#10b981" : "#f97316"}`,
                    borderRadius: 8,
                    cursor: "pointer",
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 13,
                        color: isEaten ? "#10b981" : "#e0e0e0",
                      }}
                    >
                      {food.name}
                    </div>
                    <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>
                      {food.cal} cal · {food.protein}g protein · {food.carbs}g
                      carbs · {food.fat}g fat
                    </div>
                  </div>
                  <div style={S.checkCircle(isEaten)}>{isEaten ? "✓" : ""}</div>
                </div>
              );
            })}
            <div style={{ marginTop: 16 }}>
              {!showAddFood ? (
                <button
                  onClick={() => setShowAddFood(true)}
                  style={{
                    width: "100%",
                    padding: "12px",
                    background: "#111120",
                    border: "1px dashed #333",
                    borderRadius: 8,
                    color: "#888",
                    fontSize: 13,
                    cursor: "pointer",
                  }}
                >
                  + Add custom food
                </button>
              ) : (
                <div
                  style={{
                    background: "#0d0d1a",
                    border: "1px solid #1e1e30",
                    borderRadius: 10,
                    padding: 14,
                  }}
                >
                  <div
                    style={{ fontSize: 12, color: "#888", marginBottom: 10 }}
                  >
                    CUSTOM FOOD
                  </div>
                  <input
                    placeholder="Food name"
                    value={customFood.name}
                    onChange={(e) =>
                      setCustomFood((p) => ({ ...p, name: e.target.value }))
                    }
                    style={{
                      width: "100%",
                      background: "#111120",
                      border: "1px solid #1e1e30",
                      borderRadius: 6,
                      padding: "10px 12px",
                      color: "#e0e0e0",
                      fontSize: 13,
                      marginBottom: 8,
                      boxSizing: "border-box",
                    }}
                  />
                  <div style={{ display: "flex", gap: 8, marginBottom: 10 }}>
                    <input
                      placeholder="Calories"
                      type="number"
                      value={customFood.cal}
                      onChange={(e) =>
                        setCustomFood((p) => ({ ...p, cal: e.target.value }))
                      }
                      style={{
                        flex: 1,
                        background: "#111120",
                        border: "1px solid #1e1e30",
                        borderRadius: 6,
                        padding: "10px 12px",
                        color: "#e0e0e0",
                        fontSize: 13,
                      }}
                    />
                    <input
                      placeholder="Protein (g)"
                      type="number"
                      value={customFood.protein}
                      onChange={(e) =>
                        setCustomFood((p) => ({
                          ...p,
                          protein: e.target.value,
                        }))
                      }
                      style={{
                        flex: 1,
                        background: "#111120",
                        border: "1px solid #1e1e30",
                        borderRadius: 6,
                        padding: "10px 12px",
                        color: "#e0e0e0",
                        fontSize: 13,
                      }}
                    />
                  </div>
                  <div style={{ display: "flex", gap: 8 }}>
                    <button
                      onClick={addCustomFood}
                      style={{
                        flex: 1,
                        padding: "10px",
                        background: "#10b981",
                        border: "none",
                        borderRadius: 6,
                        color: "#fff",
                        fontSize: 13,
                        cursor: "pointer",
                        fontWeight: "bold",
                      }}
                    >
                      Add
                    </button>
                    <button
                      onClick={() => setShowAddFood(false)}
                      style={{
                        flex: 1,
                        padding: "10px",
                        background: "#1a1a2a",
                        border: "1px solid #333",
                        borderRadius: 6,
                        color: "#888",
                        fontSize: 13,
                        cursor: "pointer",
                      }}
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* GOALS */}
        {tab === "goals" && (
          <div>
            <div style={S.sectionLabel}>🎯 Action Items</div>
            <div
              style={{
                background: "#1a0f00",
                border: "1px solid #3a2000",
                borderRadius: 10,
                padding: "12px 14px",
                marginBottom: 20,
                fontSize: 13,
                color: "#f59e0b",
                lineHeight: 1.6,
              }}
            >
              ⚠️ Book the top 2 first — they matter most.
            </div>
            {GOALS_LIST.map((goal) => {
              const done = !!goalData[goal.id];
              return (
                <div
                  key={goal.id}
                  onClick={() => toggleGoal(goal.id)}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 12,
                    padding: "14px",
                    marginBottom: 10,
                    background: done ? "#0d1f0d" : "#111120",
                    border: `1px solid ${
                      done ? "#1a4a1a" : goal.urgent ? "#3a1a00" : "#1e1e30"
                    }`,
                    borderLeft: `3px solid ${
                      done ? "#10b981" : goal.urgent ? "#f97316" : "#8b5cf6"
                    }`,
                    borderRadius: 8,
                    cursor: "pointer",
                  }}
                >
                  <div style={{ ...S.checkBox(done), marginTop: 1 }}>
                    {done ? "✓" : ""}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 14,
                        color: done ? "#666" : "#e0e0e0",
                        textDecoration: done ? "line-through" : "none",
                      }}
                    >
                      {goal.label}
                    </div>
                    {goal.urgent && !done && (
                      <div
                        style={{ fontSize: 11, color: "#f97316", marginTop: 4 }}
                      >
                        PRIORITY
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            <div style={{ marginTop: 24 }}>
              <div style={S.sectionLabel}>📋 The fix for each thing</div>
              {[
                {
                  issue: "Phimosis (pinhole)",
                  fix: "Urologist. Topical steroid cream first, or minor procedure. Fully treatable.",
                  color: "#ef4444",
                },
                {
                  issue: "Acne",
                  fix: "Dermatologist. Topical retinoids + benzoyl peroxide. Very fixable.",
                  color: "#f97316",
                },
                {
                  issue: "Uneven chest",
                  fix: "Doctor to rule out hormonal cause. Exercise + deficit helps. If glandular: minor outpatient surgery.",
                  color: "#f59e0b",
                },
                {
                  issue: "Body fat / no muscle",
                  fix: "Daily basketball + diet. Changes visible in 4–8 weeks.",
                  color: "#10b981",
                },
                {
                  issue: "Teeth",
                  fix: "Orthodontist consult. Invisalign or braces.",
                  color: "#3b82f6",
                },
                {
                  issue: "Keloid",
                  fix: "Dermatologist. Steroid injections are standard first treatment.",
                  color: "#8b5cf6",
                },
                {
                  issue: "Hygiene habits",
                  fix: "This tracker. Tap checkboxes daily. Consistency > motivation.",
                  color: "#4a9eff",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  style={{
                    padding: "12px 14px",
                    marginBottom: 10,
                    background: "#0d0d1a",
                    border: "1px solid #1e1e30",
                    borderLeft: `3px solid ${item.color}`,
                    borderRadius: 8,
                  }}
                >
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: "bold",
                      color: item.color,
                      marginBottom: 4,
                    }}
                  >
                    {item.issue}
                  </div>
                  <div style={{ fontSize: 13, color: "#ccc", lineHeight: 1.5 }}>
                    {item.fix}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* WEEK */}
        {tab === "week" && (
          <div>
            <div style={S.sectionLabel}>Last 7 Days</div>
            {weekDays.map((day) => {
              const dayItems = data[day] || {};
              const completed = allItems.filter((i) => dayItems[i.id]).length;
              const pctDay = Math.round((completed / totalItems) * 100);
              const isToday = day === today;
              const balled = !!dayItems["ball"];
              const dayCal = Object.values(dayItems._eaten || {})
                .filter(Boolean)
                .reduce((s, f) => s + (f.cal || 0), 0);
              const label = isToday
                ? "Today"
                : new Date(day + "T12:00:00").toLocaleDateString("en-US", {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                  });
              return (
                <div
                  key={day}
                  style={{
                    padding: "12px 14px",
                    marginBottom: 10,
                    background: isToday ? "#0d1525" : "#0d0d1a",
                    border: `1px solid ${isToday ? "#1e3a5f" : "#1a1a2a"}`,
                    borderRadius: 8,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: 8,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 13,
                        color: isToday ? "#4a9eff" : "#aaa",
                        fontWeight: isToday ? "bold" : "normal",
                      }}
                    >
                      {label}
                    </span>
                    <div
                      style={{ display: "flex", gap: 8, alignItems: "center" }}
                    >
                      {balled && <span>🏀</span>}
                      {dayCal > 0 && (
                        <span style={{ fontSize: 11, color: "#f97316" }}>
                          {dayCal}cal
                        </span>
                      )}
                      <span
                        style={{
                          fontSize: 12,
                          color: pctDay === 100 ? "#10b981" : "#888",
                        }}
                      >
                        {completed}/{totalItems}
                      </span>
                    </div>
                  </div>
                  <div
                    style={{
                      height: 4,
                      background: "#1a1a2a",
                      borderRadius: 2,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: `${pctDay}%`,
                        background:
                          pctDay === 100
                            ? "#10b981"
                            : pctDay > 50
                            ? "#4a9eff"
                            : "#333",
                        borderRadius: 2,
                      }}
                    />
                  </div>
                </div>
              );
            })}
            <div
              style={{
                marginTop: 20,
                background: "#0d0d1a",
                border: "1px solid #1e1e30",
                borderRadius: 10,
                padding: "14px",
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  color: "#888",
                  marginBottom: 10,
                  textTransform: "uppercase",
                  letterSpacing: 2,
                }}
              >
                Basketball this week
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                {weekDays.map((day) => {
                  const balled = !!(data[day] || {})["ball"];
                  return (
                    <div
                      key={day}
                      style={{
                        flex: 1,
                        height: 36,
                        background: balled ? "#ef4444" : "#1a1a2a",
                        borderRadius: 4,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: balled ? 16 : 0,
                      }}
                    >
                      {balled ? "🏀" : ""}
                    </div>
                  );
                })}
              </div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginTop: 4,
                }}
              >
                {weekDays.map((day) => (
                  <div
                    key={day}
                    style={{
                      flex: 1,
                      textAlign: "center",
                      fontSize: 10,
                      color: "#555",
                    }}
                  >
                    {new Date(day + "T12:00:00").toLocaleDateString("en-US", {
                      weekday: "narrow",
                    })}
                  </div>
                ))}
              </div>
              <div
                style={{
                  marginTop: 10,
                  fontSize: 13,
                  color: ballDays >= 5 ? "#10b981" : "#f59e0b",
                  textAlign: "center",
                }}
              >
                {ballDays}/5 sessions{" "}
                {ballDays >= 5
                  ? "🔥 Goal crushed!"
                  : `— need ${5 - ballDays} more`}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
