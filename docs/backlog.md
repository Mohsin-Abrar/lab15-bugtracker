# Product backlog

## 1. REST API for bugs (5 points, label: feature)
As a frontend developer, I want a REST API for bugs so that the app can read and change them.

**Acceptance criteria**
- Given the API is running
- When I send a POST with a 3 character title
- Then I get 400 with an error for title

## 2. Report a bug (3 points, label: feature)
As a tester, I want to report a bug with its severity so that developers know what to fix.

**Acceptance criteria**
- Given I am on the Report bug page
- When I submit a valid form
- Then the bug is saved and its details page opens

## 3. List and filter bugs (5 points, label: feature)
As a developer, I want to filter bugs by status, severity and title so that I can find my work quickly.

**Acceptance criteria**
- Given bugs with different statuses exist
- When I choose Resolved in the status filter
- Then only resolved bugs show and the URL has status=resolved

## 4. View, edit and delete a bug (5 points, label: feature)
As a developer, I want to view, edit and delete a bug so that its information stays correct.

**Acceptance criteria**
- Given I am on a bug's details page
- When I press Delete and confirm
- Then the bug is removed and I return to the list

## 5. Dashboard counts (2 points, label: feature)
As a team lead, I want to see the number of bugs per status so that I can judge progress at a glance.

**Acceptance criteria**
- Given bugs exist
- When I open the dashboard
- Then I see counts for open, in progress and resolved

## 6. Sprint board (5 points, label: feature)
As a developer, I want to move bugs across a sprint board so that the team sees their current state.

**Acceptance criteria**
- Given an open bug is in Sprint 1
- When I press Move to In progress
- Then it moves to that column using a PATCH request

## 7. CI pipeline (5 points, label: feature)
As a maintainer, I want every pull request tested and built automatically so that broken code is not merged.

**Acceptance criteria**
- Given a pull request has a failing test
- When the workflow runs
- Then the check fails and merging is blocked

## 8. Documentation (2 points, label: docs)
As a new team member, I want run instructions and API docs so that I can start without help.

**Acceptance criteria**
- Given I have just cloned the repository
- When I follow the README
- Then both parts start
