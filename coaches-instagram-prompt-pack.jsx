import { useState } from "react";

const prompts = [
  // CAROUSEL POSTS (10)
  {
    id: 1, category: "Carousel Posts", emoji: "🎠",
    title: "The Transformation Story",
    prompt: `You are a social media copywriter for a [niche] coach. Write a 7-slide Instagram carousel titled "From [Problem] to [Result] in [Timeframe]". Slide 1: Bold hook stating the transformation. Slides 2–6: One key lesson or mindset shift per slide, written in short punchy sentences. Slide 7: CTA inviting followers to DM the word "[KEYWORD]" to learn more. Tone: warm, direct, motivational. My coaching niche is: [INSERT NICHE].`
  },
  {
    id: 2, category: "Carousel Posts", emoji: "🎠",
    title: "The Myth Buster",
    prompt: `Write a 6-slide Instagram carousel for a [niche] coach titled "[NUMBER] Myths About [TOPIC] That Are Keeping You Stuck". Each slide busts one common myth with a bold "MYTH:" line and a "TRUTH:" line underneath. Keep each slide to 2–3 sentences max. End with a slide asking followers to comment which myth surprised them most. My niche: [INSERT NICHE].`
  },
  {
    id: 3, category: "Carousel Posts", emoji: "🎠",
    title: "The Step-by-Step Framework",
    prompt: `Create a 5-slide Instagram carousel teaching my signature framework for [TOPIC]. Title slide: "[NUMBER] Steps to [DESIRED OUTCOME]". Each following slide covers one step with: a bold step title, 2 sentences of explanation, and one actionable micro-tip. Final slide: soft CTA mentioning my [program/offer name]. Write in a clear, empowering tone. My framework topic: [INSERT TOPIC].`
  },
  {
    id: 4, category: "Carousel Posts", emoji: "🎠",
    title: "The Hot Take",
    prompt: `Write a 5-slide Instagram carousel for a [niche] coach that opens with a controversial opinion about [TOPIC]. Slide 1: State the hot take boldly. Slides 2–4: Back it up with 3 reasons or real-world examples. Slide 5: Invite debate — ask followers "Do you agree or disagree? Drop it below." Tone: confident, a little edgy, conversational. Hot take topic: [INSERT TOPIC].`
  },
  {
    id: 5, category: "Carousel Posts", emoji: "🎠",
    title: "The Client Win Breakdown",
    prompt: `Write a 6-slide Instagram carousel breaking down a real client success story. Slide 1: Hook — "How [Client Name or 'My Client'] went from [Problem] to [Result]". Slides 2–4: Three key turning points or decisions that made the difference. Slide 5: The exact strategy or mindset shift used. Slide 6: CTA inviting people who want the same result to send a DM. Keep it specific and story-driven. Client result to highlight: [INSERT RESULT].`
  },
  {
    id: 6, category: "Carousel Posts", emoji: "🎠",
    title: "The 'What I Wish I Knew' Post",
    prompt: `Write a 7-slide Instagram carousel for a [niche] coach titled "[NUMBER] Things I Wish I Knew Before [MILESTONE/EVENT]". Each slide shares one honest lesson in a personal, reflective tone. Avoid being preachy — make it feel like advice from a trusted friend. End with a question asking followers what they wish they had known. My milestone/topic: [INSERT TOPIC].`
  },
  {
    id: 7, category: "Carousel Posts", emoji: "🎠",
    title: "The 'Signs You Need This' Post",
    prompt: `Create a 6-slide Instagram carousel titled "[NUMBER] Signs You Need [COACHING SOLUTION/TOPIC]". Each slide describes one specific, relatable sign or symptom that the ideal client would recognize in themselves. Use "you" language and empathetic tone. Last slide: normalize the struggle and introduce how you help. My coaching solution: [INSERT SOLUTION].`
  },
  {
    id: 8, category: "Carousel Posts", emoji: "🎠",
    title: "The Quick Tips List",
    prompt: `Write a 6-slide Instagram carousel titled "[NUMBER] Quick Tips to [ACHIEVE OUTCOME] This Week". Each slide = one tip written in bold headline + 1–2 sentence explanation. Tips should be immediately actionable, not vague. End with a CTA to save the post for later. Keep the tone energetic and practical. Outcome topic: [INSERT TOPIC].`
  },
  {
    id: 9, category: "Carousel Posts", emoji: "🎠",
    title: "The 'Before & After Mindset' Carousel",
    prompt: `Create a 5-slide Instagram carousel showing a mindset shift for [niche] clients. Title: "Stop Thinking This → Start Thinking This". Each slide presents one "old belief" on the left and a reframe on the right, with a short explanation of why the shift matters. Final slide: encourage followers to screenshot the one that hit hardest. My niche: [INSERT NICHE].`
  },
  {
    id: 10, category: "Carousel Posts", emoji: "🎠",
    title: "The 'Day in My Life' Value Carousel",
    prompt: `Write a 6-slide Instagram carousel styled as "A Day in the Life of a [YOUR TITLE]" that subtly showcases your expertise and lifestyle. Each slide = one part of the day with a brief story moment AND a value tip embedded naturally. Tone: behind-the-scenes, authentic, aspirational without being braggy. End with a CTA to follow for more. My title/role: [INSERT ROLE].`
  },

  // REELS HOOKS & CAPTIONS (15)
  {
    id: 11, category: "Reels Hooks & Captions", emoji: "🎬",
    title: "The Scroll-Stopping Opening Hook",
    prompt: `Write 10 different opening hook lines for an Instagram Reel for a [niche] coach. Each hook should be under 8 words, create curiosity or urgency, and make someone stop scrolling. Mix these styles: question hooks, bold statement hooks, "nobody talks about this" hooks, and relatable struggle hooks. My reel topic: [INSERT TOPIC].`
  },
  {
    id: 12, category: "Reels Hooks & Captions", emoji: "🎬",
    title: "The 'Mistake' Reel Caption",
    prompt: `Write an Instagram Reel caption for a [niche] coach revealing a common mistake their audience makes. Structure: 1-line hook, 3–4 lines expanding on the mistake and why it happens, 2 lines on what to do instead, question CTA at the end. Use line breaks for readability. Emoji: 2–3 max. Mistake topic: [INSERT MISTAKE].`
  },
  {
    id: 13, category: "Reels Hooks & Captions", emoji: "🎬",
    title: "The Story-Driven Reel Caption",
    prompt: `Write a caption for an Instagram Reel where a [niche] coach shares a personal story about [TOPIC]. Structure: hook (1 line), story setup (2–3 lines), turning point (2 lines), lesson learned (2 lines), CTA asking followers to share their experience. Keep it raw and human — avoid sounding polished or corporate. Story topic: [INSERT STORY TOPIC].`
  },
  {
    id: 14, category: "Reels Hooks & Captions", emoji: "🎬",
    title: "The 'Unpopular Opinion' Reel",
    prompt: `Write a script and caption for a 30-second Instagram Reel where a [niche] coach shares an unpopular opinion about [TOPIC]. Script: 3–4 punchy lines to say on camera, building to the opinion reveal. Caption: expands on the opinion with 3 supporting points, ends with "agree or disagree?" Tone: bold, a little provocative, backed by expertise. Opinion topic: [INSERT TOPIC].`
  },
  {
    id: 15, category: "Reels Hooks & Captions", emoji: "🎬",
    title: "The 'Quick Tip Tuesday' Reel",
    prompt: `Write a 3-line on-camera script and matching caption for a weekly "Quick Tip" Instagram Reel for a [niche] coach. The tip should be specific, immediately actionable, and deliverable in under 45 seconds. Caption format: one-line hook + tip expanded in 3 bullet points + save reminder CTA. Weekly tip topic: [INSERT TIP TOPIC].`
  },
  {
    id: 16, category: "Reels Hooks & Captions", emoji: "🎬",
    title: "The 'Real Talk' Reel",
    prompt: `Write a candid, conversational Instagram Reel script for a [niche] coach doing a "real talk" style video about [TOPIC]. Tone: like talking to a friend over coffee — honest, a little vulnerable, no fluff. Script length: 60–90 seconds spoken. Include 3 moments where the coach pauses for emphasis. End with a soft CTA. Topic: [INSERT TOPIC].`
  },
  {
    id: 17, category: "Reels Hooks & Captions", emoji: "🎬",
    title: "The Value-Drop Reel Caption",
    prompt: `Write an Instagram caption for a value-packed Reel where a [niche] coach shares [NUMBER] tips about [TOPIC]. Caption structure: bold hook line, intro sentence, numbered list of tips (1 line each), closing line encouraging saves and shares. Max length: 150 words. Use 3–4 relevant emojis. Topic: [INSERT TOPIC].`
  },
  {
    id: 18, category: "Reels Hooks & Captions", emoji: "🎬",
    title: "The 'Swipe for the Hack' Reel Tease",
    prompt: `Write a 30-second Instagram Reel script that teases a hack or shortcut for [niche] coaches/clients, then directs viewers to a linked carousel or resource. The script should build curiosity in the first 5 seconds, hint at the payoff, and drive action at the end. Also write the matching caption with a clear CTA. Hack topic: [INSERT HACK].`
  },
  {
    id: 19, category: "Reels Hooks & Captions", emoji: "🎬",
    title: "The 'Day 1 vs Day 365' Reel",
    prompt: `Write a caption and script for an Instagram Reel contrasting where a client (or the coach) started vs. where they are now in [NICHE/AREA]. Script: 4–5 punchy lines contrasting the before and after, ending with an empowering statement. Caption: story format, 80–120 words, ending with a CTA asking followers what "Day 1" looked like for them. Topic: [INSERT TRANSFORMATION TOPIC].`
  },
  {
    id: 20, category: "Reels Hooks & Captions", emoji: "🎬",
    title: "The 'Things I Stopped Doing' Reel",
    prompt: `Write a Reel script and caption for a [niche] coach sharing [NUMBER] things they stopped doing that transformed their [results/life/business]. Script: conversational, 45–60 seconds. Each "thing" gets one punchy line with a brief why. Caption: mirrors the script with a reflective opener and ends with asking followers what they need to stop doing. Topic: [INSERT NICHE/CONTEXT].`
  },
  {
    id: 21, category: "Reels Hooks & Captions", emoji: "🎬",
    title: "The Objection-Busting Reel",
    prompt: `Write a 45-second Reel script for a [niche] coach addressing the most common objection their ideal client has about [PROGRAM/TOPIC]. Script structure: name the objection directly, validate the feeling, reframe it with a new perspective, end with a confident CTA. Also write the caption in an empathetic, direct tone. Objection to address: [INSERT OBJECTION].`
  },
  {
    id: 22, category: "Reels Hooks & Captions", emoji: "🎬",
    title: "The 'POV' Reel Caption",
    prompt: `Write 5 different "POV:" style Instagram Reel captions for a [niche] coach. Each should paint a vivid picture of what life looks like after achieving [DESIRED RESULT], written in second person ("you"). Make them aspirational but grounded and believable. Each caption: 3–5 lines, ends with a question or CTA. Desired result: [INSERT RESULT].`
  },
  {
    id: 23, category: "Reels Hooks & Captions", emoji: "🎬",
    title: "The 'Watch This If You...' Hook Pack",
    prompt: `Write 8 "Watch this if you..." opening lines for Instagram Reels targeting [niche] coaches' ideal clients. Each line should immediately speak to a specific pain point, desire, or identity of the target audience. Make them highly specific — avoid generic phrases. Target audience: [INSERT IDEAL CLIENT DESCRIPTION].`
  },
  {
    id: 24, category: "Reels Hooks & Captions", emoji: "🎬",
    title: "The Behind-the-Scenes Reel",
    prompt: `Write a caption for an Instagram Reel showing behind-the-scenes of [ACTIVITY] in a [niche] coach's work or life. Tone: transparent, relatable, humanizing. Structure: casual opener, 3–4 lines sharing what's happening and why it matters, 1 line connecting it to the audience's journey, CTA to comment or DM. Activity: [INSERT BTS ACTIVITY].`
  },
  {
    id: 25, category: "Reels Hooks & Captions", emoji: "🎬",
    title: "The 'No Fluff' Value Reel Script",
    prompt: `Write a no-fluff, straight-to-value 60-second Reel script for a [niche] coach teaching [TOPIC]. No intro, no "hey guys", no filler. Start with the first tip immediately. Use a rapid-fire format: tip + one sentence explanation, repeated [NUMBER] times. End with a direct CTA. Also write a 3-line caption. Topic: [INSERT TOPIC].`
  },

  // STORY ENGAGEMENT PROMPTS (10)
  {
    id: 26, category: "Story Engagement", emoji: "📱",
    title: "The Poll Story Series",
    prompt: `Write a 5-story Instagram sequence for a [niche] coach using poll stickers to boost engagement. Each story includes: the visual concept/context, the poll question, and the two answer options. Make the polls feel fun and low-stakes while subtly revealing the audience's pain points and desires. Stories should flow as a narrative. Topic/theme: [INSERT THEME].`
  },
  {
    id: 27, category: "Story Engagement", emoji: "📱",
    title: "The 'This or That' Story",
    prompt: `Write 6 "This or That?" Instagram Story poll ideas for a [niche] coach that are highly relevant to their audience's lifestyle, goals, or struggles. Each should be fun and shareable but also give the coach insight into their audience. Format: Visual idea + "This:" option + "That:" option + follow-up story if needed. Niche: [INSERT NICHE].`
  },
  {
    id: 28, category: "Story Engagement", emoji: "📱",
    title: "The Question Box Story",
    prompt: `Write the copy for an Instagram Story using a question box sticker for a [niche] coach. Include: the setup text above the box (2 lines max, creates curiosity), the placeholder text inside the box, and a follow-up story idea for how to respond to answers publicly. Make it feel inviting and safe to respond to. Topic: [INSERT TOPIC].`
  },
  {
    id: 29, category: "Story Engagement", emoji: "📱",
    title: "The Behind-the-Scenes Story Sequence",
    prompt: `Write a 6-story Instagram behind-the-scenes sequence for a [niche] coach sharing [ACTIVITY/MOMENT]. Each story: brief caption text (1–2 lines), suggested visual, and any sticker/interaction element to add. Make the sequence feel like an authentic day-in-the-life while subtly building authority and desire for the coach's offer. Activity: [INSERT ACTIVITY].`
  },
  {
    id: 30, category: "Story Engagement", emoji: "📱",
    title: "The 'Swipe Up' / Link Story",
    prompt: `Write the text overlay copy for 3 Instagram Stories driving traffic to [DESTINATION: freebie/sales page/podcast/etc.] for a [niche] coach. Each story should use a different psychological trigger: curiosity, urgency, and social proof. Include: main headline text, supporting line, and CTA text on the link sticker. Destination: [INSERT DESTINATION].`
  },
  {
    id: 31, category: "Story Engagement", emoji: "📱",
    title: "The Countdown Story Sequence",
    prompt: `Write a 4-story Instagram sequence building hype for an upcoming launch, event, or content drop for a [niche] coach using a countdown sticker. Story 1: tease with curiosity. Story 2: hint at the value/outcome. Story 3: social proof or transformation snippet. Story 4: countdown + CTA to turn on notifications. Keep all text under 15 words per story. Launch topic: [INSERT LAUNCH].`
  },
  {
    id: 32, category: "Story Engagement", emoji: "📱",
    title: "The 'Rate Yourself' Story",
    prompt: `Write an Instagram Story using a slider emoji sticker for a [niche] coach to boost engagement. Include: the question/prompt text, the emoji for the slider, and a follow-up story responding to high vs low slider responses. Make it feel like a fun self-assessment relevant to the audience's goals. Topic: [INSERT TOPIC].`
  },
  {
    id: 33, category: "Story Engagement", emoji: "📱",
    title: "The Testimonial Story",
    prompt: `Write the text overlay copy for an Instagram Story sharing a client testimonial for a [niche] coach. Include: attention-grabbing headline pulling the best quote from the result, supporting context (1 line), and a soft CTA. Also write a follow-up story that explains how to get similar results. Client result to highlight: [INSERT RESULT].`
  },
  {
    id: 34, category: "Story Engagement", emoji: "📱",
    title: "The 'Ask Me Anything' Promo Story",
    prompt: `Write a 3-story Instagram sequence for a [niche] coach promoting an "Ask Me Anything" session using the question box sticker. Story 1: announce and create excitement. Story 2: give example questions to lower the barrier. Story 3: personal invitation making followers feel seen. Keep each story text under 20 words. Niche/topic area: [INSERT NICHE].`
  },
  {
    id: 35, category: "Story Engagement", emoji: "📱",
    title: "The Weekly Engagement Routine",
    prompt: `Create a 5-day Instagram Story engagement script for a [niche] coach — one story concept per day (Monday–Friday). Each day: theme, text overlay copy, sticker type to use, and engagement goal. The week should feel varied — mix polls, education, personal moments, and CTAs — while building toward a Friday soft sell. Niche: [INSERT NICHE].`
  },

  // NEWSLETTER / EMAIL PROMPTS (8)
  {
    id: 36, category: "Email & Newsletter", emoji: "📧",
    title: "The Weekly Value Email",
    prompt: `Write a weekly email newsletter for a [niche] coach sharing one actionable tip about [TOPIC]. Format: punchy subject line, 2-line opener that hooks immediately, main tip explained in 150–200 words, one real-world example or mini story, and a PS line with a soft offer mention. Tone: like a smart friend who happens to be an expert. Topic: [INSERT TOPIC].`
  },
  {
    id: 37, category: "Email & Newsletter", emoji: "📧",
    title: "The Story Email",
    prompt: `Write a narrative-driven email for a [niche] coach that opens with a personal story and leads to a lesson and soft offer. Structure: story hook (3–4 sentences), story arc with a turning point, lesson extracted from the story, bridge to how the coach helps clients experience the same shift, CTA. Max 300 words. Story concept: [INSERT STORY].`
  },
  {
    id: 38, category: "Email & Newsletter", emoji: "📧",
    title: "The 'Here's What I'm Seeing' Email",
    prompt: `Write an email for a [niche] coach sharing an observation or trend they're noticing among their clients or in their industry. Tone: insider perspective, thoughtful, slightly urgent. Structure: observation opener, 3 supporting points, what this means for the reader, CTA to reply or take action. Max 250 words. Observation topic: [INSERT OBSERVATION].`
  },
  {
    id: 39, category: "Email & Newsletter", emoji: "📧",
    title: "The Re-engagement Email",
    prompt: `Write a re-engagement email for a [niche] coach's list that hasn't heard from them in a while. Open with an honest, non-salesy acknowledgment of the silence. Share one valuable insight or update. Remind them of the value of being on the list. End with a simple reply CTA to confirm they want to stay. Tone: warm, humble, genuine.`
  },
  {
    id: 40, category: "Email & Newsletter", emoji: "📧",
    title: "The Launch Announcement Email",
    prompt: `Write a launch announcement email for a [niche] coach opening enrollment for [PROGRAM NAME]. Structure: exciting but grounded opener, what the program is and who it's for (2–3 sentences), 3 bullet points on what they'll get/achieve, urgency element (spots/deadline), clear CTA button text and link placeholder. Tone: energetic but not hype-y. Program details: [INSERT PROGRAM INFO].`
  },
  {
    id: 41, category: "Email & Newsletter", emoji: "📧",
    title: "The Freebie Delivery Email",
    prompt: `Write the delivery email for a [niche] coach sending a new subscriber their freebie ([FREEBIE NAME]). Include: warm welcome, freebie access link, one sentence on what to do with it, a quick story about why you created it, and what to expect from future emails. End with an invitation to reply and introduce themselves. Keep it under 200 words. Freebie: [INSERT FREEBIE NAME].`
  },
  {
    id: 42, category: "Email & Newsletter", emoji: "📧",
    title: "The Subject Line Pack",
    prompt: `Write 15 email subject lines for a [niche] coach's newsletter covering [TOPIC AREA]. Include a mix of: curiosity-gap subjects, benefit-driven subjects, story-teaser subjects, question subjects, and bold/provocative subjects. Each should feel personal, not salesy. Avoid clickbait. Topic area: [INSERT TOPIC].`
  },
  {
    id: 43, category: "Email & Newsletter", emoji: "📧",
    title: "The Client Case Study Email",
    prompt: `Write an email for a [niche] coach sharing a client case study. Structure: subject line, story-driven opener featuring the client's before state, the journey and key breakthrough, the result achieved, 2–3 sentences on what made the difference (the coach's method), soft CTA for interested readers. Keep it human and specific — no vague results. Result to highlight: [INSERT CLIENT RESULT].`
  },

  // BIO & PROFILE PROMPTS (7)
  {
    id: 44, category: "Bio & Profile", emoji: "👤",
    title: "The Power Bio",
    prompt: `Write 3 versions of an Instagram bio for a [niche] coach. Version 1: result-focused (leads with transformation). Version 2: identity-focused (leads with who they help). Version 3: personality-focused (leads with a bold statement or hook). Each bio: max 150 characters, includes 1 emoji, ends with a CTA line. My niche and what I do: [INSERT INFO].`
  },
  {
    id: 45, category: "Bio & Profile", emoji: "👤",
    title: "The Highlight Cover Titles",
    prompt: `Write 8 Instagram Highlight cover title ideas for a [niche] coach. Titles should be short (1–3 words), intriguing, and clearly signal the content inside. Mix categories: social proof, free resources, about the coach, offers, tips, and community. Also write a one-sentence description of what each highlight should contain. Niche: [INSERT NICHE].`
  },
  {
    id: 46, category: "Bio & Profile", emoji: "👤",
    title: "The Pinned Post Caption",
    prompt: `Write a caption for a pinned Instagram post for a [niche] coach that serves as a "Start Here" introduction for new profile visitors. Include: who you are and who you help (2 lines), your unique approach or story (3 lines), what they'll get from following you (2 lines), CTA to access a freebie or DM. Max 200 words. Coach info: [INSERT YOUR INFO].`
  },
  {
    id: 47, category: "Bio & Profile", emoji: "👤",
    title: "The Link-in-Bio Page Copy",
    prompt: `Write copy for a [niche] coach's link-in-bio page (Linktree or similar). Include: a headline (1 line), a sub-headline explaining who you help and how (1 line), and 5–6 button label options for: freebie, main offer, Instagram, newsletter signup, and podcast/YouTube. Keep each button label under 6 words. My offers and links: [INSERT YOUR LINKS].`
  },
  {
    id: 48, category: "Bio & Profile", emoji: "👤",
    title: "The 'About Me' Story Post",
    prompt: `Write a personal "About Me" Instagram caption for a [niche] coach that builds connection and trust with new followers. Include: a relatable opener, a brief personal story about why you started coaching, 2–3 things about your personality or life outside work, what you help people achieve, and a welcoming CTA. Tone: warm, real, not corporate. My background: [INSERT YOUR STORY].`
  },
  {
    id: 49, category: "Bio & Profile", emoji: "👤",
    title: "The Content Pillar Planner",
    prompt: `Define 5 content pillars for a [niche] coach's Instagram strategy. For each pillar: name it (2–3 words), describe it in 1 sentence, give 3 specific post ideas, and suggest an ideal content format (carousel, Reel, Story, static post). Pillars should cover: expertise, personal brand, client results, education, and community-building. My niche and audience: [INSERT INFO].`
  },
  {
    id: 50, category: "Bio & Profile", emoji: "👤",
    title: "The 30-Day Content Calendar",
    prompt: `Create a 30-day Instagram content calendar for a [niche] coach. For each day include: content format (Reel/Carousel/Story/Static), topic, and the content goal (educate/entertain/convert/connect). Mix formats and goals evenly. Week 4 should build toward a soft promotional push. Output as a clean day-by-day list. My niche, offer, and audience: [INSERT INFO].`
  }
];

const categories = [...new Set(prompts.map(p => p.category))];
const categoryColors = {
  "Carousel Posts": { bg: "#FFF0F6", accent: "#FF4D8D", light: "#FFD6E8" },
  "Reels Hooks & Captions": { bg: "#F0F4FF", accent: "#4D6EFF", light: "#D6DFFF" },
  "Story Engagement": { bg: "#F0FFF8", accent: "#00C97A", light: "#C2F0DC" },
  "Email & Newsletter": { bg: "#FFF8F0", accent: "#FF8C4D", light: "#FFE0C2" },
  "Bio & Profile": { bg: "#F8F0FF", accent: "#9B4DFF", light: "#E0C2FF" },
};

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [copied, setCopied] = useState(null);
  const [expanded, setExpanded] = useState(null);

  const filtered = prompts.filter(p => {
    const matchCat = activeCategory === "All" || p.category === activeCategory;
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.prompt.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const handleCopy = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  const colors = (cat) => categoryColors[cat] || { bg: "#F5F5F5", accent: "#888", light: "#DDD" };

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #1a0a2e 0%, #0d1b3e 50%, #0a2d1a 100%)",
      color: "#fff",
      padding: "0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #FF4D8D 0%, #FF8C4D 50%, #FFD700 100%)",
        padding: "48px 24px 36px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          background: "repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.03) 20px, rgba(255,255,255,0.03) 40px)",
        }} />
        <div style={{ position: "relative" }}>
          <div style={{ fontSize: 13, letterSpacing: "0.25em", textTransform: "uppercase", color: "rgba(255,255,255,0.85)", marginBottom: 12, fontFamily: "Georgia, serif" }}>
            The Coach's Instagram
          </div>
          <h1 style={{
            fontSize: "clamp(28px, 6vw, 52px)",
            fontWeight: "bold",
            margin: "0 0 8px",
            lineHeight: 1.15,
            textShadow: "0 2px 20px rgba(0,0,0,0.2)",
            fontFamily: "Georgia, serif",
          }}>
            AI Prompt Pack 2026
          </h1>
          <p style={{ fontSize: 16, color: "rgba(255,255,255,0.9)", margin: "0 0 20px", fontStyle: "italic" }}>
            50 done-for-you prompts to create scroll-stopping Instagram content
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            {[["🎠", "10 Carousels"], ["🎬", "15 Reels"], ["📱", "10 Stories"], ["📧", "8 Emails"], ["👤", "7 Bio & Profile"]].map(([e, l]) => (
              <span key={l} style={{
                background: "rgba(255,255,255,0.2)", backdropFilter: "blur(10px)",
                borderRadius: 20, padding: "6px 14px", fontSize: 13, fontWeight: "600",
                border: "1px solid rgba(255,255,255,0.3)",
              }}>{e} {l}</span>
            ))}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div style={{ padding: "24px 20px 0", maxWidth: 900, margin: "0 auto" }}>
        {/* Search */}
        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="🔍  Search prompts..."
          style={{
            width: "100%", boxSizing: "border-box",
            padding: "12px 18px", borderRadius: 12, border: "1px solid rgba(255,255,255,0.15)",
            background: "rgba(255,255,255,0.08)", color: "#fff", fontSize: 15,
            outline: "none", marginBottom: 16, backdropFilter: "blur(10px)",
          }}
        />

        {/* Category Filters */}
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 24 }}>
          {["All", ...categories].map(cat => {
            const isActive = activeCategory === cat;
            const c = colors(cat);
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: "8px 16px", borderRadius: 20, border: "none", cursor: "pointer",
                  fontSize: 13, fontWeight: "600", transition: "all 0.2s",
                  background: isActive ? (cat === "All" ? "#fff" : c.accent) : "rgba(255,255,255,0.1)",
                  color: isActive ? (cat === "All" ? "#1a0a2e" : "#fff") : "rgba(255,255,255,0.75)",
                  boxShadow: isActive ? "0 4px 15px rgba(0,0,0,0.3)" : "none",
                }}
              >
                {cat === "All" ? "✨ All 50" : `${prompts.find(p=>p.category===cat)?.emoji} ${cat}`}
              </button>
            );
          })}
        </div>

        {/* Count */}
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.5)", marginBottom: 16 }}>
          Showing {filtered.length} prompt{filtered.length !== 1 ? "s" : ""}
        </div>
      </div>

      {/* Prompts Grid */}
      <div style={{
        maxWidth: 900, margin: "0 auto", padding: "0 20px 60px",
        display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16,
      }}>
        {filtered.map(p => {
          const c = colors(p.category);
          const isExpanded = expanded === p.id;
          return (
            <div key={p.id} style={{
              background: c.bg, borderRadius: 16, overflow: "hidden",
              border: `2px solid ${c.light}`,
              transition: "transform 0.2s, box-shadow 0.2s",
              boxShadow: "0 4px 20px rgba(0,0,0,0.15)",
            }}
              onMouseEnter={e => e.currentTarget.style.transform = "translateY(-3px)"}
              onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}
            >
              {/* Card Header */}
              <div style={{
                background: c.accent, padding: "12px 16px",
                display: "flex", justifyContent: "space-between", alignItems: "center",
              }}>
                <span style={{ fontSize: 11, color: "rgba(255,255,255,0.85)", fontWeight: "600", letterSpacing: "0.1em", textTransform: "uppercase" }}>
                  {p.emoji} {p.category}
                </span>
                <span style={{
                  background: "rgba(255,255,255,0.25)", color: "#fff",
                  fontSize: 11, fontWeight: "700", padding: "2px 8px", borderRadius: 10,
                }}>#{p.id}</span>
              </div>

              {/* Card Body */}
              <div style={{ padding: "16px" }}>
                <h3 style={{
                  margin: "0 0 10px", fontSize: 16, fontWeight: "700",
                  color: "#1a1a2e", lineHeight: 1.3, fontFamily: "Georgia, serif",
                }}>{p.title}</h3>

                <p style={{
                  margin: "0 0 14px", fontSize: 13, color: "#444", lineHeight: 1.6,
                  display: isExpanded ? "block" : "-webkit-box",
                  WebkitLineClamp: isExpanded ? "unset" : 3,
                  WebkitBoxOrient: "vertical",
                  overflow: isExpanded ? "visible" : "hidden",
                }}>
                  {p.prompt}
                </p>

                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    onClick={() => setExpanded(isExpanded ? null : p.id)}
                    style={{
                      flex: 1, padding: "8px 0", borderRadius: 8,
                      border: `2px solid ${c.light}`, background: "white",
                      color: c.accent, fontSize: 12, fontWeight: "700",
                      cursor: "pointer", transition: "all 0.15s",
                    }}
                  >
                    {isExpanded ? "▲ Collapse" : "▼ Expand"}
                  </button>
                  <button
                    onClick={() => handleCopy(p.id, p.prompt)}
                    style={{
                      flex: 1, padding: "8px 0", borderRadius: 8,
                      border: "none", background: copied === p.id ? "#22c55e" : c.accent,
                      color: "#fff", fontSize: 12, fontWeight: "700",
                      cursor: "pointer", transition: "all 0.15s",
                    }}
                  >
                    {copied === p.id ? "✓ Copied!" : "Copy Prompt"}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer */}
      <div style={{
        textAlign: "center", padding: "24px",
        borderTop: "1px solid rgba(255,255,255,0.1)",
        color: "rgba(255,255,255,0.4)", fontSize: 13,
      }}>
        The Coach's Instagram AI Prompt Pack 2026 · 50 Prompts · Ready to Sell on Gumroad
      </div>
    </div>
  );
}
