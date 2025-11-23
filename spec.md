# Family Activity Finder - Specification

## Overview
A simple web app that helps parents find weekend activities for their kids based on location, ages, availability, and preferences.

---

## Requirements

### User Inputs
1. **City** - Text input for location
2. **Kids' ages** - Text input (e.g., "5 and 8" or "3, 6, 10")
3. **When free** - Text input (e.g., "Saturday afternoon", "Sunday morning")
4. **Max distance** - Number input in miles
5. **Preferences** - Optional text input (e.g., "outdoor activities", "budget-friendly")

### Output
- 5 activity recommendations
- Each recommendation includes:
  - Bold title with emoji
  - 2-4 sentence description explaining why it's a good fit

---

## Tech Stack

- **Frontend:** React (Vite)
- **Backend:** Express.js
- **AI:** Claude API with web search tool
- **Styling:** CSS (keep minimal)

---

## Design Guidelines

- Single page layout
- Clean, minimal UI
- Mobile-friendly
- Form at top, results below
- Loading state while fetching
- Error handling for API failures

---

## Milestones

### Milestone 1: UI with Dummy Data
Set up the complete frontend and backend structure with mock responses.

**Tasks:**
- Initialize React app with Vite
- Create input form with all 5 fields
- Build results display component
- Set up Express server with single POST endpoint
- Return hardcoded dummy recommendations
- Basic styling

**Done when:** User can fill form, submit, and see 5 dummy recommendations displayed.

---

### Milestone 2: Claude API Integration
Connect to Claude API with web search tool for real recommendations.

**Tasks:**
- Install Anthropic SDK
- Create Claude API service with web search tool enabled
- Build prompt template with user inputs
- Parse Claude response
- Handle loading and error states
- Add environment variable for API key

**Done when:** User receives real, personalized activity recommendations based on their inputs.

---

### Milestone 3: Polish and Deploy
Final touches and deployment.

**Tasks:**
- Input validation
- Improve error messages
- Add "Search again" functionality
- Deploy frontend (Vercel/Netlify)
- Deploy backend (Railway/Render)

**Done when:** App is live and usable by others.
