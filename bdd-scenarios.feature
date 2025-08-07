Feature: City-Based Weather Forecast Activity Ranking

  Background: API Testing for weather app
    Given the user is on the homepage 

  Scenario: Valid city input with suggestions
    When the user types "Lon" into the search box
    Then autocomplete suggestions should appear
    When the user selects "London"
    Then the API returns a 7-day ranked list of activities
    And each day includes activity name, rank, and reasoning

  Scenario: No autocomplete suggestions
    When the user types "Xyzq"
    Then no autocomplete suggestions should be shown

  Scenario: API error or invalid city
    When the user types "Atlantis" and submits
    Then the system displays an error message
    And no activity results are shown