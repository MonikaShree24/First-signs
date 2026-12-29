/**
 * All visible text for First Signs Guide lives in this file.
 * Edit translations directly under "en" (English), "ta" (Tamil), or "hi" (Hindi).
 * If a key is missing or empty in Tamil or Hindi, the app visibly falls back to English.
 *
 * Important: Do not place M-CHAT-R checklist items, scoring rules, or diagnostic labels here.
 */
window.APP_STRINGS = {
  en: {
    appName: "First Signs Guide",
    pageTitle: "First Signs Guide — Early Signs Guide for Parents",
    skipToContent: "Skip to main content",
    langGroupLabel: "Choose language",
    langNames: {
      en: "English",
      ta: "தமிழ்",
      hi: "हिन्दी"
    },
    fallbackBadge: "English text shown (translation missing)",
    navLabel: "Main sections",
    nav: {
      home: "Home",
      signs: "Signs",
      noticed: "What I noticed",
      checklist: "Checklist",
      appointment: "Appointment",
      about: "About"
    },
    voice: {
      groupLabel: "Listen to this page",
      listen: "Read aloud",
      stop: "Stop reading",
      reading: "Reading aloud…",
      noVoice: "Your phone or browser does not have a voice installed for this language.",
      unsupported: "Reading aloud is not supported in this browser."
    },
    home: {
      eyebrow: "Parent Guide · English, தமிழ், हिन्दी",
      title: "Noticing early signs together",
      intro: "Every child grows and communicates in their own time. Parents are often the first to notice small differences in how a young child looks at people, responds to their name, plays, or reacts to everyday sounds. This quiet guide helps you understand common early signs, jot down what you see at home, and prepare calm questions before speaking with a doctor.",
      reassurance: "Many children show some of these, and most do not have autism.",
      primaryCta: "Read the six signs",
      secondaryCta: "Note what I noticed",
      pathsHeading: "Where would you like to go?",
      paths: [
        {
          screen: "signs",
          title: "Six early signs",
          description: "Plain-language notes on common early differences parents look for."
        },
        {
          screen: "noticed",
          title: "What I noticed",
          description: "Simple optional prompts to write down everyday moments from home."
        },
        {
          screen: "checklist",
          title: "Official M-CHAT-R checklist",
          description: "Links to download the standard 20-question screen in your language."
        },
        {
          screen: "appointment",
          title: "Prepare for a doctor visit",
          description: "What to bring, what to ask, and a one-page printable summary."
        }
      ]
    },
    signs: {
      title: "Six early signs",
      lead: "These everyday observations can help you pay attention to how your child connects, communicates, and explores the world. No single sign tells the whole story, and children often gain skills unevenly.",
      items: [
        {
          id: "eye-contact",
          title: "Shared eye contact and smiles",
          body: "Young children often look toward a parent’s face during play, feeding, or quiet moments, and smile back when smiled at. A parent might notice that eye contact feels brief, rare, or harder to share even in calm settings."
        },
        {
          id: "name",
          title: "Responding when called",
          body: "By late infancy and toddlerhood, many children pause, turn, or look toward a familiar voice calling their name. Sometimes a child seems absorbed in their own world and regularly does not respond when called, even when hearing is fine."
        },
        {
          id: "gestures",
          title: "Everyday gestures",
          body: "Before words arrive, children commonly communicate by reaching up, waving, clapping, or showing an interesting object to a parent. Fewer back-and-forth gestures or guiding a parent’s hand instead of using gestures can be worth mentioning."
        },
        {
          id: "speech",
          title: "Sounds, words, and back-and-forth",
          body: "Children build language gradually through cooing, babbling, single words, and short phrases. It can help to check in with a doctor if speech seems slow to start, if babbling is very quiet, or if a child stops using words or sounds they used before."
        },
        {
          id: "play",
          title: "How your child plays",
          body: "Toddlers explore toys in many ways. Some parents notice a child prefers repeating the same motion over and over, lining items up closely, focusing deeply on small parts like wheels, or playing mostly alone rather than sharing a simple game."
        },
        {
          id: "senses",
          title: "Reactions to sounds, light, or touch",
          body: "Children experience the sensory world differently. Some react very strongly to everyday sounds, clothing tags, textures, or bright lights, while others seem hardly bothered by sudden noises or bumps. Strong comfort in familiar routines is also common."
        }
      ],
      closingNote: "If any of these sound familiar, you do not have to wait for everything to be clear before speaking with a pediatrician. Early conversations are simply a helpful step to support your child.",
      nextCta: "Write down what I noticed"
    },
    noticed: {
      title: "What I noticed",
      lead: "Use these prompts to note small moments from daily life in your own words. You can leave any box blank and come back to it while this page is open.",
      privacyNote: "Notes stay only in memory during this session. They are not sent anywhere and are cleared when you close or reload this page.",
      optionalLabel: "Optional",
      ageLabel: "Child’s age",
      agePlaceholder: "For example: 22 months",
      prompts: [
        {
          id: "connect",
          label: "Looking, smiling, and responding",
          hint: "How does your child react when you smile, wave, or call their name?",
          placeholder: "Write a short example, or leave blank"
        },
        {
          id: "communicate",
          label: "Communicating wants and feelings",
          hint: "What sounds, words, or gestures does your child use day to day?",
          placeholder: "Write a short example, or leave blank"
        },
        {
          id: "play",
          label: "Favourite ways to play",
          hint: "What toys, games, or routines does your child enjoy most?",
          placeholder: "Write a short example, or leave blank"
        },
        {
          id: "senses",
          label: "Sounds, touch, lights, or changes",
          hint: "Are there everyday sensations or changes in routine that feel difficult or calming?",
          placeholder: "Write a short example, or leave blank"
        },
        {
          id: "other",
          label: "Anything else on your mind",
          hint: "Questions, changes you saw over time, or notes from family members.",
          placeholder: "Write any other thoughts, or leave blank"
        }
      ],
      clearBtn: "Clear all notes",
      clearedMsg: "Your notes for this session have been cleared.",
      reviewCta: "Prepare appointment summary"
    },
    checklist: {
      title: "Official M-CHAT-R checklist",
      lead: "The M-CHAT-R is the standard 20-question parent screening tool commonly used for young children.",
      explanation: "The official checklist is made available for free download directly from the developer’s own website. Please open the link for your preferred language below, fill out the official sheet there, and follow the scoring sheet that comes with it.",
      boundariesTitle: "What this guide does not include",
      boundariesBody: "This app does not reproduce, quote, translate, or score any question from the M-CHAT-R. Keeping you on the official sheet ensures you always use the exact, unmodified wording and instructions provided by the developers.",
      linksHeading: "Download from mchatscreen.com",
      externalNote: "Opens the official developer website (mchatscreen.com) in a new tab.",
      links: [
        {
          id: "en",
          title: "English — Official M-CHAT-R",
          detail: "Go to the English M-CHAT-R/F download page on mchatscreen.com.",
          url: "https://www.mchatscreen.com/mchat-rf/"
        },
        {
          id: "ta",
          title: "Tamil (தமிழ்) — Official Translations",
          detail: "Go to the translations page on mchatscreen.com and select Tamil.",
          url: "https://www.mchatscreen.com/translations/"
        },
        {
          id: "hi",
          title: "Hindi (हिन्दी) — Official Translations",
          detail: "Go to the translations page on mchatscreen.com and select Hindi.",
          url: "https://www.mchatscreen.com/translations/"
        }
      ],
      nextStepsHeading: "After you complete it",
      nextStepsBody: "Save or print your completed official sheet and take it along to your child’s doctor or pediatrician. They can review it with you alongside your own everyday observations."
    },
    appointment: {
      title: "Appointment preparation",
      lead: "Taking a few calm notes to a doctor visit can make the conversation easier and help you remember everything you wanted to share.",
      bringTitle: "What to bring",
      bringItems: [
        "Your child’s health record, vaccination card, or growth book.",
        "Any completed official M-CHAT-R sheet you downloaded from mchatscreen.com.",
        "The printed one-page summary below with your own notes.",
        "A short phone video (optional) of an everyday moment you want to describe."
      ],
      askTitle: "Questions you can ask",
      askItems: [
        "Based on my child’s age, how do their communication and play milestones look?",
        "Should we check my child’s hearing or vision as a first step?",
        "Would you recommend a developmental evaluation or speaking with a specialist?",
        "What simple activities or support can we start at home while we follow up?",
        "When should we come back to check on progress together?"
      ],
      summaryHeading: "One-page summary for the doctor",
      summaryHint: "This section is formatted to fit cleanly onto a single printed page.",
      printBtn: "Print one-page summary",
      editNotesBtn: "Edit my notes",
      summaryTitle: "Parent Observation Summary",
      summarySubtitle: "Prepared with First Signs Guide",
      summaryAgeLabel: "Child’s age:",
      summaryNotProvided: "Not entered (write in if helpful)",
      summaryNoticedHeading: "What I noticed at home",
      summaryNoNotesYet: "No notes were entered in this session. You can write your observations in the space below before the visit.",
      summaryQuestionsHeading: "Questions to discuss",
      summaryDisclaimer: "This summary reflects a parent’s personal observations to help start a conversation with a doctor. It is not a diagnosis, a screening tool, or a score."
    },
    about: {
      title: "About this guide",
      coreLine: "This is a guide to help you decide whether to see a doctor, not a diagnosis.",
      isTitle: "What this guide is",
      isItems: [
        "A calm, plain-language overview of common early signs in English, Tamil, and Hindi.",
        "A private scratchpad to jot down everyday moments during this session.",
        "A one-page printable summary to bring to a doctor or pediatrician.",
        "A pointer to the official M-CHAT-R website so you can download the authentic sheet."
      ],
      isNotTitle: "What this guide is not",
      isNotItems: [
        "It is not a medical diagnosis, assessment, or screening result.",
        "It does not include, copy, translate, or score the M-CHAT-R checklist.",
        "It does not replace advice from a qualified doctor or pediatrician."
      ],
      privacyTitle: "Privacy",
      privacyBody: "There are no accounts, no tracking, and no analytics in this app. Your notes stay only in your browser’s memory for the current session and are cleared when you close or reload the page. Only your chosen display language is remembered for this session.",
      voiceTitle: "Reading aloud",
      voiceBody: "The Listen buttons on the Home and Signs screens use your device’s built-in speech voices (en-IN, ta-IN, or hi-IN) to read the text aloud. This app does not use a microphone and never listens to you.",
      creditTitle: "Official checklist reference",
      creditBody: "The M-CHAT-R is owned and published by its developers. Official downloads in multiple languages are provided directly at mchatscreen.com."
    },
    footer: {
      appName: "First Signs Guide"
    }
  },

  ta: {
    appName: "முதல் அறிகுறிகள் வழிகாட்டி",
    pageTitle: "முதல் அறிகுறிகள் வழிகாட்டி — பெற்றோருக்கான எளிய வழிகாட்டி",
    skipToContent: "முதன்மைப் பகுதிக்குச் செல்லவும்",
    langGroupLabel: "மொழியைத் தேர்ந்தெடுக்கவும்",
    langNames: {
      en: "English",
      ta: "தமிழ்",
      hi: "हिन्दी"
    },
    fallbackBadge: "ஆங்கில உரை காட்டப்படுகிறது (தமிழ் மொழிபெயர்ப்பு இல்லை)",
    navLabel: "முதன்மைப் பிரிவுகள்",
    nav: {
      home: "முகப்பு",
      signs: "அறிகுறிகள்",
      noticed: "நான் கவனித்தவை",
      checklist: "பட்டியல்",
      appointment: "மருத்துவர் சந்திப்பு",
      about: "பற்றி"
    },
    voice: {
      groupLabel: "இந்தப் பக்கத்தைக் கேட்கவும்",
      listen: "உரக்கப் படிக்கவும்",
      stop: "படிப்பதை நிறுத்தவும்",
      reading: "உரக்கப் படிக்கப்படுகிறது…",
      noVoice: "இந்த மொழிக்கான குரல் உங்கள் தொலைபேசி அல்லது உலாவியில் இல்லை.",
      unsupported: "இந்த உலாவியில் உரக்கப் படிக்கும் வசதி இல்லை."
    },
    home: {
      eyebrow: "பெற்றோர் வழிகாட்டி · English, தமிழ், हिन्दी",
      title: "ஆரம்ப அறிகுறிகளை அமைதியாகக் கவனிப்போம்",
      intro: "ஒவ்வொரு குழந்தையும் தன் சொந்த வேகத்தில் வளர்ந்து தொடர்பு கொள்கிறது. குழந்தை மற்றவர்களைப் பார்க்கும் விதம், பெயர் சொல்லி அழைக்கும்போது திரும்புவது, விளையாடுவது, அல்லது அன்றாட ஒலிகளுக்குப் பதில் தருவது ஆகியவற்றில் உள்ள சிறிய மாற்றங்களைப் பெற்றோரே முதலில் கவனிக்கின்றனர். பொதுவான ஆரம்ப அறிகுறிகளைப் புரிந்துகொள்ளவும், வீட்டில் நீங்கள் கவனிப்பதைக் குறித்து வைக்கவும், மருத்துவரைப் பார்க்கச் செல்லும் முன் கேள்விகளைத் தயார் செய்யவும் இந்த எளிய வழிகாட்டி உதவும்.",
      reassurance: "பல குழந்தைகள் இவற்றில் சிலவற்றைக் காட்டுகிறார்கள்; அவர்களில் பெரும்பாலானவர்களுக்கு ஆட்டிசம் இல்லை.",
      primaryCta: "ஆறு அறிகுறிகளைப் படிக்கவும்",
      secondaryCta: "நான் கவனித்தவற்றை எழுதவும்",
      pathsHeading: "எங்கு செல்ல விரும்புகிறீர்கள்?",
      paths: [
        {
          screen: "signs",
          title: "ஆறு ஆரம்ப அறிகுறிகள்",
          description: "பெற்றோர்கள் கவனிக்கும் பொதுவான ஆரம்ப மாற்றங்கள் பற்றிய எளிய விளக்கங்கள்."
        },
        {
          screen: "noticed",
          title: "நான் கவனித்தவை",
          description: "வீட்டில் நீங்கள் பார்த்த அன்றாடச் செயல்களை விருப்பம் இருந்தால் எழுதி வைக்கலாம்."
        },
        {
          screen: "checklist",
          title: "அதிகாரப்பூர்வ M-CHAT-R பட்டியல்",
          description: "உங்கள் மொழியில் 20 கேள்விகள் கொண்ட அதிகாரப்பூர்வப் பட்டியலைப் பதிவிறக்க இணைப்புகள்."
        },
        {
          screen: "appointment",
          title: "மருத்துவர் சந்திப்புக்குத் தயாராகுதல்",
          description: "எடுத்துச் செல்ல வேண்டியவை, கேட்க வேண்டிய கேள்விகள் மற்றும் ஒரு பக்கச் சுருக்கம்."
        }
      ]
    },
    signs: {
      title: "ஆறு ஆரம்ப அறிகுறிகள்",
      lead: "உங்கள் குழந்தை மற்றவர்களுடன் பழகுவது, தொடர்பு கொள்வது மற்றும் சுற்றுப்புறத்தை அறிந்துகொள்வது எப்படி என்பதைக் கவனிக்க இந்த எளிய குறிப்புகள் உதவும். ஒரே ஒரு அறிகுறி மட்டும் எதையும் உறுதி செய்யாது; குழந்தைகள் வெவ்வேறு திறன்களை வெவ்வேறு நேரங்களில் கற்றுக்கொள்கிறார்கள்.",
      items: [
        {
          id: "eye-contact",
          title: "கண் தொடர்பும் புன்னகையும்",
          body: "சிறு குழந்தைகள் விளையாடும்போதும், சாப்பிடும்போதும், அமைதியான நேரங்களிலும் பெற்றோரின் முகத்தைப் பார்ப்பதுடன், சிரிக்கும்போது பதிலுக்குச் சிரிப்பது வழக்கம். அமைதியான சூழலிலும் கண் தொடர்பு மிகக் குறைவாகவோ, மிகச் சிறிய நேரமாகவோ இருந்தால் அதைக் கவனிக்கலாம்."
        },
        {
          id: "name",
          title: "பெயர் சொல்லி அழைக்கும்போது பதில்",
          body: "பழக்கமான குரலில் பெயர் சொல்லி அழைக்கும்போது பல குழந்தைகள் திரும்பிப் பார்ப்பார்கள் அல்லது செய்வதை நிறுத்தி கவனிப்பார்கள். கேட்கும் திறன் நன்றாக இருந்தும், குழந்தை தன் உலகிலேயே மூழ்கியிருப்பதைப் போல அடிக்கடி அழைப்புக்குப் பதில் தராமல் இருக்கலாம்."
        },
        {
          id: "gestures",
          title: "அன்றாடச் சைகைகள்",
          body: "வார்த்தைகள் பேசுவதற்கு முன்பே கை நீட்டி அழைப்பது, டாட்டா காட்டுவது, கை தட்டுவது, அல்லது பிடித்த பொருளைப் பெற்றோரிடம் காட்டுவது போன்ற சைகைகளைக் குழந்தைகள் பயன்படுத்துகிறார்கள். இது போன்ற சைகைகள் குறைவாக இருப்பதோ, சைகைக்குப் பதிலாகப் பெற்றோரின் கையைப் பிடித்து இழுத்துச் செல்வதோ கவனிக்கத்தக்கது."
        },
        {
          id: "speech",
          title: "ஒலிகள், வார்த்தைகள் மற்றும் பேச்சுத் தொடர்பு",
          body: "குழந்தைகள் மழலை ஒலிகள், ஒற்றை வார்த்தைகள் மற்றும் சிறிய தொடர்கள் வழியாக மெதுவாகப் பேசக் கற்றுக்கொள்கிறார்கள். பேசுவது மிகவும் தாமதமாகத் தொடங்கினாலோ, மழலை ஒலிகள் மிகக் குறைவாக இருந்தாலோ, அல்லது முன்பு பயன்படுத்திய வார்த்தைகளையோ ஒலிகளையோ குழந்தை திடீரென நிறுத்திவிட்டாலோ மருத்துவரிடம் பேசுவது உதவும்."
        },
        {
          id: "play",
          title: "குழந்தை விளையாடும் விதம்",
          body: "குழந்தைகள் பொம்மைகளுடன் பல வழிகளில் விளையாடுவார்கள். ஒரே செயலைத் திரும்பத் திரும்பச் செய்வது, பொருட்களை வரிசையாக அடுக்குவது, சக்கரம் போன்ற சிறிய பகுதிகளில் மட்டுமே கவனம் செலுத்துவது, அல்லது எளிய விளையாட்டுகளில் சேராமல் தனியாகவே விளையாடுவதை விரும்புவது ஆகியவற்றைச் சில பெற்றோர் கவனிக்கலாம்."
        },
        {
          id: "senses",
          title: "ஒலி, வெளிச்சம் அல்லது தொடுதலுக்கான உணர்வுகள்",
          body: "ஒவ்வொரு குழந்தையும் சுற்றுப்புற உணர்வுகளை வெவ்வேறு விதமாக எதிர்கொள்கிறது. சில குழந்தைகள் சாதாரண சத்தங்கள், துணி லேபிள்கள், பொருட்களின் தன்மை அல்லது பிரகாசமான வெளிச்சத்திற்கு மிகுந்த சங்கடத்தைக் காட்டலாம்; வேறு சிலர் திடீர் ஒலிகளுக்குப் பெரிய எதிர்வினை காட்டாமல் இருக்கலாம். பழக்கமான நடைமுறைகளில் ஆறுதல் காண்பதும் பொதுவானது."
        }
      ],
      closingNote: "இவற்றில் ஏதேனும் உங்களுக்குப் பழக்கமாகத் தோன்றினால், எல்லாம் தெளிவாகும் வரை காத்திருக்க வேண்டியதில்லை. குழந்தை மருத்துவருடன் முன்கூட்டியே பேசுவது உங்கள் குழந்தைக்கு உதவும் ஒரு நல்ல முதல் படியாகும்.",
      nextCta: "நான் கவனித்தவற்றை எழுதவும்"
    },
    noticed: {
      title: "நான் கவனித்தவை",
      lead: "அன்றாட வாழ்க்கையில் நீங்கள் கவனித்த சிறிய தருணங்களை உங்கள் சொந்த வார்த்தைகளில் இங்கே குறிக்கலாம். எந்தப் பெட்டியையும் காலியாக விடலாம்.",
      privacyNote: "உங்கள் குறிப்புகள் இந்தப் பக்கம் திறந்திருக்கும் நேரத்தில் மட்டுமே நினைவகத்தில் இருக்கும். அவை எங்கும் அனுப்பப்படாது; பக்கத்தை மூடினால் அல்லது புதுப்பித்தால் அழிந்துவிடும்.",
      optionalLabel: "விருப்பமானது",
      ageLabel: "குழந்தையின் வயது",
      agePlaceholder: "எடுத்துக்காட்டு: 22 மாதங்கள்",
      prompts: [
        {
          id: "connect",
          label: "பார்த்தல், சிரித்தல் மற்றும் பதில் தருதல்",
          hint: "நீங்கள் சிரிக்கும்போது, கையாட்டும்போது அல்லது பெயர் சொல்லி அழைக்கும்போது உங்கள் குழந்தை எப்படிப் பதில் தருகிறது?",
          placeholder: "ஒரு சிறிய எடுத்துக்காட்டை எழுதவும் அல்லது காலியாக விடவும்"
        },
        {
          id: "communicate",
          label: "தேவைகளையும் உணர்வுகளையும் தெரிவித்தல்",
          hint: "குழந்தை தினமும் என்ன ஒலிகள், வார்த்தைகள் அல்லது சைகைகளைப் பயன்படுத்துகிறது?",
          placeholder: "ஒரு சிறிய எடுத்துக்காட்டை எழுதவும் அல்லது காலியாக விடவும்"
        },
        {
          id: "play",
          label: "விளையாடும் விருப்பமான வழிகள்",
          hint: "உங்கள் குழந்தைக்கு எந்தப் பொம்மைகள், விளையாட்டுகள் அல்லது அன்றாடச் செயல்கள் மிகவும் பிடிக்கும்?",
          placeholder: "ஒரு சிறிய எடுத்துக்காட்டை எழுதவும் அல்லது காலியாக விடவும்"
        },
        {
          id: "senses",
          label: "ஒலிகள், தொடுதல், வெளிச்சம் அல்லது மாற்றங்கள்",
          hint: "அன்றாட உணர்வுகள் அல்லது நடைமுறை மாற்றங்களில் எவை கடினமாகவோ ஆறுதலாகவோ தெரிகின்றன?",
          placeholder: "ஒரு சிறிய எடுத்துக்காட்டை எழுதவும் அல்லது காலியாக விடவும்"
        },
        {
          id: "other",
          label: "உங்கள் மனதில் உள்ள பிற விஷயங்கள்",
          hint: "கேள்விகள், காலப்போக்கில் நீங்கள் கவனித்த மாற்றங்கள் அல்லது குடும்பத்தினர் சொன்ன குறிப்புகள்.",
          placeholder: "பிற குறிப்புகளை எழுதவும் அல்லது காலியாக விடவும்"
        }
      ],
      clearBtn: "அனைத்துக் குறிப்புகளையும் அழிக்கவும்",
      clearedMsg: "இந்த அமர்விற்கான உங்கள் குறிப்புகள் அழிக்கப்பட்டன.",
      reviewCta: "மருத்துவர் சந்திப்புச் சுருக்கத்தைத் தயாரிக்கவும்"
    },
    checklist: {
      title: "அதிகாரப்பூர்வ M-CHAT-R பட்டியல்",
      lead: "M-CHAT-R என்பது சிறு குழந்தைகளுக்காகப் பரவலாகப் பயன்படுத்தப்படும் 20 கேள்விகள் கொண்ட வழக்கமான சரிபார்ப்புக் கருவியாகும்.",
      explanation: "இந்த அதிகாரப்பூர்வப் பட்டியல் அதை உருவாக்கியவர்களின் சொந்த இணையதளத்தில் இலவசமாகப் பதிவிறக்கக் கிடைக்கிறது. கீழே உங்கள் மொழிக்கான இணைப்பைத் திறந்து, அங்குள்ள அதிகாரப்பூர்வப் படிவத்தைப் பூர்த்தி செய்து, அதனுடன் வரும் மதிப்பீட்டுத் தாளில் உள்ள வழிமுறைகளைப் பின்பற்றவும்.",
      boundariesTitle: "இந்த வழிகாட்டியில் இடம்பெறாதவை",
      boundariesBody: "இந்தச் செயலி M-CHAT-R பட்டியலின் எந்தக் கேள்வியையும் நகலெடுக்கவோ, மேற்கோள் காட்டவோ, மொழிபெயர்க்கவோ அல்லது மதிப்பிடவோ செய்யாது. அதிகாரப்பூர்வத் தாளைப் பயன்படுத்துவது சரியான சொற்களையும் வழிமுறைகளையும் உறுதி செய்கிறது.",
      linksHeading: "mchatscreen.com தளத்திலிருந்து பதிவிறக்கவும்",
      externalNote: "அதிகாரப்பூர்வ இணையதளம் (mchatscreen.com) புதிய தாவலில் திறக்கும்.",
      links: [
        {
          id: "en",
          title: "English — அதிகாரப்பூர்வ M-CHAT-R",
          detail: "mchatscreen.com தளத்தில் ஆங்கில M-CHAT-R/F பக்கத்திற்குச் செல்லவும்.",
          url: "https://www.mchatscreen.com/mchat-rf/"
        },
        {
          id: "ta",
          title: "தமிழ் — அதிகாரப்பூர்வ மொழிபெயர்ப்புகள்",
          detail: "mchatscreen.com மொழிபெயர்ப்புப் பக்கத்திற்குச் சென்று Tamil என்பதைத் தேர்ந்தெடுக்கவும்.",
          url: "https://www.mchatscreen.com/translations/"
        },
        {
          id: "hi",
          title: "हिन्दी — அதிகாரப்பூர்வ மொழிபெயர்ப்புகள்",
          detail: "mchatscreen.com மொழிபெயர்ப்புப் பக்கத்திற்குச் சென்று Hindi என்பதைத் தேர்ந்தெடுக்கவும்.",
          url: "https://www.mchatscreen.com/translations/"
        }
      ],
      nextStepsHeading: "பூர்த்தி செய்த பிறகு",
      nextStepsBody: "நீங்கள் பூர்த்தி செய்த அதிகாரப்பூர்வத் தாளைச் சேமித்து அல்லது அச்சிட்டுக் குழந்தை மருத்துவரிடம் எடுத்துச் செல்லவும். வீட்டில் நீங்கள் கவனித்த விஷயங்களுடன் சேர்த்து அதை மருத்துவர் உங்களுடன் பார்ப்பார்."
    },
    appointment: {
      title: "மருத்துவர் சந்திப்புக்குத் தயாராகுதல்",
      lead: "சில அமைதியான குறிப்புகளுடன் மருத்துவரைப் பார்க்கச் சென்றால், பேசுவது எளிதாக இருக்கும்; சொல்ல விரும்பியதை மறக்காமலும் பகிர முடியும்.",
      bringTitle: "எடுத்துச் செல்ல வேண்டியவை",
      bringItems: [
        "குழந்தையின் மருத்துவப் பதிவு, தடுப்பூசி அட்டை அல்லது வளர்ச்சிப் புத்தகம்.",
        "mchatscreen.com தளத்திலிருந்து நீங்கள் பதிவிறக்கிப் பூர்த்தி செய்த அதிகாரப்பூர்வ M-CHAT-R தாள்.",
        "உங்கள் குறிப்புகளுடன் கீழே உள்ள ஒரு பக்க அச்சுச் சுருக்கம்.",
        "நீங்கள் விவரிக்க விரும்பும் ஒரு அன்றாடத் தருணத்தின் சிறிய தொலைபேசி காணொளி (விருப்பமானது)."
      ],
      askTitle: "மருத்துவரிடம் கேட்கக்கூடிய கேள்விகள்",
      askItems: [
        "என் குழந்தையின் வயதிற்கேற்ப, தொடர்பு மற்றும் விளையாட்டு வளர்ச்சி எப்படி உள்ளது?",
        "முதல் படியாகக் குழந்தையின் கேட்கும் திறன் அல்லது பார்வையைப் பரிசோதிக்க வேண்டுமா?",
        "வளர்ச்சி மதிப்பீட்டைப் பரிந்துரைப்பீர்களா அல்லது சிறப்பு மருத்துவரைப் பார்க்க வேண்டுமா?",
        "அடுத்த சந்திப்பு வரை வீட்டில் தொடங்கக்கூடிய எளிய செயல்பாடுகள் அல்லது உதவிகள் எவை?",
        "முன்னேற்றத்தை மீண்டும் பார்க்க எப்போது வர வேண்டும்?"
      ],
      summaryHeading: "மருத்துவருக்கான ஒரு பக்கச் சுருக்கம்",
      summaryHint: "இந்தப் பகுதி ஒரே ஒரு பக்கத்தில் அச்சிடும்படி வடிவமைக்கப்பட்டுள்ளது.",
      printBtn: "ஒரு பக்கச் சுருக்கத்தை அச்சிடவும்",
      editNotesBtn: "குறிப்புகளைத் திருத்தவும்",
      summaryTitle: "பெற்றோர் கவனித்த குறிப்புச் சுருக்கம்",
      summarySubtitle: "முதல் அறிகுறிகள் வழிகாட்டி மூலம் தயாரிக்கப்பட்டது",
      summaryAgeLabel: "குழந்தையின் வயது:",
      summaryNotProvided: "எழுதப்படவில்லை (தேவையெனில் எழுதவும்)",
      summaryNoticedHeading: "வீட்டில் நான் கவனித்தவை",
      summaryNoNotesYet: "இந்த அமர்வில் குறிப்புகள் எதுவும் எழுதப்படவில்லை. சந்திப்புக்கு முன் கீழே உள்ள இடத்தில் உங்கள் குறிப்புகளை எழுதலாம்.",
      summaryQuestionsHeading: "பேச விரும்பும் கேள்விகள்",
      summaryDisclaimer: "மருத்துவருடன் உரையாடலைத் தொடங்க உதவும் பெற்றோரின் சொந்தக் குறிப்புகள் மட்டுமே இவை. இது நோய் கண்டறிதலோ, பரிசோதனையோ, மதிப்பெண்ணோ அல்ல."
    },
    about: {
      title: "இந்த வழிகாட்டியைப் பற்றி",
      coreLine: "இது மருத்துவரைப் பார்க்க வேண்டுமா என்பதைத் தீர்மானிக்க உதவும் ஒரு வழிகாட்டி மட்டுமே; இது நோய் கண்டறிதல் அல்ல.",
      isTitle: "இந்த வழிகாட்டி என்ன செய்யும்",
      isItems: [
        "ஆங்கிலம், தமிழ் மற்றும் இந்தியில் பொதுவான ஆரம்ப அறிகுறிகளின் எளிய அறிமுகம்.",
        "இந்த அமர்வின்போது அன்றாட நிகழ்வுகளைக் குறித்து வைக்கத் தனிப்பட்ட இடம்.",
        "மருத்துவர் சந்திப்புக்கு எடுத்துச் செல்லக்கூடிய ஒரு பக்க அச்சுச் சுருக்கம்.",
        "அதிகாரப்பூர்வ M-CHAT-R இணையதளத்திற்கான நேரடி இணைப்புகள்."
      ],
      isNotTitle: "இந்த வழிகாட்டி என்ன செய்யாது",
      isNotItems: [
        "இது மருத்துவக் கண்டறிதலோ, மதிப்பீடோ அல்லது பரிசோதனை முடிவோ அல்ல.",
        "இதில் M-CHAT-R பட்டியலின் கேள்விகளோ, மொழிபெயர்ப்புகளோ, மதிப்பெண்களோ இல்லை.",
        "தகுதியான மருத்துவர் அல்லது குழந்தை மருத்துவரின் ஆலோசனைக்கு இது மாற்றாகாது."
      ],
      privacyTitle: "தனியுரிமை",
      privacyBody: "இந்தச் செயலியில் கணக்குகள், கண்காணிப்பு அல்லது பகுப்பாய்வு எதுவும் இல்லை. உங்கள் குறிப்புகள் இந்த அமர்வில் மட்டுமே உலாவி நினைவகத்தில் இருக்கும்; பக்கத்தை மூடினால் அல்லது புதுப்பித்தால் அழிந்துவிடும். தேர்ந்தெடுக்கப்பட்ட மொழி மட்டுமே இந்த அமர்வில் நினைவில் இருக்கும்.",
      voiceTitle: "உரக்கப் படித்தல்",
      voiceBody: "முகப்பு மற்றும் அறிகுறிகள் பக்கங்களில் உள்ள பொத்தான்கள் உங்கள் சாதனத்தின் உள்ளமைந்த குரல்களைப் (en-IN, ta-IN, hi-IN) பயன்படுத்தி உரையை வாசிக்கின்றன. இந்தச் செயலி ஒலிவாங்கியைப் (microphone) பயன்படுத்துவதில்லை, எதையும் கேட்பதுமில்லை.",
      creditTitle: "அதிகாரப்பூர்வப் பட்டியல் குறிப்பு",
      creditBody: "M-CHAT-R பட்டியல் அதை உருவாக்கியவர்களின் உரிமையாகும். பல்வேறு மொழிகளில் உள்ள அதிகாரப்பூர்வப் பதிவிறக்கங்கள் mchatscreen.com தளத்தில் நேரடியாகக் கிடைக்கின்றன."
    },
    footer: {
      appName: "முதல் அறிகுறிகள் வழிகாட்டி"
    }
  },

  hi: {
    appName: "प्रारंभिक संकेत मार्गदर्शिका",
    pageTitle: "प्रारंभिक संकेत मार्गदर्शिका — माता-पिता के लिए सरल जानकारी",
    skipToContent: "मुख्य भाग पर जाएँ",
    langGroupLabel: "भाषा चुनें",
    langNames: {
      en: "English",
      ta: "தமிழ்",
      hi: "हिन्दी"
    },
    fallbackBadge: "अंग्रेज़ी पाठ दिखाया गया है (हिन्दी अनुवाद उपलब्ध नहीं है)",
    navLabel: "मुख्य अनुभाग",
    nav: {
      home: "मुख्य पृष्ठ",
      signs: "संकेत",
      noticed: "मैंने क्या देखा",
      checklist: "चेकलिस्ट",
      appointment: "डॉक्टर भेंट",
      about: "परिचय"
    },
    voice: {
      groupLabel: "इस पृष्ठ को सुनें",
      listen: "बोलकर सुनाएँ",
      stop: "पढ़ना रोकें",
      reading: "बोलकर पढ़ा जा रहा है…",
      noVoice: "आपके फ़ोन या ब्राउज़र में इस भाषा के लिए आवाज़ उपलब्ध नहीं है।",
      unsupported: "इस ब्राउज़र में बोलकर सुनाने की सुविधा उपलब्ध नहीं है।"
    },
    home: {
      eyebrow: "अभिभावक मार्गदर्शिका · English, தமிழ், हिन्दी",
      title: "प्रारंभिक संकेतों को शांति से समझें",
      intro: "हर बच्चा अपनी गति से बढ़ता और संवाद करना सीखता है। बच्चा लोगों की ओर कैसे देखता है, नाम पुकारने पर कैसे प्रतिक्रिया देता है, कैसे खेलता है या रोज़मर्रा की आवाज़ों पर क्या करता है—ये छोटे अंतर अक्सर माता-पिता सबसे पहले देखते हैं। यह सरल मार्गदर्शिका आपको सामान्य प्रारंभिक संकेतों को समझने, घर की बातें नोट करने और डॉक्टर से मिलने से पहले अपने सवाल तैयार करने में मदद करती है।",
      reassurance: "कई बच्चे इनमें से कुछ संकेत दिखाते हैं, और उनमें से अधिकांश को ऑटिज्म नहीं होता।",
      primaryCta: "छह संकेत पढ़ें",
      secondaryCta: "मैंने क्या देखा, लिखें",
      pathsHeading: "आप आगे कहाँ जाना चाहेंगे?",
      paths: [
        {
          screen: "signs",
          title: "छह प्रारंभिक संकेत",
          description: "माता-पिता द्वारा देखे जाने वाले सामान्य प्रारंभिक अंतरों की सरल जानकारी।"
        },
        {
          screen: "noticed",
          title: "मैंने क्या देखा",
          description: "घर के रोज़मर्रा के अनुभव लिखने के लिए कुछ आसान वैकल्पिक प्रश्न।"
        },
        {
          screen: "checklist",
          title: "आधिकारिक M-CHAT-R चेकलिस्ट",
          description: "अपनी भाषा में मानक 20-प्रश्नों वाली शीट डाउनलोड करने के लिंक।"
        },
        {
          screen: "appointment",
          title: "डॉक्टर से मिलने की तैयारी",
          description: "साथ क्या ले जाएँ, क्या पूछें और एक पन्ने का प्रिंट करने योग्य सारांश।"
        }
      ]
    },
    signs: {
      title: "छह प्रारंभिक संकेत",
      lead: "ये सरल बिंदु आपको यह देखने में मदद करते हैं कि आपका बच्चा कैसे जुड़ता है, अपनी बात बताता है और आसपास की दुनिया को समझता है। कोई एक संकेत पूरी बात नहीं बताता, और बच्चे अलग-अलग कौशल अलग समय पर सीखते हैं।",
      items: [
        {
          id: "eye-contact",
          title: "आँख मिलाना और मुस्कान साझा करना",
          body: "छोटे बच्चे अक्सर खेलते समय, खाना खाते समय या शांत पलों में माता-पिता के चेहरे की ओर देखते हैं और मुस्कान का जवाब मुस्कान से देते हैं। यदि शांत माहौल में भी आँख मिलाना बहुत कम या थोड़े समय के लिए लगे, तो इसे नोट करना उपयोगी हो सकता है।"
        },
        {
          id: "name",
          title: "नाम पुकारने पर प्रतिक्रिया",
          body: "जाने-पहचाने स्वर में नाम पुकारने पर कई बच्चे रुककर या मुड़कर देखते हैं। कभी-कभी सुनाई सही देने के बावजूद बच्चा अपने आप में खोया लगता है और बार-बार पुकारने पर भी प्रतिक्रिया नहीं देता।"
        },
        {
          id: "gestures",
          title: "रोज़मर्रा के इशारे",
          body: "शब्द बोलने से पहले बच्चे हाथ बढ़ाकर गोद में आने, बाय-बाय करने, ताली बजाने या कोई चीज़ दिखाने जैसे इशारे करते हैं। ऐसे इशारों का कम होना या इशारा करने के बजाय माता-पिता का हाथ पकड़कर ले जाना ध्यान देने लायक हो सकता है।"
        },
        {
          id: "speech",
          title: "आवाज़ें, शब्द और संवाद",
          body: "बच्चे धीरे-धीरे गुनगुनाने, बड़बड़ाने, एक-एक शब्द और छोटे वाक्यों से बोलना सीखते हैं। यदि बोलना शुरू होने में काफ़ी देर लग रही हो, बड़बड़ाहट बहुत कम हो या बच्चा पहले वाले शब्द या आवाज़ें छोड़ दे, तो डॉक्टर से बात करना मददगार हो सकता है।"
        },
        {
          id: "play",
          title: "खेलने का तरीका",
          body: "छोटे बच्चे खिलौनों से कई तरह से खेलते हैं। कुछ माता-पिता देखते हैं कि बच्चा एक ही हरकत को बार-बार दोहराना, चीज़ों को क़तार में लगाना, पहियों जैसे छोटे हिस्सों पर ध्यान देना या साथ खेलने के बजाय अकेले खेलना अधिक पसंद करता है।"
        },
        {
          id: "senses",
          title: "आवाज़, रोशनी या स्पर्श के प्रति प्रतिक्रिया",
          body: "हर बच्चा आसपास के अनुभव अलग तरह से महसूस करता है। कुछ बच्चों को आम आवाज़ें, कपड़ों के टैग, बनावट या तेज़ रोशनी बहुत परेशान कर सकती है, जबकि कुछ को अचानक आवाज़ या हल्की चोट से ज़्यादा फ़र्क नहीं पड़ता। परिचित दिनचर्या में आराम मिलना भी सामान्य है।"
        }
      ],
      closingNote: "यदि इनमें से कोई बात जानी-पहचानी लगे, तो सब कुछ स्पष्ट होने का इंतज़ार करने की ज़रूरत नहीं है। बाल रोग विशेषज्ञ से समय पर बात करना बच्चे की मदद का एक अच्छा कदम है।",
      nextCta: "मैंने क्या देखा, लिखें"
    },
    noticed: {
      title: "मैंने क्या देखा",
      lead: "अपने शब्दों में रोज़मर्रा के छोटे पल यहाँ नोट करें। आप किसी भी बॉक्स को खाली छोड़ सकते हैं।",
      privacyNote: "आपके नोट केवल इसी सत्र के दौरान ब्राउज़र की मेमोरी में रहते हैं। इन्हें कहीं भेजा नहीं जाता और पृष्ठ बंद या रीलोड करने पर ये मिट जाते हैं।",
      optionalLabel: "वैकल्पिक",
      ageLabel: "बच्चे की उम्र",
      agePlaceholder: "उदाहरण: 22 महीने",
      prompts: [
        {
          id: "connect",
          label: "देखना, मुस्कुराना और प्रतिक्रिया देना",
          hint: "जब आप मुस्कुराते हैं, हाथ हिलाते हैं या नाम पुकारते हैं, तो बच्चा कैसे प्रतिक्रिया देता है?",
          placeholder: "एक छोटा उदाहरण लिखें या खाली छोड़ें"
        },
        {
          id: "communicate",
          label: "ज़रूरतें और भावनाएँ बताना",
          hint: "बच्चा रोज़मर्रा में कौन-सी आवाज़ें, शब्द या इशारे इस्तेमाल करता है?",
          placeholder: "एक छोटा उदाहरण लिखें या खाली छोड़ें"
        },
        {
          id: "play",
          label: "खेलने के पसंदीदा तरीके",
          hint: "आपके बच्चे को कौन-से खिलौने, खेल या आदतें सबसे ज़्यादा पसंद हैं?",
          placeholder: "एक छोटा उदाहरण लिखें या खाली छोड़ें"
        },
        {
          id: "senses",
          label: "आवाज़, स्पर्श, रोशनी या बदलाव",
          hint: "क्या कोई आम अनुभव या दिनचर्या में बदलाव बच्चे को कठिन या शांत करने वाला लगता है?",
          placeholder: "एक छोटा उदाहरण लिखें या खाली छोड़ें"
        },
        {
          id: "other",
          label: "मन में कोई अन्य बात",
          hint: "कोई सवाल, समय के साथ दिखे बदलाव या परिवार के सदस्यों की बातें।",
          placeholder: "कोई अन्य नोट लिखें या खाली छोड़ें"
        }
      ],
      clearBtn: "सभी नोट साफ़ करें",
      clearedMsg: "इस सत्र के आपके नोट साफ़ कर दिए गए हैं।",
      reviewCta: "डॉक्टर भेंट सारांश तैयार करें"
    },
    checklist: {
      title: "आधिकारिक M-CHAT-R चेकलिस्ट",
      lead: "M-CHAT-R छोटे बच्चों के लिए आमतौर पर इस्तेमाल किया जाने वाला 20 प्रश्नों का मानक स्क्रीनिंग उपकरण है।",
      explanation: "आधिकारिक चेकलिस्ट इसके डेवलपर की अपनी वेबसाइट पर मुफ़्त डाउनलोड के लिए उपलब्ध है। नीचे अपनी पसंदीदा भाषा का लिंक खोलें, वहाँ आधिकारिक शीट भरें और उसके साथ दी गई स्कोरिंग शीट के निर्देशों का पालन करें।",
      boundariesTitle: "इस मार्गदर्शिका में क्या शामिल नहीं है",
      boundariesBody: "यह ऐप M-CHAT-R का कोई भी प्रश्न दोहराता, उद्धृत, अनुवाद या स्कोर नहीं करता। आधिकारिक शीट पर जाने से आपको हमेशा वही सटीक शब्द और निर्देश मिलते हैं जो डेवलपर ने दिए हैं।",
      linksHeading: "mchatscreen.com से डाउनलोड करें",
      externalNote: "आधिकारिक वेबसाइट (mchatscreen.com) एक नए टैब में खुलेगी।",
      links: [
        {
          id: "en",
          title: "English — आधिकारिक M-CHAT-R",
          detail: "mchatscreen.com पर अंग्रेज़ी M-CHAT-R/F डाउनलोड पेज पर जाएँ।",
          url: "https://www.mchatscreen.com/mchat-rf/"
        },
        {
          id: "ta",
          title: "தமிழ் — आधिकारिक अनुवाद",
          detail: "mchatscreen.com के अनुवाद पेज पर जाएँ और Tamil चुनें।",
          url: "https://www.mchatscreen.com/translations/"
        },
        {
          id: "hi",
          title: "हिन्दी — आधिकारिक अनुवाद",
          detail: "mchatscreen.com के अनुवाद पेज पर जाएँ और Hindi चुनें।",
          url: "https://www.mchatscreen.com/translations/"
        }
      ],
      nextStepsHeading: "पूरा करने के बाद",
      nextStepsBody: "अपनी भरी हुई आधिकारिक शीट को सहेजें या प्रिंट करें और बच्चे के डॉक्टर के पास ले जाएँ। वे इसे आपके रोज़मर्रा के अनुभवों के साथ देखकर आपसे चर्चा कर सकेंगे।"
    },
    appointment: {
      title: "डॉक्टर भेंट की तैयारी",
      lead: "डॉक्टर से मिलने से पहले कुछ शांत नोट लिख लेना बातचीत को आसान बनाता है और आप अपनी ज़रूरी बातें नहीं भूलते।",
      bringTitle: "साथ क्या ले जाएँ",
      bringItems: [
        "बच्चे का स्वास्थ्य रिकॉर्ड, टीकाकरण कार्ड या ग्रोथ बुक।",
        "mchatscreen.com से डाउनलोड की गई भरी हुई आधिकारिक M-CHAT-R शीट।",
        "आपके नोट्स के साथ नीचे दिया गया एक पन्ने का प्रिंटेड सारांश।",
        "किसी रोज़मर्रा के पल का छोटा फ़ोन वीडियो, जिसे आप दिखाना चाहें (वैकल्पिक)।"
      ],
      askTitle: "डॉक्टर से पूछने योग्य प्रश्न",
      askItems: [
        "मेरे बच्चे की उम्र के हिसाब से संवाद और खेल का विकास कैसा लग रहा है?",
        "क्या पहले कदम के रूप में बच्चे की सुनने या देखने की जाँच करानी चाहिए?",
        "क्या आप विकासात्मक मूल्यांकन या किसी विशेषज्ञ से मिलने की सलाह देंगे?",
        "अगली भेंट तक हम घर पर कौन-सी सरल गतिविधियाँ या सहयोग शुरू कर सकते हैं?",
        "प्रगति देखने के लिए हमें दोबारा कब आना चाहिए?"
      ],
      summaryHeading: "डॉक्टर के लिए एक पन्ने का सारांश",
      summaryHint: "यह भाग एक ही प्रिंटेड पन्ने पर साफ़-सुथरे ढंग से आने के लिए तैयार किया गया है।",
      printBtn: "एक पन्ने का सारांश प्रिंट करें",
      editNotesBtn: "मेरे नोट संपादित करें",
      summaryTitle: "अभिभावक अवलोकन सारांश",
      summarySubtitle: "प्रारंभिक संकेत मार्गदर्शिका से तैयार",
      summaryAgeLabel: "बच्चे की उम्र:",
      summaryNotProvided: "दर्ज नहीं (ज़रूरत हो तो लिखें)",
      summaryNoticedHeading: "घर पर मैंने क्या देखा",
      summaryNoNotesYet: "इस सत्र में कोई नोट दर्ज नहीं किया गया। भेंट से पहले आप नीचे दिए गए स्थान पर अपनी बातें लिख सकते हैं।",
      summaryQuestionsHeading: "चर्चा करने योग्य प्रश्न",
      summaryDisclaimer: "यह सारांश डॉक्टर से बातचीत शुरू करने में मदद के लिए माता-पिता के अपने नोट्स हैं। यह कोई निदान, स्क्रीनिंग परिणाम या स्कोर नहीं है।"
    },
    about: {
      title: "इस मार्गदर्शिका के बारे में",
      coreLine: "यह केवल यह तय करने में मदद करने वाली एक मार्गदर्शिका है कि डॉक्टर को दिखाना चाहिए या नहीं, यह कोई निदान नहीं है।",
      isTitle: "यह मार्गदर्शिका क्या है",
      isItems: [
        "अंग्रेज़ी, तमिल और हिन्दी में सामान्य प्रारंभिक संकेतों की एक सरल और शांत जानकारी।",
        "इस सत्र के दौरान रोज़मर्रा के अनुभव लिखने के लिए एक निजी स्थान।",
        "डॉक्टर को दिखाने के लिए एक पन्ने का प्रिंट करने योग्य सारांश।",
        "आधिकारिक M-CHAT-R वेबसाइट के सीधे लिंक।"
      ],
      isNotTitle: "यह मार्गदर्शिका क्या नहीं है",
      isNotItems: [
        "यह कोई चिकित्सीय निदान, मूल्यांकन या स्क्रीनिंग परिणाम नहीं है।",
        "इसमें M-CHAT-R चेकलिस्ट के प्रश्न, अनुवाद या स्कोरिंग शामिल नहीं है।",
        "यह किसी योग्य डॉक्टर या बाल रोग विशेषज्ञ की सलाह का विकल्प नहीं है।"
      ],
      privacyTitle: "गोपनीयता",
      privacyBody: "इस ऐप में कोई खाता, ट्रैकिंग या एनालिटिक्स नहीं है। आपके नोट केवल इसी सत्र के दौरान ब्राउज़र मेमोरी में रहते हैं और पृष्ठ बंद या रीलोड करने पर मिट जाते हैं। केवल चुनी हुई भाषा इस सत्र के लिए याद रखी जाती है।",
      voiceTitle: "बोलकर सुनाना",
      voiceBody: "मुख्य पृष्ठ और संकेत पृष्ठ पर मौजूद बटन आपके डिवाइस की बिल्ट-इन आवाज़ों (en-IN, ta-IN या hi-IN) का उपयोग करके पाठ सुनाते हैं। यह ऐप माइक्रोफ़ोन का उपयोग नहीं करता और कभी भी सुनता नहीं है।",
      creditTitle: "आधिकारिक चेकलिस्ट संदर्भ",
      creditBody: "M-CHAT-R इसके डेवलपर्स द्वारा प्रकाशित और स्वामित्व में है। विभिन्न भाषाओं में आधिकारिक डाउनलोड सीधे mchatscreen.com पर उपलब्ध हैं।"
    },
    footer: {
      appName: "प्रारंभिक संकेत मार्गदर्शिका"
    }
  }
};
