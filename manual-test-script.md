# Manual Test Script: Activity Ranking API with City-Based Weather Forecast0

# Preconditions
- Web app is deployed and accessible.
- Autocomplete is connected to city database (predefined/dynamic).
- Weather API (Open-Meteo) integration is configured.
- Internet connectivity available.

Test Case 1: Happy Path - Valid City
Steps
1. Open the app.
2. Begin typing “Lon” in the search box.
3. Select “London” from suggestions.
4. Observe API response and displayed results.

Expected Results
- Suggestions show "London", "Long Beach", etc.
- On selecting "London", activities are ranked for the next 7 days.
- Each day includes:
  - Date
  - Activity name
  - Rank (1–10)
  - Reasoning (e.g., “Clear skies and 22°C”)

Test Case 2: Edge Case – No Suggestions
Steps
1. Type “Xyzq” (nonsensical input) in search box.

Expected Result
- No suggestions displayed.
- No API call triggered.

Test Case 3: Edge Case – Invalid City Submitted
Steps
1. Enter “Atlantis” and press enter.

Expected Result
- Error shown: "City not found."
- No weather or activity data shown.

Test Case 4: Slow API Response
Steps
1. Simulate slow API using dev tools (throttle network).
2. Type valid city and submit.

Expected Result
- Loader/spinner shown while waiting.
- Results load after delay or timeout error shown.

Test Case 5: API Error Handling
Steps
1. Disconnect internet or simulate 500 error from API.
2. Type and submit a valid city.

Expected Result
- User sees message: "Something went wrong. Please try again later."

Test Case 6: Case Insensitivity
Steps
1. Type “london”, “LoNDoN”, “LONDON” and submit each.

Expected Result
- Suggestions and results are case-insensitive and return same output.
