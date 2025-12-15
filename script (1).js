// Hook templates organized by content type
const hookTemplates = {
  motivation: [
    "Nobody believed me, but watch this…",
    "This is why most people fail…",
    "I was broke until I discovered this…",
    "They laughed at me, now they ask how…",
    "Stop ignoring this if you want to succeed…",
    "This changed my life in 30 days…",
  ],
  emotional: [
    "I never thought this would happen…",
    "This broke me completely…",
    "The moment everything changed forever…",
    "I wish I knew this before it was too late…",
    "My heart still hurts thinking about this…",
    "This is the hardest story I've ever shared…",
  ],
  facts: [
    "Most people don't know this fact…",
    "This will change how you think…",
    "Scientists just discovered something shocking…",
    "This truth will blow your mind…",
    "Nobody talks about this, but they should…",
    "The real reason behind this will surprise you…",
  ],
  horror: [
    "Don't watch this alone at night…",
    "Something followed me last night…",
    "I still can't explain what I saw…",
    "This happened at 3 AM and I'm terrified…",
    "If you hear this sound, run immediately…",
    "I should have listened to the warning…",
  ],
  business: [
    "I lost money until I learned this…",
    "Stop doing this if you want success…",
    "This mistake is costing you thousands…",
    "The secret every millionaire knows…",
    "Nobody teaches this in business school…",
    "I made $10K by avoiding this trap…",
  ],
  storytelling: [
    "Let me tell you a story you won't forget…",
    "This happened when I least expected it…",
    "The day everything made sense…",
    "I'll never forget what happened next…",
    "This started as a normal day, until…",
    "What I'm about to tell you sounds impossible…",
  ],
}

// Retention tips pool
const retentionTips = [
  "Use fast-paced captions in the first 3 seconds",
  "Show visual movement or action immediately",
  "Avoid intro logos or slow build-ups",
  "Start with emotion, not explanation",
  "Use a pattern interrupt (unexpected visual/sound)",
  "Ask a question or make a bold statement",
  "Create curiosity with an open loop",
  "Use trending sounds in the first second",
  "Show the result before the process",
  "Use text overlay to emphasize your hook",
  "Match your energy to your content type",
  "Test different hooks for the same video",
]

// Get DOM elements
const hookForm = document.getElementById("hookForm")
const resultsSection = document.getElementById("results")
const hookTimingEl = document.getElementById("hookTiming")
const hookTextEl = document.getElementById("hookText")
const tipsListEl = document.getElementById("tipsList")
const copyBtn = document.getElementById("copyBtn")
const copyIcon = document.getElementById("copyIcon")
const resetBtn = document.getElementById("resetBtn")

// Platform hook timing configuration
const platformTiming = {
  youtube: { min: 0, max: 3, platform: "YouTube Shorts" },
  instagram: { min: 0, max: 2, platform: "Instagram Reels" },
  tiktok: { min: 0, max: 1.5, platform: "TikTok" },
}

/**
 * Get hook timing based on selected platform
 */
function getHookTiming(platform) {
  const timing = platformTiming[platform]
  return `${timing.min} – ${timing.max} seconds`
}

/**
 * Get random hook line from templates
 */
function getRandomHook(contentType) {
  const hooks = hookTemplates[contentType]
  const randomIndex = Math.floor(Math.random() * hooks.length)
  return hooks[randomIndex]
}

/**
 * Get random retention tips (3 tips)
 */
function getRetentionTips() {
  const shuffled = [...retentionTips].sort(() => 0.5 - Math.random())
  return shuffled.slice(0, 3)
}

/**
 * Display results with generated hook and tips
 */
function displayResults(platform, contentType, videoLength) {
  // Get hook timing
  const timing = getHookTiming(platform)
  hookTimingEl.textContent = timing

  // Get random hook line
  const hookLine = getRandomHook(contentType)
  hookTextEl.textContent = `"${hookLine}"`

  // Get retention tips
  const tips = getRetentionTips()
  tipsListEl.innerHTML = ""
  tips.forEach((tip) => {
    const li = document.createElement("li")
    li.textContent = tip
    tipsListEl.appendChild(li)
  })

  // Show results section with animation
  resultsSection.classList.remove("hidden")

  // Scroll to results smoothly
  setTimeout(() => {
    resultsSection.scrollIntoView({ behavior: "smooth", block: "nearest" })
  }, 100)
}

/**
 * Handle form submission
 */
hookForm.addEventListener("submit", (e) => {
  e.preventDefault()

  // Get form values
  const platform = document.getElementById("platform").value
  const contentType = document.getElementById("contentType").value
  const videoLength = document.getElementById("videoLength").value

  // Validate all fields are selected
  if (!platform || !contentType || !videoLength) {
    alert("Please select all options before generating your hook!")
    return
  }

  // Display results
  displayResults(platform, contentType, videoLength)
})

/**
 * Copy hook to clipboard
 */
copyBtn.addEventListener("click", async () => {
  const hookText = hookTextEl.textContent.replace(/"/g, "") // Remove quotes

  try {
    // Modern clipboard API
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(hookText)
    } else {
      // Fallback for older browsers
      const textArea = document.createElement("textarea")
      textArea.value = hookText
      textArea.style.position = "fixed"
      textArea.style.left = "-999999px"
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand("copy")
      document.body.removeChild(textArea)
    }

    // Show success feedback
    copyBtn.classList.add("copied")
    copyIcon.textContent = "✓"
    copyBtn.innerHTML = "<span>✓</span> Copied!"

    // Reset button after 2 seconds
    setTimeout(() => {
      copyBtn.classList.remove("copied")
      copyIcon.textContent = "📋"
      copyBtn.innerHTML = '<span id="copyIcon">📋</span> Copy Hook'
    }, 2000)
  } catch (err) {
    alert("Failed to copy. Please try selecting the text manually.")
  }
})

/**
 * Reset form and hide results
 */
resetBtn.addEventListener("click", () => {
  // Hide results
  resultsSection.classList.add("hidden")

  // Reset form
  hookForm.reset()

  // Scroll to form
  hookForm.scrollIntoView({ behavior: "smooth", block: "start" })
})
