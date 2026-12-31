# WorkBot Backlog

## WB-1: Health check endpoint

**Size:** S  
**Status:** Done  
**Acceptance Criteria:**

- GET /api/health returns 200 with status and commit
- Response includes environment from config
- Endpoint is listed in robots.txt as noindex

## WB-2: Site header with navigation

**Size:** S  
**Status:** Done  
**Acceptance Criteria:**

- Header shows WorkBot logo and Settings link
- Header is visible on all pages
- Logo links to home page

## WB-3: Site footer with version

**Size:** S  
**Status:** Done  
**Acceptance Criteria:**

- Footer shows commit hash
- Footer is visible on all pages
- Footer is styled consistently

## WB-4: Settings page

**Size:** S  
**Status:** Done  
**Acceptance Criteria:**

- Settings page shows environment and commit
- Page uses Card component
- Page is accessible at /settings

## WB-5: Request data model

**Size:** M  
**Status:** Todo  
**Acceptance Criteria:**

- Zod schema for request with title, details, team, priority
- Schema exports inferred type
- In-memory list shared via globalThis
- createRequest and listRequests functions
- Unit tests for trimming, defaults, and rejection

## WB-6: Intake form

**Size:** M  
**Status:** Todo  
**Acceptance Criteria:**

- /requests/new route with form
- Form has Input, Textarea, NativeSelect components
- Form submits via Server Action
- Server Action returns field errors or redirects
- Form shows errors under each field

## WB-7: Requests list

**Size:** M  
**Status:** Todo  
**Acceptance Criteria:**

- /requests route shows table of requests
- Table shows priority and status as badges
- Empty state when no requests
- Button to new request form
- Header links to requests list

## WB-8: Requests API

**Size:** M  
**Status:** Todo  
**Acceptance Criteria:**

- GET /api/requests returns list
- POST /api/requests creates request
- Both endpoints validated by schema
- Tests parse responses through schema
- API returns proper status codes

## WB-9: Admin layout

**Size:** S  
**Status:** Todo  
**Acceptance Criteria:**

- /admin route with layout
- Layout has side navigation
- Layout wraps admin pages

## WB-10: Admin overview

**Size:** M  
**Status:** Todo  
**Acceptance Criteria:**

- /admin shows overview page
- Overview shows card for each status with count
- Overview shows 5 latest requests
- Overview uses io() for request-time data

## WB-11: Move settings to admin

**Size:** S  
**Status:** Todo  
**Acceptance Criteria:**

- Settings page moved to /admin/settings
- Old /settings redirects to /admin/settings
- Admin navigation includes settings link

## WB-12: Request status badges

**Size:** S  
**Status:** Todo  
**Acceptance Criteria:**

- Badge component shows status (new, in-progress, done)
- Badge component shows priority (low, medium, high)
- Badges use consistent colors

## WB-13: Request details page

**Size:** M  
**Status:** Todo  
**Acceptance Criteria:**

- /requests/[id] shows request details
- Page shows all request fields
- Page has back to list button

## WB-14: Request editing

**Size:** M  
**Status:** Todo  
**Acceptance Criteria:**

- /requests/[id]/edit allows editing
- Form pre-fills with existing data
- Save updates request and redirects

## WB-15: Request deletion

**Size:** S  
**Status:** Todo  
**Acceptance Criteria:**

- Delete button on request details
- Confirmation dialog before delete
- Delete removes request and redirects

## WB-16: Request filtering

**Size:** M  
**Status:** Todo  
**Acceptance Criteria:**

- Requests list can filter by status
- Requests list can filter by priority
- Filters update URL query params

## WB-17: Request search

**Size:** M  
**Status:** Todo  
**Acceptance Criteria:**

- Search input on requests list
- Search filters by title and details
- Search is case-insensitive

## WB-18: Request sorting

**Size:** S  
**Status:** Todo  
**Acceptance Criteria:**

- Requests list can sort by date
- Requests list can sort by priority
- Sort state persists in URL

## WB-19: Request pagination

**Size:** M  
**Status:** Todo  
**Acceptance Criteria:**

- Requests list paginates results
- Pagination controls show current page
- Pagination updates URL query params

## WB-20: Request statistics

**Size:** M  
**Status:** Todo  
**Acceptance Criteria:**

- Admin overview shows request statistics
- Statistics include total, by status, by priority
- Statistics update when requests change
