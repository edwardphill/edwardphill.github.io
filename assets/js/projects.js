// ============================================================
// PROJECTS — edit this file to update the portfolio.
//
// To add a project: copy one { ... } block, paste it where you
// want it in the list (top = shown first), and change the text.
//
//   name:  project name (lowercase to match the site)
//   year:  year built
//   tools: what you built it with (optional)
//   url:   live link (optional — leave "" for internal/private work)
//   desc:  one or two lines
//
// "PROJECTS" shows as the main numbered list.
// "EARLY_WORK" shows below it as a compact archive.
// To hide something without deleting it, add  hidden: true
// ============================================================

const PROJECTS = [
  {
    name: "nashville anglers club / fly ai",
    year: 2026,
    tools: "claude code, vercel, supabase",
    url: "https://angler-club.vercel.app/",
    desc: "fishing and hunting trip calendars for a club in any city. no login — post a trip, rsvp, trip reports. tabs for an ai trip planner (\"elk or caney tomorrow?\"), tennessee and georgia trout stocking maps, the fly picker, and the trout species map.",
  },
  {
    name: "fly picker",
    year: 2026,
    tools: "claude code, python, vercel",
    url: "https://github.com/edwardphill/fly-picker",
    desc: "ranks flies for where and when you're fishing. 368 patterns, 44 food items, live usgs gauge and weather. hand-researched monthly plans for the caney fork, elk, tellico, hiwassee, south holston and watauga — two or three flies, and a straight call on dries.",
  },
  {
    name: "nina",
    year: 2026,
    tools: "claude code, vercel",
    url: "https://ninainterior.com",
    desc: "shazam for rooms. screenshot a room from instagram and identify the exact pieces in it — not dupes. built for designers and dealers.",
  },
  {
    name: "indy wreck finder",
    year: 2026,
    tools: "claude code, vercel, supabase",
    url: "https://github.com/edwardphill/indy",
    desc: "where the gold went down. 109,000+ wreck records (uk hydrographic office + noaa) on a seabed chart, 35 treasure leads, and a working-notes page for every wreck. part of indy, a modern indiana jones project that also uses lidar to find historic sites in tennessee.",
  },
  {
    name: "shipwreck mcp",
    year: 2026,
    tools: "claude code, mcp",
    url: "https://github.com/edwardphill/shipwreck-mcp",
    desc: "an mcp server for shipwrecks. point claude, cursor or any mcp client at one url to search 115,000+ wrecks, find wrecks near a point, pull treasure leads, and post notes.",
  },
  {
    name: "tremor",
    year: 2026,
    tools: "claude code, python, github actions",
    url: "",
    desc: "big market events show up online before they show up in prices. watches 61 topics across x, reddit, news, forums and analysts, and emails only when something deepseek-sized is happening — claude makes the final call.",
  },
  {
    name: "trout stocking map",
    year: 2026,
    tools: "claude code, vercel, supabase",
    url: "https://github.com/edwardphill/trout-stocker",
    desc: "every stocked trout water in tennessee and georgia on one map, no sign-in. twra's schedule plus georgia's weekly report, read daily by claude.",
  },
  {
    name: "times free press outdoor column",
    year: 2026,
    tools: "",
    url: "",
    desc: "first-person freshwater fishing column for the chattanooga times free press.",
    hidden: true,
  },
  {
    name: "arrowhead atlas",
    year: 2026,
    tools: "claude code, next.js, supabase",
    url: "https://edwardphill.github.io/arrowhead/",
    desc: "log arrowhead finds on a private map, share them to a community map that can't be used to locate sites, and scrub through 13,000 years of point types.",
  },
  {
    name: "roadkill",
    year: 2026,
    tools: "claude code, next.js, supabase, vercel",
    url: "https://github.com/edwardphill/roadkill",
    desc: "log roadkill, check whether you can legally salvage it in your state, and claim the pickup. builds a geotagged dataset of wildlife-vehicle collisions.",
  },
  {
    name: "trout species map",
    year: 2026,
    tools: "claude code",
    url: "https://angler-club.vercel.app/trout",
    desc: "a global life list for trout. 115 species and subspecies on a clickable world chart — log a catch and the range fills in. lives inside the anglers club.",
  },
  {
    name: "tip lab",
    year: 2026,
    tools: "claude",
    url: "",
    desc: "in progress. monitors how ai models (including deepseek) answer political prompts — media analytics pointed at ai answers, for advocacy and comms teams.",
  },
  {
    name: "ruffed grouse in tennessee",
    year: 2026,
    tools: "claude, github pages, ebird api",
    url: "https://edwardphill.github.io/tn-grouse/",
    desc: "a field report and mapped database of a century of tennessee ruffed grouse sightings, from christmas bird counts, hunter reports and ebird.",
  },
  {
    name: "r2r2r invite",
    year: 2026,
    tools: "claude, github pages, firebase",
    url: "https://github.com/edwardphill/r2r2r",
    desc: "interactive broadsheet invite to get friends to run grand canyon rim-to-rim-to-rim. wsj-style route map and elevation profile, signature wall, weekend voting.",
  },
  {
    name: "lunger",
    year: 2026,
    tools: "claude, github pages",
    url: "https://edwardphill.github.io/lunger",
    desc: "interactive research report comparing tobacco and cannabis smoking on the lungs, with a risk calculator and recovery timeline.",
  },
  {
    name: "la field",
    year: 2026,
    tools: "claude code, next.js, firebase",
    url: "https://github.com/edwardphill/la-field",
    desc: "project management and design output for landscape architects — concept sketches, bubble diagrams, planting plans to share with clients.",
  },
  {
    name: "ops dashboard",
    year: 2026,
    tools: "claude code, firebase, github",
    url: "",
    desc: "internal tool in active use across multiple teams and departments at boatsetter and getmyboat. tracks growth, curate, and strategic partnership metrics across marketing, sales, account management, and cx.",
  },
  {
    name: "ai sdr prospecting",
    year: 2026,
    tools: "claude code",
    url: "",
    desc: "built the prospecting step of the boatsetter and getmyboat ai sdr outbound tool.",
  },
  {
    name: "groupcal",
    year: 2026,
    tools: "claude",
    url: "https://group-cal-dec52.web.app/",
    desc: "group text shared calendars. events get lost in group chats — create a calendar for your chat for upcoming concerts, games, parties, etc.",
  },
  {
    name: "stock picker",
    year: 2026,
    tools: "claude",
    url: "",
    desc: "email distro of bear/bull case for an individual stock, sent daily at 7am ct. autobuys on strong buy signal. portfolio up 8%.",
  },
  {
    name: "ncaa march madness upsets tracker",
    year: 2026,
    tools: "claude, github pages",
    url: "https://edwardphill.github.io/ncaa-upsets/",
    desc: "tracks upsets through the tournament.",
  },
  {
    name: "daily github tracker",
    year: 2026,
    tools: "claude, firebase",
    url: "",
    desc: "track lifestyle yes/no habits github-style.",
  },
  {
    name: "sales app",
    year: 2026,
    tools: "react, claude cowork",
    url: "",
    desc: "boatsetter sales comp tracking for san diego and destin markets.",
  },
  {
    name: "erik foss portfolio",
    year: 2026,
    tools: "",
    url: "https://github.com/edwardphill/erik-foss-portfolio",
    desc: "portfolio site built for erik foss.",
  },
  {
    name: "listing improvement tool",
    year: 2025,
    tools: "replit",
    url: "https://boat-health-tracker-edwardpassanohi.replit.app/",
    desc: "web scraper — add a boatsetter url, get listing improvements.",
  },
  {
    name: "fishing leaderboard",
    year: 2025,
    tools: "replit",
    url: "https://fishing-leaderboard.replit.app/",
    desc: "upload photos of fish and track an active leaderboard.",
  },
  {
    name: "deepwork",
    year: 2025,
    tools: "",
    url: "https://github.com/edwardphill/Deepwork",
    desc: "",
  },
  {
    name: "meme-me",
    year: 2021,
    tools: "",
    url: "https://meme-me-app.herokuapp.com/",
    desc: "a social meme-ing app built with my columbia bootcamp team. focused on photo upload.",
  },
  {
    name: "match the hatch",
    year: 2021,
    tools: "",
    url: "https://edwardphill.github.io/match-the-hatch/",
    desc: "a fly fishing matching game.",
  },
  {
    name: "nyc marathon app",
    year: 2021,
    tools: "firebase",
    url: "https://edwardphill.github.io/marathon-miles/",
    desc: "app for the 2020 nyc marathon to log miles.",
  },
  {
    name: "subway messaging app",
    year: 2021,
    tools: "",
    url: "https://subway-stories-3e972.web.app/",
    desc: "subway messaging app with my cu team. focused on front-end design.",
  },
  {
    name: "giftastic",
    year: 2021,
    tools: "",
    url: "https://edwardphill.github.io/giftastic/",
    desc: "app that calls the giphy api to search gifs.",
  },
  {
    name: "bamazon",
    year: 2021,
    tools: "",
    url: "https://github.com/edwardphill/bamazon",
    desc: "a cli app using sql and inquirer.",
  },
  {
    name: "fisher guiding",
    year: 2017,
    tools: "php, contracted",
    url: "https://fisherguiding.com",
    desc: "marketplace to book fishing charters. generated $187k gmv. raised $255k. sold to boatsetter in 2021.",
  },
];

// Older repos — shown as a compact list under "early work".
const EARLY_WORK = [
  { name: "shopping list v3", year: 2023, url: "https://github.com/edwardphill/shopping-list-v3" },
  { name: "raceday", year: 2022, url: "https://github.com/edwardphill/raceday" },
  { name: "knews", year: 2022, url: "https://github.com/edwardphill/knews" },
  { name: "fly fisher ipsum", year: 2022, url: "https://github.com/edwardphill/fly-fisher-ipsum" },
  { name: "list app", year: 2022, url: "https://github.com/edwardphill/list-appv2" },
  { name: "quarantine list", year: 2022, url: "https://github.com/edwardphill/quarantine-list" },
  { name: "ranch hand app", year: 2022, url: "https://github.com/edwardphill/ranch-hand-app" },
  { name: "mern ranch hand", year: 2022, url: "https://github.com/edwardphill/mern-rh" },
  { name: "burger", year: 2022, url: "https://github.com/edwardphill/burger" },
  { name: "bs games", year: 2020, url: "https://github.com/edwardphill/bsgames" },
  { name: "smw v1", year: 2020, url: "https://github.com/edwardphill/smw-v1" },
  { name: "ranch hand react", year: 2020, url: "https://github.com/edwardphill/edwardphill-rh-react" },
  { name: "clicky game", year: 2020, url: "https://github.com/edwardphill/clicky-game" },
  { name: "friend finder", year: 2020, url: "https://github.com/edwardphill/friend-finder" },
  { name: "sleep calculator", year: 2020, url: "https://github.com/edwardphill/sleep-calculator" },
  { name: "liri bot", year: 2020, url: "https://github.com/edwardphill/liri-bot" },
  { name: "rock paper scissors", year: 2020, url: "https://github.com/edwardphill/rock-paper-scissors" },
  { name: "eightball", year: 2020, url: "https://github.com/edwardphill/eightball" },
  { name: "train time", year: 2019, url: "https://github.com/edwardphill/train-time" },
  { name: "trivia game", year: 2019, url: "https://github.com/edwardphill/TriviaGame" },
  { name: "fish fight game", year: 2019, url: "https://github.com/edwardphill/fish-fight-game" },
  { name: "nyt article search", year: 2019, url: "https://github.com/edwardphill/New-York-Times-API-Article-Search" },
  { name: "psychic game", year: 2019, url: "https://github.com/edwardphill/psychic-game" },
  { name: "number guess game", year: 2019, url: "https://github.com/edwardphill/number-guess-game" },
  { name: "band page", year: 2019, url: "https://github.com/edwardphill/band_page" },
];
