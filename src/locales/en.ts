// en.ts — All interface strings in English
// Used by useLocale() : t('key.path') for strings, td<T>('key') for arrays

export const en = {
  // ── Navigation ───────────────────────────────────────────────
  nav: {
    features: "Features",
    howItWorks: "How it works",
    pricing: "Pricing",
    faq: "FAQ",
    contact: "Contact",
    about: "About",
    changelog: "What's new",
    explorer: "Explore",
    cta: "Play now",
    menu: "Menu",
  },

  // ── v1.4 announcement modal ────────────────────────────────────
  announce: {
    emoji: "🦉",
    title: "Erudia is changing direction",
    message:
      "Erudia is built by a single person. To keep quality high, the app is becoming smaller: instead of twenty shallow categories, Erudia is refocusing on 5 carefully crafted ones, for a simple, 100% fun general-knowledge quiz. The price stays the same.",
    launchLabel: "Launching on",
    daysLabel: "days",
    trial: "Still a 7-day free trial, no credit card required.",
    ctaPrimary: "See what's new",
    ctaSecondary: "Later",
  },

  // ── Footer ───────────────────────────────────────────────────
  footer: {
    tagline: "The educational quiz kids love — and parents approve.",
    navTitle: "App",
    legalTitle: "Legal",
    newsletter: {
      title: "Stay in the loop",
      description: "Updates, teaching tips, new features — no spam.",
      placeholder: "your@email.com",
      subscribe: "Subscribe",
      success: "✓ Thanks! We'll keep you posted.",
      error: "Something went wrong. Please try again.",
      ariaInput: "Your email address",
    },
    copyright:
      "© {year} Erudia — Built with ❤️ for curious minds ages 6–11. By",
    copyrightAuthor: "johanwebstudio",
    copyrightAuthorUrl: "https://www.johanwebstudio.fr",
    badgeCoppa: "🔒 COPPA compliant",
    badgeOffline: "📡 Offline-first",
    badgeLangs: "🌍 FR / EN",
    links: {
      mentions: "Legal notice",
      privacy: "Privacy policy",
      terms: "Terms",
    },
  },

  // ── Home ─────────────────────────────────────────────────────
  home: {
    hero: {
      eyebrow: "7-day free trial",
      title: "The quiz your kids open just to have fun.",
      titleAccent: "And keep, because they're learning.",
      subline:
        "A general-knowledge quiz built for kids aged 6-11: 5 worlds to explore, a mascot that encourages without ever judging, and zero ads. Works even without a connection.",
      ctaPrimary: "Start the free trial",
      ctaSecondary: "See how it works",
      proofOffline: "Works offline",
      proofCoppa: "COPPA & GDPR compliant",
      proofBilingual: "Bilingual FR / EN",
      badge1Title: "Level unlocked",
      badge1Sub: "Space — Medium",
      badge2Title: "3-day streak",
      badge2Sub: "Keep it up!",
      score: "Score",
      question: "Question 6 / 10 — Space",
      questionText: "Which planet is closest to the Sun?",
      answerA: "Venus",
      answerB: "Mercury",
      answerC: "Mars",
    },
    problem: {
      pill: "Built for daily life",
      title: "Situations every parent knows",
      subline:
        "Erudia was born from those small everyday moments — and the desire to turn them into learning opportunities.",
      item1Title: "On the road, on holiday…",
      item1Problem:
        "The 40-minute commute, a week at the cabin without WiFi, the waiting room — so many moments when you wish learning could just… continue.",
      item1Solution:
        "Erudia works offline. Download the content once, and off you go — wherever your child is.",
      item2Title: "Keeping the love of learning alive",
      item2Problem:
        "Keeping a child's curiosity alive is tricky. Too easy and they get bored. Too hard and they give up. The right balance changes day to day.",
      item2Solution:
        "Three difficulty levels, encouragement at every step, and calibrated daily challenges — so every session ends on a win.",
      item3Title: "Knowing where your child stands",
      item3Problem:
        "You can sense your child is making progress — but having a clear picture of their strengths, what they've truly mastered, is often fuzzy.",
      item3Solution:
        "Erudia's parental dashboard gives an honest, simple view: scores by category, consistency, badges earned. No jargon, just the essentials.",
      closing:
        "Erudia was designed by parents, for parents — and above all, for children.",
    },
    features: {
      pill: "What makes the difference",
      title: "Built to fit into your life",
      subline:
        "Not another app to manage. A gentle habit that grows with your child.",
      card1Tag: "Available everywhere",
      card1Title: "Even without WiFi",
      card1Desc:
        "On the train, at the cabin, on holiday — Erudia works offline. Always there when you need it.",
      card2Tag: "They'll love it",
      card2Title: "Learn by winning",
      card2Desc:
        "Badges, daily challenges, secret collections to unlock… Every correct answer is a win. And there is even more to discover.",
      card2Badge: "✨ Kids' favourite",
      card3Tag: "For parents",
      card3Title: "You stay in control",
      card3Desc:
        "Your parent account gives you access to the dashboard: scores by category, consistency, goals — at a glance. Your child can also view their own statistics from their profile.",
      cta: "See all features",
    },
    pedago: {
      pill: "Educational philosophy",
      title: "Built for 6–11 year olds.",
      titleAccent: "Challenged through middle school.",
      p1: "Erudia's interface is designed for children: large buttons, expressive icons, Nova the mascot. A 6-year-old can navigate it alone.",
      p2: "But the question content extends up to middle school level. That's not an accident — it's a deliberate pedagogical choice. Erudia aims to make your child learn something every session, not just confirm what they already know.",
      note: "💡 A score of 8/20 isn't a failure — it's an invitation to grow.",
      level1Name: "Easy — Core concepts",
      level1Desc: "Primary curriculum, accessible from age 6",
      level2Name: "Medium — Going deeper",
      level2Desc: "Upper primary, broader general knowledge",
      level3Name: "Hard — Middle school level",
      level3Desc: "International culture, grade 6–8 curriculum",
      stat1Num: "700+",
      stat1Title: "Questions / category",
      stat1Desc: "Aligned with FR and international curricula",
      stat2Num: "21",
      stat2Title: "Categories",
      stat2Desc:
        "Science, History, Heroes, Geography, Space, Mythology and more",
      stat3Num: "3×",
      stat3Title: "Difficulty levels",
      stat3Desc: "Easy → Medium → Hard to progress at your own pace",
      stat4Num: "FR EN",
      stat4Title: "Bilingual",
      stat4Desc:
        "Questions and full interface in French and English. The English version follows FLE methodology, aligned with the CEFR (Common European Framework of Reference for Languages).",
    },
    pricingTeaser: {
      pill: "Pricing",
      title: "Simple and transparent",
      subline: "The free plan is fully playable. Premium unlocks more content.",
      freeLabel: "Free",
      freePrice: "€0",
      freePeriod: "Forever",
      freeF1: "3 quiz categories",
      freeF2: "Badges & daily challenge",
      freeF3: "Async duel mode",
      freeF4: "Offline mode (PWA)",
      freeF5: "Bilingual FR / EN",
      freeF6: "1 child profile",
      freeCta: "Start for free",
      premiumBadge: "",
      premiumLabel: "Erudia+",
      premiumPrice: "€1.99",
      premiumPeriod: "/ month · or €9.99 / 6 months (save €2)",
      premiumF1: "All categories (21)",
      premiumF2: "Premium DiceBear avatars",
      premiumF3: "Advanced parental dashboard",
      premiumF4: "PDF reports by email",
      premiumF5: "Unlimited child profiles",
      premiumF6: "Unlimited cloud history",
      premiumCta: "Upgrade to Erudia+",
      note: "Cancel anytime · 14-day refund",
      moreLink: "See full plan details →",
    },
    faqMini: {
      pill: "Frequently asked questions",
      title: "You have questions?",
      subline: "We tried to answer them honestly.",
      cta: "Read the full FAQ",
      q1: "Is it safe for my children?",
      a1: "No personal data collected, no ads, COPPA and GDPR compliant. Erudia doesn't know your child's real name, age, or email. Just a username and avatar.",
      q2: "Can we play without internet?",
      a2: "Yes — that's actually one of Erudia's founding principles. The app works entirely offline once downloaded. Progress syncs automatically when the connection returns.",
      q3: "How do I track my child's progress?",
      a3: "Create a free parent account to access the parental dashboard: scores by category, consistency, badges earned. Your child can also view their own statistics from their profile.",
      q4: "Is the free version really complete?",
      a4: "The free version includes 3 categories (Sciences, History, Heroes), with up to 100 questions per category. Badges, offline mode, and parental tracking are available for everyone. Erudia+ unlocks the remaining 18 categories with no question limit.",
    },
    cta: {
      title: "Ready to start the adventure?",
      subline:
        "Create a child profile in 30 seconds. Your parent account is waiting.",
      btnPrimary: "🚀 Create a child profile",
      btnSecondary: "See how it works",
      reassure: "✓ Free · ✓ No ads · ✓ COPPA compliant · ✓ Offline",
    },
  },

  // ── Features ──────────────────────────────────────────────────
  features: {
    hero: {
      pill: "Features",
      title1: "Everything the Erudia quiz",
      title2: "does for your child",
      subline:
        "Explore every feature — designed for the child who learns, and the parent who follows along.",
      tabChild: "🎮 For the child",
      tabParent: "👨‍👩‍👧 For the parent",
      tabContent: "📚 The content",
    },
    cta: {
      title: "Convinced? Let's go.",
      subline: "Create a profile in 30 seconds. Free.",
      btnPrimary: "🚀 Create a child profile",
      btnSecondary: "See pricing",
      reassure: "✓ Free · ✓ No ads · ✓ COPPA · ✓ Offline",
    },
    comparison: {
      pill: "Comparison",
      title: "Erudia vs the competition",
      subline: "What the others don't offer.",
      col0: "Feature",
      rows: [
        {
          feature: "Offline mode / PWA",
          kahoot: "❌",
          quizizz: "❌",
          splash: "❌",
          erudia: "✅",
        },
        {
          feature: "Bilingual FR/EN",
          kahoot: "✅ (18 langs)",
          quizizz: "✅ (multi)",
          splash: "❌ (EN only)",
          erudia: "✅ (FR/EN)",
        },
        {
          feature: "Multi-category quiz",
          kahoot: "✅",
          quizizz: "✅",
          splash: "❌ (math/reading)",
          erudia: "✅",
        },
        {
          feature: "Integrated parent mode",
          kahoot: "❌ (separate)",
          quizizz: "❌ (class-oriented)",
          splash: "✅ (dashboard)",
          erudia: "✅ (in-app)",
        },
        {
          feature: "Badges & gamification",
          kahoot: "✅",
          quizizz: "✅",
          splash: "⚠️ (basic)",
          erudia: "✅ (14 badges)",
        },
        {
          feature: "Daily challenge",
          kahoot: "⚠️",
          quizizz: "⚠️",
          splash: "❌",
          erudia: "✅",
        },
        {
          feature: "Async duel mode",
          kahoot: "❌",
          quizizz: "❌",
          splash: "❌",
          erudia: "✅",
        },
        {
          feature: "Parent PDF reports",
          kahoot: "⚠️ (paid)",
          quizizz: "❌",
          splash: "✅",
          erudia: "✅",
        },
        {
          feature: "Transparent pricing",
          kahoot: "❌",
          quizizz: "⚠️",
          splash: "❌",
          erudia: "✅",
        },
        {
          feature: "COPPA / GDPR",
          kahoot: "✅",
          quizizz: "✅",
          splash: "✅",
          erudia: "✅",
        },
        {
          feature: "Ad-free",
          kahoot: "❌ (free)",
          quizizz: "❌",
          splash: "❌",
          erudia: "✅",
        },
      ],
    },
    content: {
      pill: "📚 The content",
      title: "Questions that actually teach",
      p1: "Erudia does more than entertain. Every question is pedagogically validated, aligned with the French national curriculum (Year 1→Year 9) and international standards (Grade 1→Grade 6).",
      p2: "The Hard level goes up to secondary school — on purpose. A 10-year-old scoring 18/20 on Easy still needs to be challenged. Erudia grows with them.",
      p3: "Erudia's Hard questions reflect international curriculum realities: world culture, advanced history, science. Even adults can be surprised.",
      noteStrong: "A score of 8/20 on Hard mode is not a failure",
      noteText:
        "it's an invitation to grow. Erudia challenges to build up, not to discourage.",
      tableLevel: "Level",
      tableFr: "FR curriculum",
      tableEn: "EN curriculum",
      tableDiff: "Difficulty",
      curriculum: [
        {
          level: "Easy",
          fr: "Year 1 → Year 3",
          en: "Grade 1 → Grade 3",
          chip: "easy",
        },
        {
          level: "Medium",
          fr: "Year 4 → Year 5",
          en: "Grade 4 → Grade 5",
          chip: "medium",
        },
        {
          level: "Hard",
          fr: "Year 7 → Year 9",
          en: "Grade 6 → Grade 8",
          chip: "hard",
        },
      ],
      catPill: "Quiz categories",
      categories: [
        {
          icon: "🔬",
          name: "Science",
          sub: "900 questions",
          color: "#2196F3",
          premium: false,
        },
        {
          icon: "📜",
          name: "History",
          sub: "705 questions",
          color: "#795548",
          premium: false,
        },
        {
          icon: "⚔️",
          name: "Heroes & Adventures",
          sub: "600 questions",
          color: "#E91E63",
          premium: false,
        },
        {
          icon: "🌍",
          name: "Geography",
          sub: "600 questions",
          color: "#00BCD4",
          premium: true,
        },
        {
          icon: "🚀",
          name: "Space & Astronomy",
          sub: "Coming soon",
          color: "#9C27B0",
          premium: true,
        },
        {
          icon: "🏛️",
          name: "Mythology",
          sub: "Coming soon",
          color: "#FF5722",
          premium: true,
        },
        {
          icon: "➕",
          name: "Mathematics",
          sub: "900 questions",
          color: "#4CAF50",
          premium: true,
        },
        {
          icon: "🗳️",
          name: "Civic Education",
          sub: "600 questions",
          color: "#607D8B",
          premium: true,
        },
        {
          icon: "🍳",
          name: "Cooking",
          sub: "Coming soon",
          color: "#FF9800",
          premium: true,
        },
      ],
      badgeFree: "Free",
      badgePremium: "Premium",
    },
    parent: {
      pill: "👨‍👩‍👧 For the parent",
      title: "Supervise without spying",
      subline:
        "The admin panel is built directly into the child app — protected by authentication, accessible in 2 clicks.",
      items: [
        {
          icon: "🛡️",
          title: "Built-in admin panel",
          desc: "Protected by Supabase Auth (email/password or Google OAuth). No separate parent account needed — the admin button is discreet in the child interface.",
          list: [],
        },
        {
          icon: "📈",
          title: "Detailed statistics",
          desc: "Progress charts by category and difficulty, trends over time, strengths and areas for improvement identified automatically.",
          list: [
            "BarChart scores by category",
            "PieChart session breakdown",
            "Trend over 7 / 30 days",
          ],
        },
        {
          icon: "🎯",
          title: "Daily goals",
          desc: "Set personalised targets: number of correct answers, categories to work on. Automatic email notification if the goal is not reached.",
          list: [],
        },
        {
          icon: "📄",
          title: "PDF reports by email",
          desc: "PDF export of progress with charts. Automatic weekly or monthly delivery, or manual at any time from the admin panel.",
          list: [
            "Weekly / monthly scheduling",
            "Manual send in one click",
            "PDF with charts included",
          ],
        },
        {
          icon: "🔄",
          title: "Two-way cloud sync",
          desc: "Local-first: data lives in the browser. Automatic sync to Supabase PostgreSQL. Access stats from any device.",
          list: [],
        },
        {
          icon: "🗑️",
          title: "Full account control",
          desc: "Reset progress (scores, badges, history) or delete the account entirely — both irreversible actions are protected by double confirmation.",
          list: [],
        },
      ],
      mockup: {
        title: "Parent panel — Lucas 🦊",
        sub: "Admin mode · Connected",
        badge: "Erudia+",
        stat1Label: "Questions",
        stat2Label: "Badges",
        stat3Label: "Streak",
        chartLabel: "Scores by category (this week)",
        goalText: "Goal: 20 correct answers / day",
        goalSub: "Today: 23 correct answers",
        goalStatus: "✓ Reached",
      },
    },
    nova: {
      pill: "Nova the mascot",
      title1: "Nova, your emotional",
      title2: "guide",
      p1: "Nova is Erudia's owl mascot. She appears at every key moment: onboarding, answer feedback, results, badge unlocks.",
      p2: "7 distinct SVG expressions — happy, focused, encouraging, proud, wrong answer, streak, welcome. Nova never judges, she accompanies.",
      p3: "Her messages are always kind: after a wrong answer, Nova gently shows the correct one. After a badge, she celebrates with the child.",
      expressions: [
        { emoji: "😊", label: "Happy" },
        { emoji: "🎉", label: "Celebrating" },
        { emoji: "🤔", label: "Focused" },
        { emoji: "💪", label: "Encouraging" },
        { emoji: "🥇", label: "Proud" },
        { emoji: "😢", label: "Compassionate" },
        { emoji: "🔥", label: "Streak" },
        { emoji: "👋", label: "Welcome" },
      ],
      poses: [
        {
          label: "Happy",
          emotion: "Correct answer",
          src: "/mascotte-correct.svg",
        },
        {
          label: "Focused",
          emotion: "During the quiz",
          src: "/mascotte-idle.svg",
        },
        {
          label: "Celebrating",
          emotion: "Badge unlocked!",
          src: "/mascotte-streak.svg",
        },
        {
          label: "Encouraging",
          emotion: "After a mistake",
          src: "/mascotte-encouragement.svg",
        },
      ],
    },
    convictions: {
      pill: "Our convictions",
      title: "Why Erudia is built this way",
      subline:
        "Every technical and educational choice has a reason. Here they are.",
      why: "Why this choice",
      items: [
        {
          number: "01",
          badge: "Technology",
          color: "#667eea",
          title1: "It works",
          title2: "without internet",
          desc: "A child learns everywhere: in the car, at grandparents', on a plane. We didn't want a bad connection to be an obstacle to learning. Erudia is a local PWA — quizzes launch in seconds, even offline. Progress syncs automatically when the network is back.",
          insightIcon: "📱",
          insightStrong: "Installable Progressive Web App",
          insightText:
            "on iOS, Android and desktop. No need to download from a store. An icon on the home screen, like a real app.",
        },
        {
          number: "02",
          badge: "Pedagogy",
          color: "#4CAF50",
          title1: "Aligned with",
          title2: "school curricula",
          desc: "Erudia quizzes aren't generated randomly. Every question is aligned with the French national curriculum (CP → 6e) and the international curriculum (Grade 1 → Grade 6). The child revisits what they see in class — with a different, more playful angle. The Hard level goes up to middle school so the app grows with them.",
          insightIcon: "📐",
          insightStrong: "Pedagogically validated",
          insightText:
            "Science, History, Heroes & Adventures available now. Maths, Geography, Astronomy, Mythology and Civic Education in preparation.",
        },
        {
          number: "03",
          badge: "Language",
          color: "#FF9800",
          title1: "French and English,",
          title2: "from day one",
          desc: "Many educational apps start in English and add other languages as an option, often incomplete. We did the opposite: Erudia is natively bilingual FR/EN. The English version follows FLE (French as a Foreign Language) methodology and is aligned with the CEFR. So every English session has pedagogical value, not just a translation.",
          insightIcon: "🌍",
          insightStrong: "CEFR-aligned English content",
          insightText:
            "A single toggle from onboarding or the profile. No double account, no reinstall. Linguistic immersion begins naturally.",
        },
        {
          number: "04",
          badge: "Ethics",
          color: "#E91E63",
          title1: "Zero ads,",
          title2: "zero distraction",
          desc: "A child focused on their quizzes shouldn't be interrupted by a banner or a video. We refuse to monetise children's attention. Erudia is funded solely by its premium subscription — which aligns our interests with experience quality, not click volume.",
          insightIcon: "🛡️",
          insightStrong: "GDPR and COPPA compliant",
          insightText:
            "no child data resold, no third-party trackers. The free version is ad-free — not a disguised freemium model.",
        },
        {
          number: "05",
          badge: "Family",
          color: "#764ba2",
          title1: "The parent,",
          title2: "in the same app",
          desc: "Many apps separate the child space and the parent space — two accounts, two phones, two passwords. We chose to integrate the admin mode directly into the app. The parent accesses stats, goals and PDF reports in two clicks, from the same screen as the child. Oversee without over-watching.",
          insightIcon: "👨‍👩‍👧",
          insightStrong: "Protected by authentication",
          insightText:
            "the child cannot access admin mode. PDF reports sent automatically by email, every week or every month.",
        },
        {
          number: "06",
          badge: "Trust",
          color: "#10B981",
          title1: "A clear price,",
          title2: "shown upfront",
          desc: "We don't hide the price behind a \"Contact us\" or a three-step paywall. Erudia has a simple model: an honest free version, and a premium subscription with everything included. The price is visible on the Pricing page, no surprises at checkout. We'd rather earn your trust than your credit card.",
          insightIcon: "💳",
          insightStrong: "Freemium without manipulation",
          insightText:
            "no hidden paywall after 3 questions, no aggressive upsell. What's free is truly free.",
        },
      ],
    },
    child: {
      pill: "🎮 For the child",
      title: "An experience built for them",
      subline:
        "Intuitive interface, motivating rewards, progressive challenge.",
      cards: [
        {
          icon: "🎭",
          title: "Personalised DiceBear avatars",
          desc: "5 avatar styles (adventurer, fun-emoji, bottts, pixel-art, micah) with hundreds of combinations. The child picks their visual identity during onboarding — and can change it anytime from their profile.",
          tag: "Onboarding",
        },
        {
          icon: "🏆",
          title: "14 badges to collect",
          desc: "Perfect score, first games, mastering a category, max difficulty, daily streak… Each badge recognises a real effort and is displayed on the profile.",
          tag: "Gamification",
        },
        {
          icon: "📅",
          title: "Daily challenge",
          desc: "Every day, the same quiz for all players (deterministic seed). Rewards: XP, progressive titles, Streak Shields to protect streaks. The habit builds itself naturally.",
          tag: "Retention",
        },
        {
          icon: "⚔️",
          title: "Async duel mode",
          desc: "A 6-character code is all it takes to challenge a friend or a parent. Each plays when they want — scoring factors in response time. Last 20 duels visible in-app.",
          tag: "Social",
        },
        {
          icon: "📊",
          title: "Personal statistics",
          desc: "BarChart and PieChart of scores by category, CSS progress bars, trend over time. The child sees concrete progress — no external leaderboard, privacy first.",
          tag: "Progress",
        },
        {
          icon: "🌍",
          title: "Built-in FR / EN bilingual",
          desc: "Interface and questions are available in French and English. The toggle is accessible from onboarding and the profile — for a fun and natural language immersion.",
          tag: "Multilingual",
        },
      ],
    },
  },

  // ── How it works ─────────────────────────────────────────────
  howItWorks: {
    hero: {
      pill: "✨ How it works",
      title: "Play offline with no account needed — simple as can be.",
      subline:
        "No email account for the child, no endless sign-up. A username, an avatar — and off they go to learn while having fun.",
      switcherChild: "🎮 Child journey",
      switcherParent: "👨‍👩‍👧 Parent journey",
    },
    childSteps: {
      pill: "🎮 Child journey",
      title: "5 steps to play",
      subline: "From opening the app to the first badge — in under 5 minutes.",
      step1Label: "Step 1",
      step1Title: "Create a profile",
      step1Desc:
        "The child picks a fun username and selects their avatar from dozens of DiceBear characters. In 30 seconds they're ready to play — no email, no password.",
      step1D1: "Unique username (fun suggestions if taken)",
      step1D2: "5 avatar styles, hundreds of combinations",
      step1D3: "No personal data collected (COPPA)",
      step2Label: "Step 2",
      step2Title: "Choose category & difficulty",
      step2Desc:
        "On the Home screen, the child picks from available categories and their level: Easy, Medium or Hard. The Play button activates once both choices are made.",
      step2D1: "3 free categories: Science, History, Heroes",
      step2D2: "3 difficulty levels",
      step2D3: "Play button activates on full selection",
      step3Label: "Step 3",
      step3Title: "Play 20 questions",
      step3Desc:
        "20 questions per game, filtered by category and difficulty. Immediate feedback after each answer: green for correct, red for incorrect with the right answer shown. Mascot Nova accompanies the child throughout.",
      step3D1: "20 questions per session",
      step3D2: "Immediate visual feedback (green / red)",
      step3D3: "Nova shows the correct answer after a mistake",
      step4Label: "Step 4",
      step4Title: "See results & badges",
      step4Desc:
        "Final score shown with a Nova message tailored to performance. A badge is awarded if the score reaches 4/20. Confetti celebrates every achievement — even the small ones.",
      step4D1: "Score X / 20 with an encouraging message from Nova",
      step4D2: "Badge awarded from 4 / 20 correct answers",
      step4D3: "Confetti + animated celebration",
      step5Label: "Step 5",
      step5Title: "Check the profile",
      step5Desc:
        "The profile shows the avatar, username, overall stats and earned badges. The daily challenge and duel mode are accessible from navigation. Everything is saved locally — even offline.",
      step5D1: "Avatar + username + badges visible at a glance",
      step5D2: "Detailed stats by category (Erudia+)",
      step5D3: "Daily challenge & duel mode accessible",
      mockOnboardingTitle: "Create your profile",
      mockOnboardingAvatar: "Choose your avatar",
      mockCategoryTitle: "Erudia",
      mockCategorySci: "Science",
      mockCategorySciCount: "300 questions",
      mockCategoryHist: "History",
      mockCategoryHistCount: "500 questions",
      mockCategoryDiff: "Difficulty",
      mockDiffEasy: "Easy",
      mockDiffMedium: "Medium",
      mockDiffHard: "Hard",
      mockQuizCounter: "Question 9 / 20",
      mockQuizQuestion: "Which planet is closest to the Sun?",
      mockQuizA: "Venus",
      mockQuizB: "Mercury ✓",
      mockQuizC: "Earth",
      mockQuizD: "Mars",
      mockResultsTitle: "Results 🎉",
      mockResultsScore: "Excellent! 🦉",
      mockResultsBadge: "Science Explorer Badge!",
      mockResultsReplay: "Play again",
      mockResultsHome: "Home",
      mockProfileTitle: "My profile",
      mockProfileGames: "Games",
      mockProfileAvg: "Avg.",
      mockProfileStreak: "Streak",
    },
    parentJourney: {
      pill: "👨‍👩‍👧 Parent journey",
      title: "3 steps to follow along",
      subline:
        "No separate account. The admin mode is built into the app — 2 clicks away, secured by your Supabase account.",
      step1Num: "01",
      step1Title: "Access admin mode",
      step1Desc:
        "A discreet button at the bottom of the child profile. One click — Supabase authentication (email or Google) is required. No separate parent account needed.",
      step1D1: "Email or Google sign-in in one click",
      step1D2: "4-digit PIN for quick future access",
      step1D3: "Accessible in 2 clicks from the child profile",
      step2Num: "02",
      step2Title: "Check the statistics",
      step2Desc:
        "Progress charts by category, detailed scores, consecutive day streaks, earned badges. Set a daily goal and receive an email if the child doesn't reach it.",
      step2D1: "Charts by category (Recharts)",
      step2D2: "Customisable daily goal",
      step2D3: "Email alert if goal not reached",
      step3Num: "03",
      step3Title: "Receive PDF reports",
      step3Desc:
        "Schedule weekly or monthly delivery, or trigger a manual send at any time. The PDF report includes all progress charts and statistics.",
      step3D1: "PDF report with all charts",
      step3D2: "Automatic weekly or monthly delivery",
      step3D3: "Manual trigger at any time",
      note: "🔒 Your adult data and child data are strictly separated. No child personal data is shared with third parties.",
    },
    tips: {
      pill: "💡 Tips",
      title: "Getting started right",
      subline:
        "Four simple habits to help your child get the most out of Erudia from day one.",
      tip1Title: "Start with Easy",
      tip1Desc:
        "Even children who think they're advanced will be surprised. Building confidence on Easy before moving to Medium — that's the recipe for lasting learning.",
      tip2Title: "Daily challenge first",
      tip2Desc:
        "Make it a morning or evening habit. 20 questions = 5 minutes max. Consistency builds progress — far more than long sessions.",
      tip3Title: "Challenge the whole family",
      tip3Desc:
        "Duel mode works between child and parent. A fun way to play together from separate devices — and to show that learning is fun at any age.",
      tip4Title: "Install as a PWA",
      tip4Desc:
        "On mobile, use 'Add to Home Screen' for a native experience — and guaranteed offline mode. Works on both iOS and Android.",
    },
    offline: {
      pill: "📡 Offline mode",
      title: "It works everywhere.",
      titleAccent: "Really everywhere.",
      para1:
        "Erudia is a PWA (Progressive Web App). Once visited, the app caches everything needed to work without a connection — questions, interface, sounds.",
      para2:
        "On the metro, in the car, in the mountains, at a friend's without WiFi — the quizzes always work. No frustration for your child, no interruption.",
      step1Title: "First visit with connection",
      step1Desc: "The app caches the questions and interface automatically.",
      step2Title: "Airplane mode, no problem",
      step2Desc: "The child plays normally. Scores and badges saved locally.",
      step3Title: "Back online → sync",
      step3Desc: "Data syncs automatically. Nothing is lost.",
      sc1Title: "At the beach",
      sc1Desc: "No 4G, no WiFi — the app runs perfectly",
      sc1Status: "✓ OK",
      sc2Title: "On the train",
      sc2Desc: "Tunnel or dead zone — the quiz keeps going",
      sc2Status: "✓ OK",
      sc3Title: "Camping",
      sc3Desc: "Scores saved locally, synced on return",
      sc3Status: "⟳ Syncs on connection",
      sc4Title: "Airplane mode",
      sc4Desc: "Questions cached — available immediately",
      sc4Status: "📦 Cached",
    },
    cta: {
      title: "You know everything.",
      titleAccent: "Go for it.",
      subline:
        "30 seconds to create a child profile. Just a child who learns while having fun.",
      btnPrimary: "🚀 Create a child profile",
      btnSecondary: "See pricing",
      reassure: "✓ Free · ✓ No ads · ✓ COPPA compliant · ✓ Offline",
    },
  },

  // ── Pricing ──────────────────────────────────────────────────
  pricing: {
    hero: {
      pill: "💳 Pricing",
      title: "An educational quiz with no ads — simple and transparent.",
      subline:
        "A fully playable free plan. One premium plan. No hidden tiers, no surprise renewals.",
      billingMonthly: "Monthly",
      billingAnnual: "6 months",
      billingSavings: "Save €1.95",
    },
    cards: {
      title: "Our plans",
      freeLabel: "Free",
      freePrice: "€0",
      freePeriod: "Forever",
      freeCta: "Start for free",
      freeReassure: "",
      freeFeaturesTitle: "What's included in the free plan",
      freeF1: "3 quiz categories (Science, History, Heroes)",
      freeF2: "20 questions per session",
      freeF3: "Full badges & rewards system",
      freeF4: "Daily challenge (XP, titles, Streak Shields)",
      freeF5: "Offline mode (PWA)",
      freeF6: "Bilingual FR / EN",
      freeF7: "1 child profile",
      freeF8: "Cloud history: last 10 sessions",
      freeF9: "Basic parental controls",
      freeDis1: "Additional categories (6)",
      freeDis2: "Advanced parental dashboard",
      premiumBadge: "",
      premiumLabel: "Erudia+",
      premiumPriceM: "€1.99",
      premiumPriceA: "€1.66",
      premiumPeriodM: "/ month",
      premiumPeriodA: "/ month (billed every 6 months)",
      premiumSavings: "→ €9.99 / 6 months — save €1.95",
      premiumSavingsAmount: "€1.95 saved",
      premiumCta: "Switch to Erudia+",
      premiumReassure: "Cancel anytime",
      premiumFeaturesTitle: "Everything in free, plus:",
      premiumF1: "All categories — 9 in total",
      premiumF2: "Exclusive theme packs (Space, Mythology…)",
      premiumF3: "Premium DiceBear avatars (4 extra styles)",
      premiumF4: "Unlimited child profiles",
      premiumF5: "Unlimited cloud history",
      premiumF6: "Advanced parental dashboard (charts, trends)",
      premiumF7: "Advanced goals by category / week",
      premiumF8: "PDF reports — automatic weekly / monthly",
      premiumF9: "Personalised learning recommendations",
      stripe:
        "🔒 Secure payment via Stripe · Full refund within 14 days · Data hosted in Europe",
      priceGuaranteeTitle: "Price locked for life: €1.99/month",
      priceGuaranteeBody:
        "This price is final. No matter what features we add in the coming months, your price will never change.",
    },
    value: {
      pill: "💎 What you get",
      title: "A subscription that truly pays off",
      subline:
        "No crippled features. No surprises. Just content that grows with your child.",
      c1Title: "Unlimited over time",
      c1Desc:
        "No limited sessions, no exhausted questions. The child plays as much as they want, every day. Content renews with daily challenges.",
      c1Stat: "∞ games",
      c2Title: "The whole family",
      c2Desc:
        "Erudia+ covers unlimited child profiles. Brothers, sisters, cousins — one subscription covers everyone, no extra charge.",
      c2Stat: "∞ profiles",
      c3Title: "Everywhere, always",
      c3Desc:
        "Offline mode included from the free plan — not reserved for premium. Cars, trains, campsites: learning never stops.",
      c3Stat: "0 interruptions",
      c4Title: "Zero ads",
      c4Desc:
        "No ads, neither on free nor premium. No tracking, no child data sold. Erudia is just the game — nothing else.",
      c4Stat: "0 ads",
      analogyTitle: "A month of Erudia+ costs less than…",
      analogySub:
        "And it lasts the whole month — not just the time of a snack 😄",
      pizzaLabel: "A pizza",
      pizzaPrice: "~€8–12",
      pizzaDuration: "one evening",
      coffeeLabel: "Two coffees",
      coffeePrice: "~€5–6",
      coffeeDuration: "one morning",
      bookLabel: "A paperback",
      bookPrice: "~€6–9",
      bookDuration: "a few hours",
      movieLabel: "A VOD film",
      moviePrice: "~€4–6",
      movieDuration: "once",
      erudiaLabel: "Erudia+",
      erudiaPrice: "€1.99",
      erudiaDuration: "all month ✨",
    },
    faqBilling: {
      pill: "❓ Billing FAQ",
      title: "Questions about pricing",
      q1: "Can I change plans at any time?",
      a1: "Yes, at any time. You can switch from Free to Erudia+ or cancel your subscription from your admin panel. Changes take effect immediately or at the end of the billing cycle depending on the case.",
      q2: "How does billing work?",
      a2: "Monthly or annual depending on your choice, with automatic renewal. You receive a reminder email 7 days before each renewal. You can cancel at any time before the renewal date.",
      q3: "What if I'm not satisfied?",
      a3: "Full refund within 14 days of subscribing — no questions and no complicated form. Simply send an email to contact@erudia.app with your Stripe order ID.",
      q4: "Is a credit card required for the free plan?",
      a4: "No, absolutely not. The free plan requires no payment information. You create a child profile directly in the app with no commitment whatsoever.",
      q5: "How many children does Erudia+ cover?",
      a5: "Erudia+ allows unlimited child profiles under one admin account. Perfect for families with multiple children — one subscription for everyone.",
      q6: "Is there a trial period for Erudia+?",
      a6: "Yes — 7 free trial days on Erudia+, no credit card required. At the end of the trial, you choose whether to continue or not. No automatic charge without your explicit agreement.",
    },
    guarantee: {
      g1Title: "Secure payment",
      g1Desc:
        "Stripe handles all payments. Erudia never stores your banking details — not your card number, not your bank account.",
      g2Title: "14-day refund",
      g2Desc:
        "Not satisfied within 14 days? Full refund, no questions, no complicated form. One email is all it takes.",
      g3Title: "Easy cancellation",
      g3Desc:
        "Cancel at any time from your admin panel. No form, no email to send. Two clicks, that's it.",
    },
    cta: {
      title: "Your child deserves",
      titleAccent: "the best start",
      sub: "Start for free today — no credit card, no commitment. Upgrade to Erudia+ when you're ready.",
      btnPrimary: "Try for free",
      btnSecondary: "Start Erudia+ — €4.99/month",
      reassure1: "7-day free trial",
      reassure2: "14-day refund",
      reassure3: "Cancel in 2 clicks",
      reassure4: "Zero ads",
    },
  },

  // ── FAQ ──────────────────────────────────────────────────────
  faq: {
    hero: {
      pill: "❓ Help & FAQ",
      title: "Questions about Erudia,",
      titleAccent: "the offline quiz app.",
      subline:
        "All the answers about how it works, subscriptions, children's data privacy, and offline mode.",
      searchPlaceholder: "Search a question…",
      resultCount: '{n} result(s) for "{q}"',
      noResult: 'No results for "{q}"',
    },
    categories: [
      { id: "all", emoji: "🔍", label: "All questions" },
      { id: "safety", emoji: "🔒", label: "Safety & privacy" },
      { id: "content", emoji: "📚", label: "Learning content" },
      { id: "offline", emoji: "📡", label: "Offline mode" },
      { id: "account", emoji: "👤", label: "Account & profile" },
      { id: "parent", emoji: "👨‍👩‍👧", label: "Parent space" },
      { id: "billing", emoji: "💳", label: "Subscription & payment" },
      { id: "technical", emoji: "⚙️", label: "Technical" },
    ],
    items: [
      {
        id: "safety-1",
        category: "safety",
        question: "Is the app safe for my child?",
        answer:
          "Yes. Erudia collects no personal data about your child — no real name, no email, no photo. The child plays with a username and avatar of their choosing. The app is designed in compliance with GDPR and the COPPA standard (USA). No advertising, no third-party trackers.",
      },
      {
        id: "safety-2",
        category: "safety",
        question: "Does Erudia collect data about my child?",
        answer:
          "No. The child profile contains only a username, an avatar (generated image, not a real photo), and scores/badges stored locally. No child email. The adult email is only used in the parent space, protected by Supabase authentication.",
      },
      {
        id: "safety-3",
        category: "safety",
        question: "Are there ads in the app?",
        answer:
          "None. Zero ads, zero trackers, zero data reselling. Erudia's business model relies solely on the Erudia+ subscription — not advertising.",
      },
      {
        id: "safety-4",
        category: "safety",
        question: "Can my child interact with other users?",
        answer:
          "Erudia offers an async duel mode (Erudia+): your child can share a 6-character code with someone close to play the same questions and compare scores. There is no chat, no messaging, no social network. Activating this mode requires parental approval from the admin panel.",
      },
      {
        id: "content-1",
        category: "content",
        question: "Which subjects are covered?",
        answer:
          "Free version: Science (300 questions), History (500 questions), Heroes (75 questions). Erudia+ adds Sport, Geography, Culture and Art — 7 categories in total. All questions are available in French and English.",
      },
      {
        id: "content-2",
        category: "content",
        question: "Is the content age-appropriate for my child?",
        answer:
          "The interface is designed for ages 6–11: large buttons, icons, maximum readability. Content offers 3 levels (Easy, Medium, Hard) — the Hard level deliberately goes beyond primary school to offer a real long-term challenge.",
      },
      {
        id: "content-3",
        category: "content",
        question: "Are the questions aligned with school curricula?",
        answer:
          "Yes. Questions are pedagogically validated against the French curriculum (CP → Grade 6) and the international curriculum (Grade 1 → 6). The Hard level covers up to Grade 8 to offer progressive challenge.",
      },
      {
        id: "content-4",
        category: "content",
        question: "How many questions are available?",
        answer:
          "Over 800 questions at launch, spread across 3 free categories in FR and EN. The catalogue is regularly expanded. Erudia+ adds several hundred additional questions.",
      },
      {
        id: "content-5",
        category: "content",
        question: "Are the questions available in English?",
        answer:
          "Yes, all questions and the full interface are available in French and English from day one. Perfect for bilingual families or language immersion.",
      },
      {
        id: "offline-1",
        category: "offline",
        question: "Can we really play without internet?",
        answer:
          "Yes. Erudia is a PWA (Progressive Web App) that caches the questions and interface from the first visit. In airplane mode, in a tunnel, or in a dead zone — the app works normally.",
      },
      {
        id: "offline-2",
        category: "offline",
        question: "How do I install the app offline?",
        answer:
          "On iOS: open Erudia in Safari → 'Share' → 'Add to Home Screen'. On Android: Chrome → menu (⋮) → 'Add to Home Screen'. On desktop: Chrome shows an install icon in the address bar. After installation, the app works like a native app.",
      },
      {
        id: "offline-3",
        category: "offline",
        question: "Are scores lost if I play offline?",
        answer:
          "No. Scores and badges are saved locally (localStorage). As soon as the connection is restored, syncing with Supabase happens automatically in the background — no action required from you.",
      },
      {
        id: "offline-4",
        category: "offline",
        question: "Do I need to be connected to unlock Erudia+?",
        answer:
          "An internet connection is needed for the purchase and premium status verification. Once Erudia+ is activated, you can play offline with all unlocked features.",
      },
      {
        id: "account-1",
        category: "account",
        question: "Do I need to create an account to play?",
        answer:
          "No. Just choose a username and avatar — no email, no password for the child. The profile is stored locally and synced in the background with Supabase if you're connected.",
      },
      {
        id: "account-2",
        category: "account",
        question: "Can we have multiple child profiles?",
        answer:
          "Free version: 1 profile per device. With Erudia+: unlimited profiles, ideal for families with multiple children or for playing on multiple devices.",
      },
      {
        id: "account-3",
        category: "account",
        question: "How do I change the child's avatar or username?",
        answer:
          "From the child's Profile screen, an edit button lets you change the username and choose a new avatar from the gallery. The change is immediate and saved locally.",
      },
      {
        id: "account-4",
        category: "account",
        question: "What happens if I change device?",
        answer:
          "If Supabase sync is active (adult account created), all scores, badges and the profile are accessible from any device. Without sync, data stays on the original device.",
      },
      {
        id: "parent-1",
        category: "parent",
        question: "How do I access the parent space?",
        answer:
          "A discreet 'Parent space' button at the bottom of the child profile gives access to admin. Access requires Supabase authentication (email + password or Google). No separate parent account needed.",
      },
      {
        id: "parent-2",
        category: "parent",
        question: "What can I see in the parent space?",
        answer:
          "Scores by category, streaks, badges earned, number of games played, daily goal and its status. With Erudia+, also access progress charts and personalised learning recommendations.",
      },
      {
        id: "parent-3",
        category: "parent",
        question: "Can I receive reports by email?",
        answer:
          "Yes, with Erudia+. From the admin panel, you can configure automatic weekly or monthly PDF report delivery, or download/send it manually at any time.",
      },
      {
        id: "parent-4",
        category: "parent",
        question: "How do I set a daily goal?",
        answer:
          "In the admin panel, you choose a goal (e.g. 20 correct answers per day). The app tracks this goal and can send an email notification at end of day if the goal is not reached.",
      },
      {
        id: "billing-1",
        category: "billing",
        question: "Does the subscription renew automatically?",
        answer:
          "Yes, monthly or annual depending on your choice. A reminder email is sent 7 days before renewal. You can cancel at any time — you keep Erudia+ access until the end of the paid period.",
      },
      {
        id: "billing-2",
        category: "billing",
        question: "How do I cancel my subscription?",
        answer:
          "In the admin panel → Subscription section → Cancel button. Cancellation is instant, no form or email needed. You retain access to premium features until the end of the current cycle.",
      },
      {
        id: "billing-3",
        category: "billing",
        question: "Can I get a refund?",
        answer:
          "Yes, full refund within 14 days of purchase, no conditions. Send the Stripe order confirmation email to contact@erudia.app — processed within 5 business days.",
      },
      {
        id: "billing-4",
        category: "billing",
        question: "Is my payment data secure?",
        answer:
          "Erudia uses Stripe, the world leader in online payments. Erudia never stores your banking details. All transactions are encrypted and PCI DSS compliant.",
      },
      {
        id: "technical-1",
        category: "technical",
        question: "Which devices does Erudia work on?",
        answer:
          "All modern browsers (Chrome, Safari, Firefox, Edge), mobile iOS 14+, Android 8+, tablet, desktop. Erudia is a PWA — no need to go through the App Store or Play Store.",
      },
      {
        id: "technical-2",
        category: "technical",
        question: "What is the app size?",
        answer:
          "2 to 4 MB of initial cache (questions + interface). Unlike a native app, storage space is minimal and no store installation is needed.",
      },
      {
        id: "technical-3",
        category: "technical",
        question: "Does the app work on iPhone/iPad?",
        answer:
          "Yes, Erudia is optimised for Safari iOS 14+. For the best experience, add the app to your home screen via Safari. Note: iOS has some limitations vs Android (notably push notifications).",
      },
      {
        id: "technical-4",
        category: "technical",
        question: "Is my data hosted in Europe?",
        answer:
          "Yes. Supabase is configured on the Europe (Frankfurt) region. Your data does not leave the European Union. Erudia is GDPR compliant.",
      },
    ],
    empty: {
      noMatch: "No question matches your search.",
      tryOther: "Try another term or",
      contactLink: "contact us",
    },
    contact: {
      title: "Can't find it?",
      subline: "Johan replies personally to every message.",
      cta: "Write to Johan →",
    },
    cta: {
      title: "Ready to try Erudia?",
      subline: "Free to start. 30 seconds to create a profile.",
      btnPrimary: "🚀 Try for free",
      btnSecondary: "See pricing",
      reassure: "✓ Free · ✓ No ads · ✓ COPPA · ✓ Offline",
    },
  },

  // ── Contact ──────────────────────────────────────────────────
  contact: {
    hero: {
      pill: "Contact",
      title: "Got a question?",
      titleAccent: "I'll read it.",
      subline:
        "It's me, Johan. No customer service, no bot. If you write to me, I'm the one reading it.",
      emailLabel: "Email",
      studioLabel: "Studio",
      locationLabel: "Location",
      locationValue: "South of France 🌞",
      responseNote: "I reply within 48h — in French or English.",
    },
    form: {
      heading: "Write to me",
      sub: "I read everything. Really.",
      nameLabel: "First name",
      namePh: "Marie",
      emailLabel: "Email",
      emailPh: "marie@email.com",
      subjectLabel: "Subject",
      subjectDefault: "— What's it about? —",
      messageLabel: "Message",
      messagePh: "Hi Johan…",
      submit: "Send ✈️",
      submitting: "Sending…",
      privacy: "No mailing list. No spam. Just a reply.",
      errorText: "Something went wrong. Write directly to",
      errors: {
        nameRequired: "First name is required.",
        nameMin: "First name must be at least 2 characters.",
        emailRequired: "Email is required.",
        emailInvalid: "Please enter a valid email address.",
        subjectRequired: "Please choose a subject.",
        messageRequired: "Message is required.",
        messageMin: "Message must be at least 10 characters.",
      },
      successTitle: "Got it!",
      successText: "I'll reply within 48h. Talk soon.",
      successAgain: "Send another message",
    },
    subjects: [
      { value: "", label: "— What's it about? —" },
      { value: "bug", label: "🐞 Bug or technical issue" },
      { value: "billing", label: "💳 Subscription question" },
      { value: "account", label: "👤 My account or profile" },
      { value: "content", label: "📚 Question content" },
      { value: "partner", label: "🤝 Partnership or press" },
      { value: "studio", label: "🛠️ Web / app project (johanwebstudio.fr)" },
      { value: "other", label: "💬 Other" },
    ],
    topicsHeading: "What is it about?",
    directTitle: "Prefer direct email?",
    directNote: "Same thing — I read it all.",
    bio: {
      pill: "Who is behind Erudia?",
      title: "A dad app.",
      role: "Erudia creator · Freelance dev",
      tag1: "Dad",
      tag2: "Full-stack dev",
      tag3: "Designer",
      tag4: "South of France",
      studioLabel: "Freelance studio",
      p1: "My daughter grew up in the Philippines. She speaks English, Tagalog — and French is still a bit fuzzy for her. We live between two cultures, two languages, two ways of seeing the world. When I tried to help her discover French history, European geography, science… every app I found was either English-only, dead the moment WiFi disappeared, or stuffed with ads. Not great for a 6-year-old.",
      quote:
        "\"So I did what devs do when they can't find what they're looking for. I opened VS Code.\"",
      quoteAuthor: "— Johan",
      p2: 'That\'s Erudia. Started for her, hopefully useful for you too. I\'m the only one behind it — the code, the design, the content, the support. <a href="https://johanwebstudio.fr" target="_blank" rel="noopener noreferrer">Johanwebstudio</a> is my freelance studio in the south of France. If you have a web or app project, you know where to find me.',
      photoCaption: "Just us two. 🇵🇭",
      founderAlt: "Johan, Erudia's founder",
      filleAlt: "Johan and his daughter",
    },
    cta: {
      title: "Ready to try Erudia?",
      subline: "Free to start. 30 seconds to create a profile.",
      btnPrimary: "🚀 Try for free",
      btnSecondary: "See pricing",
      reassure: "✓ Free · ✓ No ads · ✓ COPPA · ✓ Offline",
    },
  },

  // ── About ────────────────────────────────────────────────────
  about: {
    hero: {
      pill: "Our story",
      title: "An app born from a",
      titleAccent: "real need.",
      subline:
        "Erudia wasn't born from market research. It was born from a developer-dad, a half-Filipino half-French daughter, and one simple question: why doesn't an app like this exist?",
    },
    vision: {
      pill: "Our pedagogical conviction",
      title: "Why 500 questions per category?",
      subline:
        "The depth of Erudia's content isn't a marketing argument. It's a conviction.",
      blockquote:
        "A child who plays regularly should end up building real general knowledge — not just a collection of trivia.",
      p1: "That's why each category aims for 500 to 800 questions: enough so that a child who plays several times a week never sees the same questions for months, and enough to cover in depth the themes of the French national curriculum (Cycles 2 and 3).",
      p2: "Children's general knowledge is declining. Passive screens take up the time once dedicated to reading, board games, and encyclopedias. Erudia doesn't claim to solve this alone — but it explicitly positions itself as a tool that requires knowing to progress, not just clicking.",
      stat1Value: "500–800",
      stat1Label: "questions per category",
      stat2Value: "20",
      stat2Label: "thematic categories",
      stat3Value: "Cycles 2 & 3",
      stat3Label: "curriculum covered",
    },
    fle: {
      pill: "English version",
      title: "The EN version is not a translation.",
      subline:
        "It's a standalone product, designed for a very specific profile.",
      p1: "Erudia's English version was designed for an English-speaking child who needs to integrate the French cultural reference — the history of France, French geography, the institutions of the Republic — because they are going to live, study or grow up in France.",
      p2: "It's not FLE in the strict sense (learning grammar or vocabulary). It's a preparation for the French cultural and academic framework, delivered in the language the child already masters: English.",
      quote:
        "This vision comes directly from the founder's own experience: preparing his daughter for a return to France after a childhood in the Philippines — giving her the cultural and historical references she couldn't acquire naturally.",
      pillFeature1: "Explained in English",
      pillFeature2: "French culture",
      pillFeature3: "Cycles 2–3 curriculum",
      pillFeature4: "Strong differentiator",
      card1Title: "Built for bilingual families",
      card1Text:
        "Franco-foreign children, expat families, adopted children — Erudia EN gives them French cultural references in their natural language.",
      card2Title: "Not a translation, an adaptation",
      card2Text:
        "Every EN category is calibrated for what a child arriving in France needs to know — from the perspective of someone not yet immersed in that culture.",
      card3Title: "A strong differentiator",
      card3Text:
        "No equivalent tool exists in the English-speaking market. Erudia positions itself as the reference for preparing children for the French academic framework in English.",
    },
    cta: {
      title: "Try Erudia yourself.",
      subline: "Free to start. Your child is playing in 30 seconds.",
      btnPrimary: "Play for free",
      btnSecondary: "See pricing",
    },
  },

  // ── Legal ──────────────────────────────────────────────────────
  legal: {
    lastUpdated: "Last updated: March 26, 2026",
    backLink: "← Back to home",

    mentions: {
      title: "Legal Notice",
      subtitle:
        "Mandatory legal information for the erudia.app website and the app.erudia.app application.",
      sections: [
        {
          heading: "Publisher",
          paragraphs: [
            "The erudia.app website and app.erudia.app application are published by Johan Callens, freelance developer — Johanwebstudio, based in the south of France.",
            "Contact: contact@erudia.app",
          ],
        },
        {
          heading: "Publication Director",
          paragraphs: ["Johan Callens — contact@erudia.app"],
        },
        {
          heading: "Hosting",
          paragraphs: [
            "The application is hosted by Vercel Inc., 340 Pine Street Suite 603, San Francisco, CA 94104, USA — vercel.com.",
            "Database and authentication are handled by Supabase Inc., Europe infrastructure (Frankfurt, Germany).",
          ],
        },
        {
          heading: "Intellectual Property",
          paragraphs: [
            "All content on Erudia (texts, visuals, questions, logo, Nova mascot) is the exclusive property of Johan Callens / Johanwebstudio, unless otherwise stated.",
            "Any reproduction, distribution or modification without prior written authorisation is strictly prohibited.",
          ],
        },
        {
          heading: "Personal Data",
          paragraphs: [
            "Erudia only collects adults' email addresses for account management and subscription purposes. No identifying data related to children is collected.",
            "For more information, please see our Privacy Policy.",
          ],
        },
        {
          heading: "Cookies",
          paragraphs: [
            "The erudia.app landing page uses Google Analytics 4 (GA4), an audience measurement tool operated by Google Ireland Ltd. This service sets an analytics cookie only after your explicit consent via the banner shown on your first visit.",
            'If you decline or dismiss the banner, no analytics cookie is set and GA4 is not activated. You can change your choice at any time via the "Cookie settings" link in the footer.',
            "Cookies used — _ga (Google Analytics, 13 months): anonymously distinguish users. _ga_XXXXXXXX (Google Analytics, 13 months): maintain GA4 session state. erudia_consent (first-party, 13 months): remember your consent choice.",
            "The app.erudia.app application uses only strictly necessary session cookies for authentication (Supabase Auth). These cookies are exempt from consent requirements.",
          ],
        },
      ],
    },

    privacy: {
      title: "Privacy Policy",
      subtitle:
        "Erudia is committed to protecting users' privacy, especially children's. This policy details the data we collect and your rights.",
      sections: [
        {
          heading: "Data Controller",
          paragraphs: [
            "Johan Callens — Johanwebstudio — South of France",
            "DPO contact: contact@erudia.app",
          ],
        },
        {
          heading: "Data Collected",
          paragraphs: [
            "Adult data (parent or guardian account): email address, login history, subscription information managed via Stripe (no bank card number is stored by Erudia).",
            "Child data: username only (freely chosen by the adult), game progress (scores, badges, streaks). No real name, no child email, no data directly identifying the child is collected.",
          ],
        },
        {
          heading: "Purpose and Legal Basis (GDPR)",
          paragraphs: [
            "Account authentication and management — legal basis: contract performance.",
            "Erudia+ subscription management — legal basis: contract performance.",
            "Service improvement and aggregated statistics — legal basis: legitimate interest.",
            "No data is used for advertising purposes or sold to third parties.",
          ],
        },
        {
          heading: "Retention Period",
          paragraphs: [
            "Data is retained for the duration of the active account. Upon account deletion, personal data is deleted within 30 days.",
          ],
        },
        {
          heading: "Sub-processors",
          paragraphs: [
            "Supabase Inc. — database and authentication — Europe infrastructure (Frankfurt, Germany).",
            "Vercel Inc. — application hosting — covered by standard contractual clauses approved by the European Commission.",
            "Stripe Inc. — payment processing — PCI DSS level 1 certified.",
          ],
        },
        {
          heading: "Your Rights (GDPR)",
          paragraphs: [
            "Under the General Data Protection Regulation (GDPR), you have the following rights: access, rectification, erasure, portability, objection and restriction of processing.",
            "To exercise these rights, contact us at contact@erudia.app. Response time: maximum 30 days. If no response, you may contact the relevant data protection authority.",
          ],
        },
        {
          heading: "Cookies and Local Storage",
          paragraphs: [
            "The erudia.app landing page uses Google Analytics 4 (legal basis: consent, Art. 6.1.a GDPR). GA4 is only activated after explicit acceptance via the cookie banner. If declined, no third-party cookie is set.",
            "The consent cookie erudia_consent (first-party, 13 months) records your choice: anonymous identifier, date, policy version. No personally identifiable information is stored in it.",
            "The app.erudia.app application uses a Supabase Auth session cookie (strictly necessary, exempt from consent under the ePrivacy directive) and browser-local storage (localStorage, IndexedDB) for offline game progress and language preferences.",
            "No advertising or profiling cookies are used on either domain.",
          ],
        },
      ],
    },

    terms: {
      title: "Terms of Service",
      subtitle:
        "By using Erudia, you agree to these terms. Please read them carefully.",
      sections: [
        {
          heading: "1. Purpose and Acceptance",
          paragraphs: [
            "These Terms of Service govern access to and use of the Erudia application, available at app.erudia.app, developed and published by Johan Callens — Johanwebstudio.",
            "By creating a profile or subscribing to Erudia+, you unconditionally accept these Terms. If you do not accept, please do not use the application.",
          ],
        },
        {
          heading: "2. Service Description",
          paragraphs: [
            "Erudia is a Progressive Web App (PWA) educational quiz for children aged 6–11. It is accessible from any modern browser with no mandatory installation.",
            "The service has two tiers: a free plan including 3 question categories, and a premium Erudia+ subscription giving access to all categories and advanced features.",
          ],
        },
        {
          heading: "3. Account and Access",
          paragraphs: [
            "Creating a child profile (username + avatar) is free. Creating an adult account (email + password or Google sign-in) is required to access the parent panel and subscribe to Erudia+.",
            "Users are responsible for keeping their credentials confidential. Any fraudulent account use must be reported to contact@erudia.app.",
          ],
        },
        {
          heading: "4. Erudia+ Subscription",
          paragraphs: [
            "Erudia+ is available monthly (€1.99/month) or semi-annually (€9.99/6 months). Payment is processed securely by Stripe.",
            "The subscription renews automatically. A reminder email is sent 7 days before renewal. Users can cancel at any time from the admin panel — premium access is maintained until the end of the paid period.",
            "Erudia guarantees a full refund within 14 days of purchase, no questions asked. Send your Stripe order confirmation to contact@erudia.app.",
          ],
        },
        {
          heading: "5. Intellectual Property",
          paragraphs: [
            "All Erudia content (questions, texts, visuals, Nova mascot, interface, source code) is protected by copyright and intellectual property law, for the benefit of Johan Callens / Johanwebstudio.",
            "Any unauthorised reproduction, modification, distribution or commercial exploitation is prohibited.",
          ],
        },
        {
          heading: "6. Limitation of Liability",
          paragraphs: [
            'Erudia is provided "as is". Johanwebstudio strives to keep the service available but cannot guarantee uninterrupted availability.',
            "Johanwebstudio shall not be liable for loss of progress data stored locally. Creating an adult account is recommended to enable sync and protect progress.",
          ],
        },
        {
          heading: "7. Termination",
          paragraphs: [
            "Users can delete their account at any time from the admin panel. Deletion results in permanent loss of the profile and progress. Personal data is erased within 30 days.",
          ],
        },
        {
          heading: "8. Changes to Terms",
          paragraphs: [
            "Johan Callens reserves the right to modify these Terms at any time. Users will be notified by email of any substantial changes.",
            "Continued use of the service after notification constitutes acceptance of the updated Terms.",
          ],
        },
        {
          heading: "9. Governing Law",
          paragraphs: [
            "These Terms are governed by French law. In the event of a dispute, and failing amicable resolution, the competent courts shall be those of the publisher's place of domicile.",
            "For any claim or question: contact@erudia.app.",
          ],
        },
      ],
    },
  },
};
