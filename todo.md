# Milestone 1: UI with Dummy Data ✅

## Setup
- [x] Initialize React app with Vite
- [x] Initialize Express backend
- [x] Set up project structure

## Frontend
- [x] Create input form component with 5 fields:
  - [x] City (text)
  - [x] Kids' ages (text)
  - [x] Availability (text)
  - [x] Max distance (slider)
  - [x] Preferences (textarea, optional)
- [x] Create results display component
- [x] Add loading state
- [x] Add basic styling
- [x] Two-column layout matching design mockup

## Backend
- [x] Create Express server
- [x] Add POST endpoint `/api/recommendations`
- [x] Return hardcoded dummy recommendations
- [x] Enable CORS for local development

## Integration
- [x] Connect form submission to backend
- [x] Display results from API response
- [x] Test full flow end-to-end

---

# Milestone 2: Claude API Integration

## Setup
- [ ] Install Anthropic SDK (`npm install @anthropic-ai/sdk`)
- [ ] Create `.env` file for API key
- [ ] Add `.env` to `.gitignore`

## Backend
- [ ] Create Claude API service module
- [ ] Implement web search tool configuration
- [ ] Build prompt template using `prompt.md`
- [ ] Call Claude API with user inputs
- [ ] Parse Claude response into recommendation objects

## Response Handling
- [ ] Extract emoji, title, description, location, distance from response
- [ ] Handle API errors gracefully
- [ ] Add timeout handling for slow responses

## Testing
- [ ] Test with various cities and preferences
- [ ] Verify web search returns current/real activities
- [ ] Test error states (invalid API key, rate limits, etc.)
