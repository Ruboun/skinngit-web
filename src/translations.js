// translations.js — EN & CZ content for instrait landing page

const translations = {
  en: {
    // ── Nav ──
    nav: {
      how: 'How it works',
      features: 'Features',
      community: 'Community',
      appStore: 'App Store',
      googlePlaySoon: 'Google Play',
      startWeb: 'Launch Web App',
    },

    // ── Hero ──
    hero: {
      badge: 'Web App & Android live now · iOS coming soon',
      h1: 'Stop setting goals.',
      h1accent: 'Start keeping them.',
      sub: 'instrait seals your commitments with no exit route — pledge real capital, set a strict deadline, and execute under the pressure of the strait. Available on web and Android today.',
      btnIos: 'iOS — Coming Soon',
      btnAndroid: 'Get it on Google Play',
      btnWeb: 'Launch Web App',
      fine: 'Every feature is free · A card is only needed for money pledges',
      trustPayments: 'Payments by',
      trustSyncs: 'Syncs with',
      screenLabels: [
        'Your day in one place',
        'Habits you want to tick off',
        'A goal broken into steps',
        'Strait Score and your DNA',
        'Social Hub',
      ],
    },

    // ── Slogan ──
    slogan: {
      prefix: 'Your goals cost you',
      faded: 'nothing.',
      suffix: "That's the problem.",
    },

    // ── Ecosystem (B) ──
    showcase: {
      label: 'See it in action',
      h2: 'This is the real app.',
      sub: 'No mock-ups. Six short recordings of what you get after signing up.',
      play: 'Play recording',
      note: 'Recorded in the web app with a demo account. Food, workouts and Mind reach Google Play with the next update.',
      items: [
        { title: 'Your day', desc: 'Tasks, goal steps and habits in one list. Tick them off as you go.' },
        { title: 'Goal with a plan', desc: 'Milestones, dated steps and what is still at stake. Every finished step lowers the risk.' },
        { title: 'Strait Score', desc: 'Your DNA grows with the work you do. The score shows how well you keep your word.' },
        { title: 'Food', desc: 'Pick a food, set the amount and the rings move. You can also scan a barcode.' },
        { title: 'Workouts', desc: 'Your plan is prefilled from last time. Tick a set and carry on.' },
        { title: 'Mind', desc: 'A quick daily check-in turns into patterns: which habits go with your good days.' },
      ],
    },

    ecosystem: {
      label: 'Full ecosystem',
      h2: 'One system.\nEvery device.',
      sub: 'Your accountability engine works everywhere — in your browser and in your pocket.',
      web: {
        badge: '● Live Now',
        title: 'Web App',
        desc: 'Full-featured browser experience. Set goals, track habits, manage projects, and put money on the line — from any device with a browser.',
        cta: 'Open Web App',
        features: [
          'Complete goal, habit & project management',
          'AI Goal Planner',
          'Financial pledges via Stripe',
          'Social Hub & leaderboards',
        ],
      },
      mobile: {
        badge: 'Android Live · iOS Soon',
        title: 'iOS & Android',
        desc: 'Native mobile experience with reminders and a home screen widget. Your commitments, built for your pocket.',
        cta: 'Notify me',
        features: [
          'Habit reminders and a morning overview',
          'Home screen widget with today\'s missions',
          'Light and dark theme, English and Czech',
          'Google Calendar sync',
        ],
      },
    },

    // ── How it works ──
    how: {
      label: 'The mechanism',
      h2: 'Three steps to a different you.',
      steps: [
        {
          title: 'Define the Node',
          body: 'Create a Goal, Habit, Project, or one-off Task. Let the AI break it into milestones and daily steps automatically.',
        },
        {
          title: 'Lock the Asset',
          body: 'Pledge real capital. Miss the deadline and it\'s charged — no excuses, no extensions.',
        },
        {
          title: 'Execute the Strait',
          body: 'Once locked, the exit routes are sealed. Complete and earn a rising Strait Score. Fail and the pledge is charged.',
        },
      ],
      science: 'Loss aversion — people fight ~2× harder to avoid losing $50 than to gain it. We built the whole app around that fact.',
    },

    // ── Science Pillars (H) ──
    sciencePillars: {
      label: 'The science',
      h2: 'Why instrait works\nwhen willpower doesn\'t.',
      pillars: [
        {
          title: 'Loss Aversion',
          desc: 'People fight ~2× harder to avoid losing $50 than to gain it. Every pledge you set activates this hardwired circuit.',
          ref: 'Kahneman & Tversky, 1979',
        },
        {
          title: 'Commitment Devices',
          desc: 'Pre-committing your future self to a goal removes the temptation to quit when things get hard.',
          ref: 'Thaler & Benartzi, 2004',
        },
        {
          title: 'Social Accountability',
          desc: 'Public goals with real consequences add a second engine of motivation — your reputation and relationships.',
          ref: 'Ariely et al., 2009',
        },
        {
          title: 'Habit Stacking',
          desc: 'Anchoring new habits to existing routines hijacks neural pathways so new behaviors require less willpower.',
          ref: 'Clear, Atomic Habits, 2018',
        },
      ],
    },

    // ── Features ──
    features: {
      label: 'What you get',
      h2: 'Everything you need to become\nsomeone who follows through.',
      cards: [
        {
          title: 'AI plans your entire roadmap',
          desc: 'Tell the AI your goal and experience level. Get a full milestone plan with deadlines — ready in seconds, fully editable. Already have a plan? Paste it and the AI turns it into milestones.',
          outcome: 'You stop wasting weeks trying to "figure out where to start"',
        },
        {
          title: 'Habit stacks that stick',
          desc: '"After X, I will Y" — chain habits together. Track streaks, set a pledge per missed day.',
          outcome: 'You build discipline automatically',
        },
        {
          title: 'Projects with a brainstorm canvas',
          desc: 'Dump raw ideas first. Move to "Locked In" once you\'re sure. Works for projects with an end and for ongoing ones that run in cycles.',
          outcome: 'You ship instead of planning forever',
        },
        {
          title: 'Strait Score & your Strait DNA',
          desc: 'A single number from 0 to 10,000 that tracks your follow-through across every goal, habit, and task. Your DNA shows it: it grows and glows while you keep your word, and falls apart when you don\'t. Drop too low and you enter Redemption Mode.',
          outcome: 'You face your real track record — and change it',
        },
        {
          title: 'App & website blocker',
          desc: 'Pick apps, websites and a time. During the block your phone covers them. Hold out and the day completes itself — break it and your pledge is charged at once.',
          outcome: 'You stop scrolling when you meant to work',
          tag: 'Android · next update',
        },
        {
          title: 'Food log & workouts',
          desc: 'Set goals for calories, protein, carbs and fat. Scan a barcode or photograph the nutrition table. Log your sets with ready-made or your own workout plans.',
          outcome: 'You see whether you really kept to it',
          tag: 'Web now · Android next update',
        },
        {
          title: 'Mind & journal',
          desc: 'Log energy, focus and fatigue in a few taps and see how they relate to your habits. All your journal entries in one searchable place.',
          outcome: 'You learn what actually drives you',
          tag: 'Web now · Android next update',
        },
        {
          title: 'One-off tasks. Real pledges.',
          desc: 'No long-term commitment needed. Create a single task, set a deadline, pledge money on it — done or charged. "Finish the report by Friday or $20 is gone."',
          outcome: 'You stop procrastinating on the things that matter most',
        },
        {
          title: 'Pledge money — or your score',
          desc: 'Set the amount yourself. Miss the deadline and Stripe charges it automatically. Don\'t want to risk money? Pledge Strait Score points instead.',
          outcome: 'You take deadlines seriously',
        },
        {
          title: 'Life Visions',
          desc: 'Start with who you want to become. Define your life vision and turn it into today\'s goals and habits.',
          outcome: 'Your daily actions connect to something bigger',
        },
      ],
    },

    // ── Social Hub ──
    webapp: {
      label: 'Web app',
      h2: 'Your whole life on one screen.',
      sub: 'Today, your score and the road ahead, side by side. Open it in any browser, nothing to install.',
      alt: 'The instrait dashboard on a computer: Strait DNA, today\'s missions and the life timeline',
    },

    buddies: {
      label: 'Buddy Finder',
      h2: 'Like a dating app.\nExcept you get things done.',
      sub: 'No small talk about star signs. You swipe through people by what they want to work on, and find someone to do it with.',
      steps: [
        { title: 'Say what you want to work on', desc: 'Post a short ad: the gym, running, studying, a business. Add your city or keep it online.' },
        { title: 'Swipe', desc: 'Right means “grind together”. Left means “not now” — that card comes back in two weeks.' },
        { title: 'You both picked each other?', desc: 'You become partners, can message each other and hold each other to your goals.' },
      ],
      safety: 'Cards are 18+ and opt-in: only people who are on them too can see yours. You can block or report anyone.',
      cta: 'Find a buddy',
      deck: {
        yes: 'Grind together',
        no: 'Not now',
        likesYou: 'Wants to grind with you',
        lookingFor: 'Looking for:',
        matchTitle: 'You\'re buddies!',
        matchText: 'You and {name} picked each other. You are partners now.',
        keepLooking: 'Keep looking',
        demoNote: 'Try it: drag the card. The profiles are made up, photos are illustrative (Unsplash).',
        cards: [
          { name: 'Maya', photo: 'maya', age: 27, goal: 'a gym partner, 6 a.m., three times a week', meta: 'Prague · In person' },
          { name: 'Leo', photo: 'leo', age: 31, goal: 'someone to train with for a first half marathon', meta: 'Brno · In person', likesYou: true },
          { name: 'Nina', photo: 'nina', age: 24, goal: 'a study buddy for the state exams', meta: 'Online · Daily check-in' },
          { name: 'Adam', photo: 'adam', age: 35, goal: 'a co-founder to ship an app with', meta: 'Online · Weekly check-in' },
        ],
      },
    },

    social: {
      label: 'Social Hub',
      h2: 'Accountability is a sport.\nFind your team.',
      sub: 'The Social Hub turns your private goals into public commitments — with real consequences for quitting.',
      features: [
        {
          title: 'Public Commitments Feed',
          desc: 'Post goals publicly. Your followers can like, verify, or call you out as failed — adding a shame badge to your profile.',
        },
        {
          title: 'Leaderboards',
          desc: 'See who keeps their word best by Strait Score — and who sits at the bottom of the Deepest Debt board.',
        },
        {
          title: 'Shared Challenges',
          desc: 'Share a goal with one public link. Anyone can watch your progress without an account, send a heart, guess whether you will make it — or start the same challenge.',
        },
        {
          title: 'Success & Shame Boards',
          desc: 'Your completed commitments build a Success Board visible to all. Failed ones go to the Shame Board — a powerful incentive to follow through.',
        },
      ],
    },

    // ── Testimonials (E) ──
    testimonials: {
      label: 'Early users',
      h2: 'Real people.\nReal results.',
      items: [
        {
          quote: 'I\'ve tried every habit tracker out there. Nothing stuck until I put $50 on finishing my online course. Done in 3 weeks.',
          name: 'Martin K.',
          role: 'Beta tester · Prague',
        },
        {
          quote: 'The Strait Score is brutal in the best way. Watching my number drop after skipping the gym was the push I finally needed.',
          name: 'Sarah L.',
          role: 'Beta tester · London',
        },
        {
          quote: 'Finally an app that doesn\'t let you off the hook. Knowing the money is gone for good if I quit — that changed everything.',
          name: 'Tomáš B.',
          role: 'Beta tester · Brno',
        },
      ],
    },

    // ── Comparison (F) ──
    comparison: {
      label: 'How we compare',
      h2: 'Built different.',
      sub: 'Most apps reward you for trying. instrait rewards you for doing.',
      features: [
        'Real money pledges',
        'Social accountability',
        'AI goal planning',
        'Reputation score',
        'Generous free tier',
        'Web + Mobile',
      ],
      apps: [
        { name: 'instrait', values: [true, true, true, true, true, true], highlight: true },
        { name: 'Beeminder', values: [true, false, false, false, false, true] },
        { name: 'Habitica', values: [false, true, false, false, true, true] },
        { name: 'Streaks', values: [false, false, false, false, false, false] },
      ],
      note: 'Based on publicly available feature lists. Last checked May 2025.',
    },

    // ── FAQ (I) ──
    faq: {
      label: 'FAQ',
      h2: 'Clear answers.',
      items: [
        {
          q: 'What does instrait cost?',
          a: 'Nothing. Every feature is free and there is no subscription. You only pay when you pledge money yourself and don\'t keep your commitment.',
        },
        {
          q: 'Is my money safe?',
          a: 'Yes. Payments are processed by Stripe (PCI DSS Level 1). instrait stores only a secure token — never your card number.',
        },
        {
          q: 'What happens if I fail a goal with a pledge?',
          a: 'The pledged amount is charged automatically to your card. The money goes to instrait — not to your partners or a charity.',
        },
        {
          q: 'Can I pledge money on a one-off task, not just goals?',
          a: 'Yes. Standalone Tasks let you put money on any single thing — "Finish the report by Friday or $20 is charged." No habit streak or long-term goal plan needed.',
        },
        {
          q: 'What is the Strait Score?',
          a: 'Your Strait Score is a reputation number from 0 to 10,000 that tracks your follow-through rate across all goals, habits, and tasks. Complete what you commit to and it rises. Miss deadlines and it drops. Fall too low and you enter Redemption Mode — a locked state until you prove yourself again. Completing goals also earns you achievements that are visible on your public profile.',
        },
        {
          q: 'How does the app blocker work?',
          a: 'On Android, with the next update. You turn on the accessibility service, which sees which app or website is open and covers the ones you chose during the block. What you open is never stored or sent anywhere, and you can turn the service off at any time.',
        },
        {
          q: 'What is "Locked In" mode for Projects?',
          a: 'Projects start in brainstorm mode — free-form idea dumping with no consequences. Switch to Locked In when you\'re ready to commit: deadlines activate, pledges apply, and the project appears in your accountability dashboard.',
        },
        {
          q: 'Can I remove a pledge?',
          a: 'Pledges are intentionally hard to remove — that friction is the point. The commitment needs to feel real.',
        },
        {
          q: 'Are social features mandatory?',
          a: 'No. Keep goals fully private, show them only to approved partners, or to everyone — your choice.',
        },
        {
          q: 'Who sees my goals?',
          a: 'You control visibility for every item: Private (only you), Partners (mutual accountability pairs), or Everyone. Goals are private by default. Your Strait Score, life-area progress and record of failures are visible on your profile.',
        },
      ],
    },

    // ── CTA ──
    cta: {
      h2: 'Your goals deserve consequences.',
      sub: 'Build real discipline — one committed day at a time.',
      btnIos: 'iOS — Coming Soon',
      btnWeb: 'Launch Web App',
      btnAndroid: 'Get it on Google Play',
      fine: 'Every feature free · No subscription · Payments by Stripe',
    },

    // ── Footer ──
    footer: {
      tagline: 'Execution through constraint.',
      product: 'Product',
      community: 'Community',
      legal: 'Legal',
      links: {
        how: 'How it works',
        features: 'Features',
        social: 'Social Hub',
        leaderboards: 'Leaderboards',
        privacy: 'Privacy Policy',
        terms: 'Terms of Service',
      },
      copy: 'All rights reserved.',
      madeWith: 'Built to keep you honest.',
    },
  },

  // ════════════════════════════════
  //  CZECH
  // ════════════════════════════════
  cs: {
    nav: {
      how: 'Jak to funguje',
      features: 'Funkce',
      community: 'Komunita',
      appStore: 'App Store',
      googlePlaySoon: 'Google Play',
      startWeb: 'Spustit Webovou Aplikaci',
    },

    hero: {
      badge: 'Webová aplikace a Android online · iOS brzy',
      h1: 'Přestaň si dávat cíle.',
      h1accent: 'Začni je plnit.',
      sub: 'instrait uzavře tvé závazky bez možnosti úniku — založ finanční závazek, nastav přísný termín a provedení pod tlakem průlivu. Dostupné na webu a Androidu dnes.',
      btnIos: 'iOS — Brzy k dispozici',
      btnAndroid: 'Stáhnout na Google Play',
      btnWeb: 'Spustit Webovou Aplikaci',
      fine: 'Všechny funkce zdarma · Karta je potřeba jen k finanční sázce',
      trustPayments: 'Platby přes',
      trustSyncs: 'Synchronizuje s',
      screenLabels: [
        'Celý den na jednom místě',
        'Návyky, které chceš odškrtnout',
        'Cíl rozdělený na kroky',
        'Strait Score a tvoje DNA',
        'Social Hub',
      ],
    },

    slogan: {
      prefix: 'Tvoje cíle tě nestojí',
      faded: 'nic.',
      suffix: 'To je ten problém.',
    },

    showcase: {
      label: 'Podívej se dovnitř',
      h2: 'Takhle vypadá skutečná aplikace.',
      sub: 'Žádné makety. Šest krátkých záznamů toho, co dostaneš po registraci.',
      play: 'Přehrát záznam',
      note: 'Natočeno ve webové aplikaci s ukázkovým účtem. Jídlo, tréninky a Mysl přijdou na Google Play s příští aktualizací.',
      items: [
        { title: 'Tvůj den', desc: 'Úkoly, kroky k cílům i návyky v jednom seznamu. Odškrtávej je postupně.' },
        { title: 'Cíl s plánem', desc: 'Milníky, kroky s termíny a kolik je ještě v sázce. Každý hotový krok riziko sníží.' },
        { title: 'Strait Score', desc: 'Tvoje DNA roste s odvedenou prací. Skóre ukazuje, jak držíš slovo.' },
        { title: 'Jídlo', desc: 'Vyber jídlo, zadej množství a kruhy se pohnou. Umí to i čárový kód.' },
        { title: 'Tréninky', desc: 'Plán je předvyplněný z minula. Odškrtni sérii a pokračuj.' },
        { title: 'Mysl', desc: 'Z krátkého denního záznamu vzniknou souvislosti: které návyky patří k tvým dobrým dnům.' },
      ],
    },

    ecosystem: {
      label: 'Kompletní ekosystém',
      h2: 'Jeden systém.\nKaždé zařízení.',
      sub: 'Tvůj motor zodpovědnosti funguje všude — v prohlížeči i v kapse.',
      web: {
        badge: '● Online teď',
        title: 'Webová aplikace',
        desc: 'Plnohodnotný zážitek v prohlížeči. Nastavuj cíle, sleduj návyky, spravuj projekty a drž peníze v závazku — z jakéhokoliv zařízení s prohlížečem.',
        cta: 'Otevřít webovou aplikaci',
        features: [
          'Kompletní správa cílů, návyků a projektů',
          'AI generátor plánů cílů',
          'Finanční závazky přes Stripe',
          'Social Hub & žebříčky',
        ],
      },
      mobile: {
        badge: 'Android živě · iOS brzy',
        title: 'iOS & Android',
        desc: 'Nativní mobilní zážitek s připomínkami a widgetem na ploše. Tvoje závazky, připravené pro tvoji kapsu.',
        cta: 'Notifikovat mě',
        features: [
          'Připomínky návyků a ranní přehled',
          'Widget na plochu s dnešními úkoly',
          'Světlý i tmavý vzhled, čeština i angličtina',
          'Synchronizace s Google Kalendářem',
        ],
      },
    },

    how: {
      label: 'Mechanismus',
      h2: 'Tři kroky k lepšímu sobě.',
      steps: [
        {
          title: 'Definuj cíl',
          body: 'Vytvoř Cíl, Návyk, Projekt nebo jednorázový Úkol. Nech AI rozložit ho na milníky a denní kroky automaticky.',
        },
        {
          title: 'Založ závazek',
          body: 'Dej do závazku skutečné peníze. Propásneš-li termín, bude stržena — bez výmluv, bez prodloužení.',
        },
        {
          title: 'Projdi průlivem',
          body: 'Jakmile jsi zavázán, cesty zpět jsou uzavřeny. Splň a tvůj Strait Score poroste. Selžeš a sázka se strhne.',
        },
      ],
      science: 'Averze ke ztrátě — lidé bojují ~2× silněji, aby nepřišli o 50 $, než aby je získali. Na tom jsme postavili celou aplikaci.',
    },

    sciencePillars: {
      label: 'Věda za aplikací',
      h2: 'Proč instrait funguje,\nkdyž vůle nestačí.',
      pillars: [
        {
          title: 'Averze ke ztrátě',
          desc: 'Lidé bojují ~2× silněji, aby nepřišli o 50 $, než aby je získali. Každý závazek aktivuje tento pevně zapojený obvod.',
          ref: 'Kahneman & Tversky, 1979',
        },
        {
          title: 'Závazkové nástroje',
          desc: 'Předběžný závazek budoucího já odstraňuje pokušení vzdát se ve chvíli, kdy je to těžké.',
          ref: 'Thaler & Benartzi, 2004',
        },
        {
          title: 'Sociální zodpovědnost',
          desc: 'Veřejné cíle s reálnými důsledky přidávají druhý motor motivace — tvoji reputaci a vztahy.',
          ref: 'Ariely et al., 2009',
        },
        {
          title: 'Řetězení návyků',
          desc: 'Připojení nových návyků k existujícím rutinám využívá nervové dráhy, takže nové chování vyžaduje méně vůle.',
          ref: 'Clear, Atomic Habits, 2018',
        },
      ],
    },

    features: {
      label: 'Co získáš',
      h2: 'Vše, co potřebuješ, aby ses stal\nněkým, kdo dodržuje slovo.',
      cards: [
        {
          title: 'AI naplánuje celou tvoji cestu',
          desc: 'Řekni AI svůj cíl a úroveň zkušeností. Získej kompletní plán milníků s termíny — připravený za vteřiny, plně editovatelný. Už plán máš? Vlož ho a AI z něj udělá milníky.',
          outcome: 'Přestaneš ztrácet týdny přemýšlením, „kde vůbec začít"',
        },
        {
          title: 'Návykové řetězy, které skutečně fungují',
          desc: '„Po X udělám Y" — propoj návyky dohromady. Sleduj série, nastav závazek za každý promarněný den.',
          outcome: 'Disciplínu si vybuduješ automaticky',
        },
        {
          title: 'Projekty s brainstorming plátnem',
          desc: 'Nejdřív vyhoď hrubé nápady. Přejdi do fáze „Zamčeno", jakmile si jsi jistý. Funguje pro projekty s koncem i pro průběžné, které běží v cyklech.',
          outcome: 'Spustíš to místo věčného plánování',
        },
        {
          title: 'Strait Score a tvoje Strait DNA',
          desc: 'Jediné číslo od 0 do 10 000, které sleduje plnění přes všechny cíle, návyky a úkoly. Tvoje DNA ho ukazuje: roste a září, když držíš slovo, a rozpadá se, když ne. Klesneš-li příliš nízko, vstoupíš do Redemption Mode.',
          outcome: 'Čelíš skutečnému záznamu — a měníš ho',
        },
        {
          title: 'Blokátor aplikací a webů',
          desc: 'Vyber aplikace, weby a čas. Během bloku je telefon překryje. Vydržíš a den se splní sám — porušíš ho a sázka se strhne hned.',
          outcome: 'Přestaneš scrollovat, když chceš pracovat',
          tag: 'Android · příští aktualizace',
        },
        {
          title: 'Jídlo a tréninky',
          desc: 'Nastav si cíle pro kalorie, bílkoviny, sacharidy a tuky. Naskenuj čárový kód nebo vyfoť nutriční tabulku. Série zapisuj podle hotových i vlastních tréninkových plánů.',
          outcome: 'Uvidíš, jestli jsi to opravdu dodržel',
          tag: 'Web hned · Android příští aktualizace',
        },
        {
          title: 'Mysl a deník',
          desc: 'Pár klepnutími zapiš energii, soustředění a únavu a zjisti, jak souvisí s tvými návyky. Všechny zápisky z deníku na jednom místě s vyhledáváním.',
          outcome: 'Poznáš, co tě doopravdy žene',
          tag: 'Web hned · Android příští aktualizace',
        },
        {
          title: 'Jednorázové úkoly. Skutečné závazky.',
          desc: 'Žádný dlouhodobý závazek není potřeba. Vytvoř jednorázový úkol, nastav termín, vlož na něj peníze — splněno nebo strženo. „Dodám zprávu do pátku, nebo přijdu o 500 Kč."',
          outcome: 'Přestaneš odkládat věci, na kterých nejvíce záleží',
        },
        {
          title: 'Vsaď peníze — nebo skóre',
          desc: 'Částku si určíš sám. Propásneš termín a Stripe ji automaticky strhne. Nechceš riskovat peníze? Vsaď body Strait Score.',
          outcome: 'Termíny začneš brát vážně',
        },
        {
          title: 'Životní vize',
          desc: 'Začni tím, kým chceš být. Definuj svoji životní vizi a proměň ji v dnešní cíle a návyky.',
          outcome: 'Tvoje denní akce se propojí s něčím větším',
        },
      ],
    },

    webapp: {
      label: 'Webová aplikace',
      h2: 'Celý život na jedné obrazovce.',
      sub: 'Dnešek, tvoje skóre a cesta před tebou vedle sebe. Otevřeš ji v každém prohlížeči, nic neinstaluješ.',
      alt: 'Přehled instrait na počítači: Strait DNA, dnešní úkoly a osa života',
    },

    buddies: {
      label: 'Seznamka parťáků',
      h2: 'Seznamka pro lidi,\nkteří na sobě makají.',
      sub: 'Žádné řeči o znamení. Procházíš karty lidí podle toho, na čem chtějí makat, a najdeš někoho, s kým do toho půjdeš.',
      steps: [
        { title: 'Napiš, na čem chceš makat', desc: 'Dej si krátký inzerát: posilovna, běh, studium, byznys. Přidej město, nebo zůstaň online.' },
        { title: 'Swipuj', desc: 'Doprava znamená „makat spolu“. Doleva „teď ne“ — karta se ti za dva týdny vrátí.' },
        { title: 'Vybrali jste se navzájem?', desc: 'Jste partneři, můžete si psát a hlídat si navzájem cíle.' },
      ],
      safety: 'Karty jsou jen pro 18+ a dobrovolné: tu tvoji uvidí jen lidé, kteří jsou na nich taky. Kohokoli můžeš zablokovat nebo nahlásit.',
      cta: 'Najít parťáka',
      deck: {
        yes: 'Makat spolu',
        no: 'Teď ne',
        likesYou: 'Chce makat s tebou',
        lookingFor: 'Hledá:',
        matchTitle: 'Jste parťáci!',
        matchText: '{name} a ty jste se vybrali navzájem. Teď jste partneři.',
        keepLooking: 'Hledat dál',
        demoNote: 'Zkus si to: potáhni kartu. Profily jsou vymyšlené, fotky ilustrační (Unsplash).',
        cards: [
          { name: 'Maya', photo: 'maya', age: 27, goal: 'parťáka do posilovny, v 6 ráno, třikrát týdně', meta: 'Praha · Osobně' },
          { name: 'Leo', photo: 'leo', age: 31, goal: 'někoho na přípravu na první půlmaraton', meta: 'Brno · Osobně', likesYou: true },
          { name: 'Nina', photo: 'nina', age: 24, goal: 'parťáka ke studiu na státnice', meta: 'Online · Denní hlášení' },
          { name: 'Adam', photo: 'adam', age: 35, goal: 'spoluzakladatele, se kterým vydá aplikaci', meta: 'Online · Týdenní hlášení' },
        ],
      },
    },

    social: {
      label: 'Social Hub',
      h2: 'Zodpovědnost je sport.\nNajdi svůj tým.',
      sub: 'Social Hub promění tvoje soukromé cíle ve veřejné závazky — s reálnými důsledky za vzdání se.',
      features: [
        {
          title: 'Veřejný feed závazků',
          desc: 'Zveřejni cíle. Tvoji sledující mohou lajkovat, ověřit nebo tě označit jako selhávajícího — a přidat ti odznak hanby na profil.',
        },
        {
          title: 'Žebříčky',
          desc: 'Podívej se, kdo podle Strait Score nejlíp drží slovo — a kdo je na dně žebříčku největších dluhů.',
        },
        {
          title: 'Sdílené výzvy',
          desc: 'Sdílej cíl jedním veřejným odkazem. Kdokoli může bez účtu sledovat tvůj postup, poslat srdce, tipnout si, jestli to dáš — nebo začít stejnou výzvu.',
        },
        {
          title: 'Nástěnky úspěchu & hanby',
          desc: 'Splněné závazky budují tvou Nástěnku úspěchu viditelnou všem. Neúspěchy jdou na Nástěnku hanby — silná motivace dotáhnout to do konce.',
        },
      ],
    },

    testimonials: {
      label: 'První uživatelé',
      h2: 'Skuteční lidé.\nSkutečné výsledky.',
      items: [
        {
          quote: 'Vyzkoušel jsem každou aplikaci pro návyky. Nic nezabralo, dokud jsem nedal 50 $ na dokončení kurzu. Hotovo za 3 týdny.',
          name: 'Martin K.',
          role: 'Beta tester · Praha',
        },
        {
          quote: 'Strait Score je brutální tím nejlepším způsobem. Sledovat, jak mi číslo padá po vynechaném tréninku, byl impulz, který jsem konečně potřeboval.',
          name: 'Sarah L.',
          role: 'Beta tester · Londýn',
        },
        {
          quote: 'Konečně aplikace, která tě nenechá uniknout. Vědět, že o peníze definitivně přijdu, pokud přestanu — to změnilo vše.',
          name: 'Tomáš B.',
          role: 'Beta tester · Brno',
        },
      ],
    },

    comparison: {
      label: 'Porovnání',
      h2: 'Jinak stavěno.',
      sub: 'Většina aplikací tě odměňuje za snahu. instrait tě odměňuje za výsledky.',
      features: [
        'Závazky skutečnými penězi',
        'Sociální zodpovědnost',
        'AI plánování cílů',
        'Skóre reputace',
        'Štědrý bezplatný tarif',
        'Web + Mobilní',
      ],
      apps: [
        { name: 'instrait', values: [true, true, true, true, true, true], highlight: true },
        { name: 'Beeminder', values: [true, false, false, false, false, true] },
        { name: 'Habitica', values: [false, true, false, false, true, true] },
        { name: 'Streaks', values: [false, false, false, false, false, false] },
      ],
      note: 'Na základě veřejně dostupných informací o funkcích. Naposledy ověřeno: květen 2025.',
    },

    faq: {
      label: 'FAQ',
      h2: 'Jasné odpovědi.',
      items: [
        {
          q: 'Kolik instrait stojí?',
          a: 'Nic. Všechny funkce jsou zdarma a žádné předplatné neexistuje. Platíš jen tehdy, když si sám vsadíš peníze a závazek nesplníš.',
        },
        {
          q: 'Jsou moje peníze v bezpečí?',
          a: 'Ano. Platby zpracovává Stripe (PCI DSS Level 1). instrait ukládá pouze bezpečný token — nikdy číslo tvé karty.',
        },
        {
          q: 'Co se stane, když nesplním cíl se závazkem?',
          a: 'Vložená částka závazku je automaticky stržena z tvé karty. Peníze jdou instraitu — ne tvým partnerům ani na charitu.',
        },
        {
          q: 'Mohu vložit závazek na jednorázový úkol, ne jen na cíle?',
          a: 'Ano. Samostatné úkoly ti umožňují vložit peníze na cokoliv — „Dodám zprávu do pátku, nebo přijdu o 500 Kč." Nepotřebuješ žádnou sérii návyků ani dlouhodobý plán cílů.',
        },
        {
          q: 'Co je Strait Score?',
          a: 'Strait Score je číslo reputace od 0 do 10 000, které sleduje míru plnění tvých cílů, návyků a úkolů. Plni závazky a roste. Propásni termíny a klesá. Klesneš-li příliš nízko, vstoupíš do Redemption Mode — zamčeného stavu, dokud se neprokážeš. Plněním cílů také získáváš achievementy viditelné na tvém veřejném profilu.',
        },
        {
          q: 'Jak funguje blokátor aplikací?',
          a: 'Na Androidu, od příští aktualizace. Zapneš službu usnadnění, která vidí, jaká aplikace nebo web je otevřený, a během bloku překryje ty, které sis vybral. Co otevíráš, se nikam neukládá ani neposílá a službu můžeš kdykoli vypnout.',
        },
        {
          q: 'Co je fáze „Zamčeno" u Projektů?',
          a: 'Projekty začínají v brainstorming módu — volné vyhazování nápadů bez důsledků. Přepni do „Zamčeno", když jsi připravený se zavázat: aktivují se termíny, závazky platí a projekt se zobrazí v tvém dashboardu zodpovědnosti.',
        },
        {
          q: 'Mohu závazek odstranit?',
          a: 'Závazky jsou záměrně těžko odstranitelné — tření je smyslem. Závazek musí být skutečný.',
        },
        {
          q: 'Jsou sociální funkce povinné?',
          a: 'Ne. Cíle můžeš mít plně soukromé, ukázat je jen schváleným partnerům, nebo všem — tvoje volba.',
        },
        {
          q: 'Kdo vidí moje cíle?',
          a: 'Viditelnost kontroluješ pro každou položku: Soukromé (jen ty), Partneři (vzájemné páry zodpovědnosti), nebo Všichni. Cíle jsou ve výchozím nastavení soukromé. Na profilu je vidět tvoje Strait Score, postup v oblastech života a záznam selhání.',
        },
      ],
    },

    cta: {
      h2: 'Tvoje cíle si zaslouží důsledky.',
      sub: 'Vybuduj si skutečnou disciplínu — den po dni.',
      btnIos: 'iOS — Brzy k dispozici',
      btnWeb: 'Spustit Webovou Aplikaci',
      btnAndroid: 'Stáhnout na Google Play',
      fine: 'Všechny funkce zdarma · Bez předplatného · Platby přes Stripe',
    },

    footer: {
      tagline: 'Provedení skrze omezení.',
      product: 'Produkt',
      community: 'Komunita',
      legal: 'Právní',
      links: {
        how: 'Jak to funguje',
        features: 'Funkce',
        social: 'Social Hub',
        leaderboards: 'Žebříčky',
        privacy: 'Zásady ochrany soukromí',
        terms: 'Podmínky služby',
      },
      copy: 'Všechna práva vyhrazena.',
      madeWith: 'Postaveno, aby tě udrželo čestným.',
    },
  },
};

export default translations;
