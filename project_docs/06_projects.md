# Projects Portfolio

Reviewed destinations and demo IDs live in `shared/projectLinks.ts`.

## 1. Soulnests
**Overview:** Soulnests is a meditation and journaling app I built with real-time voice conversations, guided reflection and personalized music. Google DeepMind featured it on its Gemini Audio page.

**Tech Stack:** Gemini Live API, Gemini Interactions API, Gemini 3.8 Flash, Gemini 3.1 Flash Lite Image, GPT Image 2.5 Flare, Lyria 3.5, React, Capacitor, TypeScript, PostgreSQL

### Readme
# Soulnests
## Journaling, voice and meditation

You can talk to Maya in real time, write a journal entry or turn a memory into a scrapbook illustration. The app uses GPT Image for scrapbook pages and the Gemini Interactions API for artwork such as meditation covers.

For a personalized meditation, Gemini writes a script, text-to-speech turns it into narration and Lyria composes the music. I built the audio pipeline so each of those steps can run independently.

---

## 2. ZeeMe (My AI Companion)
**Overview:** ZeeMe remembers the conversation as you switch between typing and talking. Share a photo, ask about it by voice or have ZeeMe build an illustrated presentation.

**Tech Stack:** Gemini 3 Flash, Gemini 2.5 Flash Native Audio, Gemini 3 Pro Image, Gemini Live API, React 19, TypeScript, Express, PostgreSQL, Drizzle ORM

### Readme
# ZeeMe
## Multimodal AI Companion

A production-oriented AI companion that combines text chat, low-latency live voice, image context, and persistent memory in one stitched conversation experience.

### CORE CAPABILITIES
- Unified text + voice conversation threads
- Live voice interruption handling with Gemini native audio
- Optional image generation for presentation slides with Gemini 3 Pro Image
- Image-aware chat in text mode and camera-frame sharing in live sessions
- Personalization settings for profile, response style, and voice selection
- Session auth, quota controls, and usage analytics

### TECHNICAL HIGHLIGHTS
- Single Express + Vite runtime topology for dev and production
- Streaming NDJSON text responses with persisted assistant parts
- PostgreSQL schema for users, conversations, messages, attachments, profiles, and usage events
- Object storage media pipeline with local fallback support

---

## 3. Sparkie (Insparkie)
**Overview:** Sparkie turns an idea into a product brief, market research and concept images. You can ask follow-up questions and revise the plan in the same workspace.

**Tech Stack:** Gemini 3 Flash, Gemini 3 Pro Image, React 19, TypeScript, Vite, Express, PostgreSQL, Replit Object Storage

### Readme
# Sparkie / Insparkie
## AI Product Planning Workspace

An authenticated multi-user workspace for founders and operators to transform rough idea notes into build-ready planning artifacts.

### CORE CAPABILITIES
- Idea management with notes, tags, status, and workspace metadata
- Asynchronous AI pipeline for executive summary, market research, PRD, UI/UX guidance, and one-shot build prompts
- Per-idea AI chat with blueprint/tool updates
- Concept image generation and deletion flow backed by object storage
- Monthly quota controls and usage telemetry with event-level token and cost tracking

### PLATFORM DETAILS
- Session auth with email/password
- PostgreSQL-backed data model for ideas, analysis, chats, images, and AI usage events
- Structured observability with request tracing and diagnostics

---

## 4. LessonCraft
**Overview:** Teachers can plan a single lesson or a semester, adapt worksheets to a class roster and generate illustrations for each slide.

**Tech Stack:** Gemini 3 Flash, Gemini 3 Pro Image, Next.js 15, TypeScript, PostgreSQL, Drizzle ORM, NextAuth.js, Tailwind CSS

### Readme
# LessonCraft
## AI-Powered K-12 Lesson Planning

A production-grade lesson planning web application for teachers, powered by Google Gemini AI. Generates differentiated, standards-aligned lesson plans ranging from a single class period to a full semester — complete with worksheets, presentation slides, vocabulary lists, and assessment strategies. Built for Massachusetts DESE standards with a K-6 elementary focus.

### AI-POWERED LESSON GENERATION
- 7 Plan Lengths: Single Lesson, One Week, Two Weeks, Three Weeks, Four Weeks, One Quarter, One Semester
- 4 Subjects: ELA, Math, Science, Social Studies (1st through 6th Grade)
- Massachusetts DESE Standards: Auto-aligned with official MA standard codes
- Bloom's Taxonomy Progression: Multi-day plans follow a scaffolded arc from Remember/Understand through Evaluate/Create
- Tiered Pedagogical Framework with short, medium, and long plan structures
- Vocabulary Threading, Connection to Prior Learning, and Spiral Review every 5th day

### CLASS ROSTER MANAGEMENT
- Unlimited Rosters with per-student learning profiles
- WIDA English Proficiency Levels (Entering through Bridging)
- Reading, Math, Writing, and Academic Level tracking
- Learning Preference support (Visual, Auditory, Kinesthetic, Reading/Writing, 1v1, Direction-oriented)
- Roster-Informed Differentiation: AI personalizes activities by student name and profile

### WORKSHEET SYSTEM
- 6 Specialized Types: Matching, Fill in the Blank, Multiple Choice, Short Answer, True or False, Sorting/Categorizing
- Multi-Select: Choose up to 4 types per plan
- Dual Output: Student Copy + full Answer Key for every worksheet
- Automated QA pipeline detects image placeholders and rewrites to text-only at lower temperature

### PRESENTATION SLIDES
- AI-Generated Content with structured slide outlines
- Gemini 3 Pro Image illustrates individual slides
- Per-Slide Retry Logic and persistent Object Storage

### VISUAL LESSON CALENDAR
- School-Week Grid (Monday-Friday only) with Month & Week Views
- Subject Color-Coding, Multi-Day Spanning, Click-to-Load, Start Date Picker
- Today Highlighting in Eastern Time

### PDF EXPORT
- Full Lesson and Worksheet Export as formatted PDFs
- Print-Ready: Letter-format, portrait orientation, JPEG rendering at 2x scale

### AUTHENTICATION & SECURITY
- Dual Login: Google OAuth + Email/Password with bcrypt 12-round hashing
- Automatic Account Linking, JWT Session Management
- Per-User Data Isolation, Image Ownership Verification
- Rate Limiting: 20 AI requests per minute per user
- Full HTTP Security Headers (HSTS, CSP, X-Frame-Options, etc.)

### ARCHITECTURE
- Next.js 15+ App Router with standalone output
- Model Fallback Chain: gemini-3.0-flash → gemini-3-flash-preview → gemini-2.5-flash
- Markdown Normalization post-processing for clean rendering
- 4 PostgreSQL tables: users, class_rosters, students, lesson_plans
- Replit Object Storage for all generated images with ownership verification

---

## 5. Simili (AI Life Simulator)
**Overview:** Simili follows a character through a lifetime of choices. It turns key moments into illustrated scenes, narrated stories and short videos.

**Tech Stack:** Gemini 3 Flash, Gemini 3 Pro Image, Veo 3.1 Fast, Gemini 2.5 Flash TTS, React 19, TypeScript, Express 5, PostgreSQL, Drizzle ORM

### Readme
# Simili
## AI Life Simulator

A narrative + systems simulation game that generates believable, emotionally grounded life journeys from birth to death across multiple game modes.

### CORE CAPABILITIES
- Three game modes: Real Life, Custom Start, and Alternative worlds
- Stage-based progression across full life arcs
- Persistent cloud saves with secure session auth
- AI-generated narrative events, visuals, clips, and voice narration
- Coherence systems for causal continuity and meaningful long-term consequences

### SYSTEM DESIGN
- React + TypeScript frontend with animation-rich experience
- Express backend with REST APIs for auth, saves, and game state
- PostgreSQL for users/sessions/saves and object storage for generated media

---

## 6. Kumayiri
**Overview:** Kumayiri helps creators turn a story into comic panels, keep characters consistent across scenes and animate selected panels. It won a Google DeepMind hackathon.

**Tech Stack:** Gemini 2.5 Pro, Gemini 2.5 Flash, Gemini 2.5 Flash Image, Veo 3, React, TypeScript, Express, PostgreSQL, Drizzle ORM

### Readme
# Kumayiri
## AI-Powered Comic Creation Platform

Create stunning comic books with AI-powered visual generation, intelligent character consistency, and cinematic video animations.

**🏆 Winner** among 831 global submissions at the Google DeepMind Nano Banana Hackathon.

### KEY CAPABILITIES

**📖 Story Bible System**
- Define characters, art styles, and world-building once
- AI maintains visual consistency across all panels
- Character appearance profiles with clothing states

**🎨 AI Panel Generation**
- Generate panels from text with character awareness
- Parallel generation for multiple pages simultaneously
- Prompt orchestration enriches prompts with Story Bible data

**🎬 Animation Studio (Veo 3)**
- Transform static panels into cinematic animated videos
- Multi-panel scene composition with transitions
- Motion presets and duration control (4-8 seconds)

**🔍 Character Consistency**
- Visual continuity tracking across panels
- AI analyzes generated panels for consistency
- Confidence scoring and violation detection

### ADVANCED FEATURES
- Structured script system with scene breakdowns
- Panel QA system for quality analysis
- Credit-based access (200 monthly credits)
- Social features: share, like, comment
- Public gallery for community comics

---

## 7. DiDi
**Overview:** At DiDi, my Techstars-backed company, I built AI software with private equity teams to turn deal documents into investment memos. It cut the time to a first draft by 70–90%.

**Tech Stack:** Gemini 3 Pro, Gemini 2.5 Flash, Gemini 3 Pro Image, React 19, TypeScript, Recharts, SheetJS

### Readme
# DiDi
## Example build for an investment team

The public code and demo illustrate one team’s workflow. The demo shows a custom tool we built for that team. DiDi’s flagship product is separate.

### THE NEURAL AGENT SWARM
Start by typing: *"Find me 3 profitable healthcare services companies in Texas."*

**🧠 Athena (Managing Director)**
- Reasoning & Strategy (Gemini 3 Pro)
- Uses "Thinking" capabilities (CoT) for GO/NO-GO decisions

**👔 Marcus (VP)**
- Orchestration (Gemini 2.5 Flash)
- Dispatches sub-agents and manages task queues

**📉 Ken (Associate)**
- Financial Modeling (Gemini 3 Pro)
- Builds 3-statement models, LBOs, and sensitivity tables

**🕵️ Scout-Alpha (Sourcing)**
- Live Web Mining search tools
- Triangulates revenue via proxies (LinkedIn/Glassdoor)

**📋 Sarah (Diligence)**
- Forensic Analysis of CIMs (PDF/Excel)
- Extracts structured data from messy documents

**🎨 Sienna (Design Director)**
- Generates high-fidelity investment decks
- The example app uses Gemini 3 Pro Image for slide designs and falls back to Gemini 2.5 Flash Image.

### CORE WORKFLOWS
1. **Autonomous Sourcing** - Mandate-driven search with revenue triangulation
2. **Deep Diligence** - Ingests 50-page CIMs to extract EBITDA/Margins
3. **Instant LBOs** - Auto-generates Sources & Uses, Debt Schedule, IRR/MOIC
4. **Automated Deliverables** - Generates IC memos and pitch decks

### IMPACT
- Cut memo first-draft time by **70-90%**
- Reduced hallucination rates by **40%**
- Converted pilots to paid enterprise partners across 15 firms

---

## 8. EchoLingo
**Overview:** EchoLingo helps teachers make illustrated assignments for English learners and give feedback on written and spoken answers.

**Tech Stack:** GPT-4o, DALL·E 3, Whisper, React 18, TypeScript, PostgreSQL, Drizzle ORM, Express, Passport.js

### Readme
# EchoLingo
## AI-Powered Language Learning Platform

A comprehensive educational platform designed specifically for English Language Learners (ELL), featuring Echo the Parrot 🦜.

### FOR TEACHERS
- **AI Assignment Generation:** Create reading, writing, speaking, and vocabulary tasks in seconds
- **Automated Grading:** Intelligent analysis of grammar, vocabulary, and comprehension
- **Class Management:** Organize students with unique join codes
- **Analytics:** Track individual and class-wide performance metrics

### FOR STUDENTS
- **Multi-Modal Submissions:** Respond via text, audio recording, or multiple choice
- **Instant AI Feedback:** Get constructive corrections immediately
- **Personalized Dashboard:** Track streaks and skill progress
- **Gamified Learning:** Earn gold awards and achievements

### AI CAPABILITIES
- **Smart Generation:** Creates level-appropriate content (Beginner to Advanced)
- **Natural Language Grading:** Evaluates nuanced expression, not just keyword matching
- **Educational Image Gen:** DALL·E 3 creates context-aware learning visuals

### TECH STACK
- **Frontend:** React 18, TypeScript, Tailwind, framer-motion, Wouter
- **Backend:** Express.js, Node.js, Drizzle ORM, PostgreSQL, Passport.js
- **AI:** GPT-4o, DALL·E 3 and Whisper

---

## 9. Mosaic
**Overview:** Mosaic lets you select part of a photo and describe the change you want. You can also combine images, remove backgrounds and try new styles.

**Tech Stack:** Gemini 2.5 Flash Image, React 19, TypeScript, HTML5 Canvas, Vite, react-image-crop

### Readme
# Mosaic
## AI-Powered Photo Editor

Retouch, apply creative filters, mix images, and make professional adjustments using simple text prompts and the power of Google Gemini.

### KEY FEATURES

**✨ Precise Retouching**
- Click anywhere to set a "hotspot" for localized edits
- Context-aware blending for object removal or addition
- "Change flower to red", "Remove text", "Add sunglasses"

**🎨 Creative Filters & Adjustments**
- Transform mood with prompts like "Synthwave" or "Anime"
- Professional adjustments: "Golden hour", "Studio lighting"
- Global enhancements: "Deblur", "Enhance details"

**🔀 Image Mixing**
- Combine elements from up to 2 reference images
- Face swapping, texture transfer, and virtual try-on
- "Put the logo from ref 1 onto the shirt"

**✂️ Smart Tools**
- **Smart Crop:** Freeform or fixed aspect ratios (1:1, 16:9)
- **Background Removal:** Instant transparent cutouts
- **Compare Mode:** Press-to-hold comparison with original

### TECH STACK
- **Frontend:** React 19, TypeScript, Tailwind CSS
- **AI:** Google Gemini 2.5 Flash Image Preview
- **Core:** HTML5 Canvas, react-image-crop, @google/genai SDK

---

## 10. AuroraTravel
**Overview:** AuroraTravel turns a trip idea into a day-by-day itinerary and draws the stops and routes on Google Maps.

**Tech Stack:** Gemini 2.5 Flash, Google Maps API, TypeScript, IndexedDB, cobe, HTML5/CSS3

### Readme
# AuroraTravel (Tripper)
## Intelligent Travel Orchestration Platform

Transforms open-ended travel dreams into actionable, visually immersive itineraries powered by Google Gemini and Google Maps Platform.

### FEATURES

**🗺️ Interactive Map Visualization**
- See trips unfold on Google Map with advanced markers
- Route polylines and geometry
- Custom interactive info cards

**🤖 Generative AI Itineraries**
- Detailed day-by-day plans with exact times
- Intelligent parsing of natural language queries
- "A history-focused tour of Kyoto", "7-day Italy trip"

**👥 Travel Buddy System**
- Define profiles for friends (foodie, budget, vibe)
- AI balances everyone's needs in the itinerary
- "Date Night", "Bachelor Party", "Family Trip" modes

**✨ Immersive Experience**
- **3D Globe:** Interactive landing page experience (cobe)
- **Timeline:** Linear view with travel times and transport modes
- **Local Persistence:** Save plans securely via IndexedDB

### TECH STACK
- **AI:** Gemini 2.5 Flash via @google/genai
- **Maps:** Google Maps JS API (Advanced Markers, Places)
- **Storage:** IndexedDB for local persistence
- **Frontend:** TypeScript, Vanilla ES Modules, Custom Reactive State

---

## 11. TeaClass
**Overview:** TeaClass helps teachers adapt lessons for English learners at different proficiency levels and illustrate vocabulary with images.

**Tech Stack:** Gemini 2.5 Flash, Imagen 4, React 19, TypeScript, Express, PostgreSQL, Drizzle ORM, Passport.js

### Readme
# TeaClass
## K-12 AI Lesson Planner for ELL

An intelligent platform designed specifically for English Language Learner (ELL) educators, transforming simple prompts into comprehensive, differentiated curriculum materials.

### KEY FEATURES

**📚 AI Unit Plans**
- Generates multi-week day-by-day lesson plans
- Aligned to MA DESE curriculum frameworks
- Includes objectives, activities, and assessments

**🎯 Differentiated Instruction**
- Automatically tiers materials for Beginning, Intermediate, and Advanced proficiency levels
- Supports individual student accommodations

**📝 Material Generator**
- **Worksheets:** Printable, leveled practice materials
- **Presentations:** Classroom-ready slide decks
- **Vocabulary:** AI-generated visual aids for instruction

**🏫 Class Management**
- Import and manage class rosters
- Track ELL proficiency levels (Scale 1-6)
- Secure student profiles with accommodation data

### TECH STACK
- **Frontend:** React 19.1, TypeScript, Tailwind CSS
- **Backend:** Node.js 20, Express 5.1, Passport.js
- **Database:** PostgreSQL (Neon) with Drizzle ORM
- **AI:** Gemini 2.5 Flash for lessons and Imagen 4 for classroom illustrations

---

## 12. LucentHire
**Overview:** AI-powered resume analysis platform using GPT-4o and LlamaParse—bulk upload 50+ resumes, intelligent job matching, candidate ranking, and detailed scoring insights.

**Tech Stack:** GPT-4o, LlamaParse, React 18, TypeScript, PostgreSQL, Drizzle ORM, Express.js, Multer

### Readme
# LucentHire
## AI-Powered Resume Analysis Platform

An intelligent hiring platform that leverages AI to automatically analyze resumes against job descriptions, providing ranked candidate recommendations with detailed scoring and insights.

### KEY CAPABILITIES

**📄 Bulk Analysis**
- Upload 50+ resumes at once (PDF/DOCX)
- High-quality text extraction via LlamaParse (PDF) and Mammoth (DOCX)
- Structured data parsing (Skills, Experience, Education)

**🤖 AI Scoring Engine**
- **GPT-4o Integration:** Advanced resume-to-job matching
- **Match Scoring:** 0-100 fit score with detailed rationale
- **Skill Extraction:** Auto-identifies relevant skills 
- **Batch Processing:** Analyze entire pools against job descriptions

**💼 Job Management**
- Rich job profiles with required skills and benefits
- Multi-job support with active status tracking
- CRUD operations for full lifecycle management

**🔍 Filters & Insights**
- Filter by Year of Experience (1+, 3+, 5+, 10+)
- Filter by Education Level (BA, MA, PhD)
- Semantic skill search
- Top Candidates highlight section (Top 15 ranking)

### TECH STACK
- **AI:** OpenAI GPT-4o, LlamaParse
- **Frontend:** React 18, TypeScript, Tailwind, shadcn/ui
- **Backend:** Node.js, Express, Drizzle ORM, Multer
- **Database:** PostgreSQL (Neon Serverless)

---

## 13. Narra
**Overview:** Narra turns a story idea into a picture book. It keeps characters recognizable from page to page and can read the book aloud.

**Tech Stack:** Gemini 3.8 Flash, Gemini 3.1 Flash Image, Gemini 3.1 Flash TTS, React 19, TypeScript, Firebase, Capacitor, IndexedDB

### Readme
# Narra
## From a story idea to a picture book

Gemini 3.8 Flash plans the story and checks the artwork against the characters and scene. Gemini 3.1 Flash Image illustrates each page. When an illustration needs another pass, the app can send a correction for that page.

Gemini 3.1 Flash TTS narrates the text. The app keeps track of which recording goes with each version of a page so edits don’t leave the old narration playing.

---

## 14. Predi AI
**Overview:** Predi AI uses a brand’s product photos and creative brief to plan campaigns, write copy and generate images and video ads.

**Tech Stack:** Gemini 3 Pro, Gemini 3 Pro Image, Veo 3.1, Next.js 15, React 19, TypeScript, PostgreSQL, Drizzle ORM

### Readme
# Predi AI
## From a brief to a campaign

Gemini looks at the product, brand references and campaign goals. It drafts copy and suggests which assets to use in each post.

Gemini 3 Pro Image generates the stills. A background job sends the selected references to Veo 3.1 to make video clips, so you can keep working while the clips render.

---

## 15. Apex Capital AI
**Overview:** Apex Capital AI brings company research, valuation models and market news into one workspace. It can turn an analysis into illustrated presentation slides.

**Tech Stack:** Gemini 3 Pro, Gemini 3 Flash, Gemini 2.5 Flash, Gemini 3 Pro Image, Gemini 2.5 Flash Image, Google Search grounding, React 19, TypeScript

### Readme
# Apex Capital AI
## Investment research and presentations

Gemini 3 Pro analyzes the company with Google Search grounding. Gemini 3 Flash handles the research chat, and Gemini 2.5 Flash helps retrieve news.

The image generation tools serve two purposes. Gemini 2.5 Flash Image illustrates an investment idea. Gemini 3 Pro Image designs slides for a market presentation.

---

## 16. ADIOS
**Overview:** ADIOS turns a brief into a commercial. It drafts a script, generates reference frames and uses them to keep scenes consistent across video clips.

**Tech Stack:** Gemini 3 Pro, Imagen 4, Gemini 2.5 Flash Image, Veo 3.1 Fast, React 19, TypeScript, IndexedDB

### Readme
# ADIOS (Agentic Director's Intelligent Output Studio)
## Agentic AI Video Production Studio

A world-class platform that automates the professional commercial pipeline—acting as an AI Director from pitch to final cut.

### KEY CAPABILITIES

**🎬 Agentic AI Director**
- **Asset Intelligence:** Analyzes uploads (PDFs, Images) for brand voice
- **Collaborative Chat:** Refines vision through natural conversation
- **Production-Ready Scripting:** Generates industry-standard JSON scripts with camera/lighting cues

**👁️ Visual Continuity Engine**
- **Style Reference Locking:** Anchors every scene to a consistent "cinematic DNA"
- **Frame Pairs:** Generates start/end frames for motion consistency
- **Multimodal Logic:** Optimizes prompts for high-end image models

**🎞️ Professional Timeline Editor**
- **Multi-Track:** Custom React-based timeline for video/audio
- **Real-time Sequencing:** Syncs audio clips to video scenes
- **Inspector Panel:** Fine-tune duration, trim, and volume

### TECH STACK
- **Reasoning:** Gemini 3 Pro for scripting and shot planning
- **Video:** Veo 3.1 Fast Generate Preview
- **Images:** Imagen 4.0 & Gemini 2.5 Flash Image
- **Frontend:** React 19, TypeScript, Tailwind CSS
- **Persistence:** IndexedDB (Autosave)

---

## 17. Shorty
**Overview:** Shorty turns a topic into a short video with a script, voiceover, stock footage and timed captions.

**Tech Stack:** Video editing, Speech synthesis, Subtitles, Stock footage

### Readme
# Shorty
## Short-form video

The script sets the timing for the voiceover and captions. Shorty matches stock clips to the narration and assembles them into a portrait or landscape video.

---

## 18. PokePals
**Overview:** PokePals turns a photo into an illustrated trading card. The setting and details in the photo shape the character’s stats, moves and rarity.

**Tech Stack:** Gemini 2.5 Flash, Gemini 3 Pro Image, React 19, TypeScript, Express, PostgreSQL, Drizzle ORM

### Readme
# PokePals
## Collect Your Friends!

A retro-styled web app that transforms photos of your friends into unique collectible monster trading cards powered by AI.

### HOW IT WORKS
1. **Snap:** Take a photo of anyone, anywhere
2. **Transform:** AI analyzes environment/lighting to generate monster stats
3. **Collect:** Add the unique card to your deck
4. **Share:** Show off your Legendary pulls

### CARD ATTRIBUTES
- **Dynamic Stats:** Power Score (0-1000) based on photo quality & location
- **Types:** Fire, Water, Nature, Electric, Psychic, Shadow
- **Rurity System:** Common to Legendary with glow effects
- **Unique Moves:** Two abilities with damage values

### FEATURES
- **3D Card Gallery:** Smooth flip animations and holographic effects
- **Social Feed:** Browse public pulls from other trainers
- **Profile Customization:** Trainer avatars and names
- **Fair Usage:** 10 free cards/month (resets monthly)

### TECH STACK
- **Frontend:** React 19, TypeScript, Tailwind CSS
- **Backend:** Express.js, Node.js, Drizzle ORM
- **AI:** Gemini 2.5 Flash analyzes the photo and Gemini 3 Pro Image illustrates the card
- **Database:** PostgreSQL (Neon Serverless)

---

## 19. Marison Energy Systems
**Overview:** International business development platform specializing in US-Africa trade and investment in the energy sector. Provides context-sensitive and cost-effective solutions for powering Africa with North American expertise and technology.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS, cobe

### Readme
# Marison Energy Systems
## Electric Energy Solutions for North America and Africa

A professional business development platform dedicated to bridging North American technology and expertise with African energy infrastructure needs. Over 28 years of proven track record in connecting Fortune 100 companies with African energy solutions.

### CORE SERVICES

**🔌 Thermal Power Plant Solutions**
- Power plant design and engineering software
- Utility staff tools for performance optimization
- Equipment supplier collaboration

**⚡ Fast-Track Power Generation**
- Packaged power modules for emergency deployment
- Rapid setup and commissioning
- Reliable and efficient solutions

**🎓 Staff Training & Optimization**
- Plant optimization training services
- Performance maintenance capabilities
- Cost-effective operations management

**🌍 Market Expertise**
- 28+ years bridging US-Africa energy sectors
- Strategic planning and regulatory analysis
- Post-acquisition integration services

### KEY ACHIEVEMENTS
- Trusted partnerships with IBM, PW Power Systems, Bell Atlantic, Shaw, and others
- Relationships across African energy authorities (ZESA, Sonelgaz, Volta River Authority)
- Global Ambassador, Edison Electric Institute
- Recognition from US Trade and Development Agency

---

## 20. OFF/ANGLE
**Overview:** I built OFF/ANGLE to help investors evaluate software businesses. Deal teams can question technical documents, trace risks back to the source and turn findings into illustrated slides.

**Tech Stack:** Gemini Interactions API, Gemini 3.6 Flash, Gemini 3.1 Flash Image, Gemini Embedding 2, Gemini File Search, Deep Research, React 19, TypeScript, Express, Firestore, Google Cloud Run

### Readme
# OFF/ANGLE
## From a diligence question to a slide

A deal team can ask where a software company’s infrastructure costs are growing, then follow up on the evidence in its engineering documents. I use the Gemini Interactions API with Gemini 3.6 Flash for the conversation and Gemini File Search to retrieve relevant passages.

For image generation, OFF/ANGLE uses Gemini 3.1 Flash Image. The team can revise a single slide as new information comes in and keep the rest of the deck intact.

---

## 21. Sun-Powered Water Works
**Overview:** Renewable energy and sustainable water infrastructure platform showcasing solar-powered solutions for global water access and management.

**Tech Stack:** React, TypeScript, Renewable Energy, Water Infrastructure, Sustainability

### Readme
# Sun-Powered Water Works
## Solar-Powered Sustainable Water Solutions

A comprehensive platform dedicated to sustainable water infrastructure powered by renewable solar energy, providing solutions for global water access, management, and conservation.

### CORE FOCUS AREAS

**☀️ Solar-Powered Infrastructure**
- Renewable energy solutions for water systems
- Off-grid water pumping and purification
- Climate-resilient water infrastructure design

**💧 Water Access & Management**
- Sustainable water distribution systems
- Smart metering and conservation technologies
- Community water infrastructure solutions

**🌍 Global Impact**
- Solutions for remote and underserved communities
- Scalable renewable water technologies
- Environmental sustainability integration

**📊 Technical Solutions**
- Data-driven resource management
- Real-time system monitoring
- Performance analytics and reporting

### PROJECT IMPACT
- Enables water access through renewable energy
- Reduces carbon footprint of water systems
- Supports sustainable development goals
- Promotes community water independence

---

## 22. Sunset Blooms
**Overview:** Elegant flower subscription platform for a Brattleboro, Vermont florist—hand-cultivated seasonal bouquets delivered weekly, biweekly, monthly, or quarterly with an editorial-style gallery and subscription management.

**Tech Stack:** React, TypeScript, Vite, Tailwind CSS, Subscription Platform

### Readme
# Sunset Blooms
## Your Garden, Delivered

A beautiful flower subscription platform built for Maddy, a florist in Brattleboro, Vermont. Customers choose their delivery cadence and receive hand-cultivated, artfully arranged seasonal bouquets straight from the garden to their door.

### SUBSCRIPTION TIERS
- **Weekly Blooms** — Fresh bouquets every 7 days ($45/week)
- **Biweekly Bouquets** — Lavish delivery every 2 weeks ($75/biweekly)
- **Monthly Garden** — Grand statement piece monthly ($120/month)
- **Quarterly Collection** — Four seasonal masterpieces a year ($200/quarter)

### KEY FEATURES

**🌸 Curated Collections**
- Sourced from exclusive growers for vibrant, long-lasting blooms
- Selections shift with the seasons celebrating rare, unexpected varieties
- Designed with an editorial eye — never ordinary

**📸 Editorial Gallery**
- Lightbox-style arrangement showcase with click-to-explore
- Featured arrangements highlighted with seasonal photography
- Full gallery with 10+ named arrangements

**🚚 From Garden to Door**
- Seasonal blooms hand-cultivated by Maddy in Brattleboro, VT
- Same-day harvest to doorstep delivery
- Subscription cadence tailored to customer rhythm

### TECH STACK
- **Frontend:** React, TypeScript, Vite, Tailwind CSS
- **UI:** Smooth animations, responsive mobile-first design
- **Commerce:** Subscription tier selection and management
