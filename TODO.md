# TODO List for Next.js API Routes and Frontend Integration

## Step 1: Install Ant Design
- [x] Install `antd` package using npm for UI components (Table, Modal, Form, etc.).

## Step 2: Create API Routes
- [x] Create `pages/api/students/index.js` to handle GET (list all students) and POST (add new student) using a local array for data storage.
- [x] Create `pages/api/students/[id].js` to handle PUT (update student) and DELETE (remove student).

## Step 3: Create Frontend Page
- [x] Create `pages/students/index.js` to connect to the API using fetch.
- [x] Display student data in an Ant Design Table.
- [x] Add a Form Modal to POST new students via the API.
- [x] Use `message.success()` after successful POST.

## Step 4: Test the API
- [x] Start the Next.js development server.
- [x] Test GET and POST endpoints using the browser or Postman.
- [x] Test PUT and DELETE endpoints using Postman (since frontend focuses on GET and POST).

## Step 5: Verify Frontend Functionality
- [x] Ensure data is fetched and displayed correctly in the Table.
- [x] Verify the modal form submits new students and shows success message.
- [x] Check for clean structure and no errors.

## Step 6: Add Edit and Delete Functionality to Frontend
- [x] Add Edit button to table rows for updating students.
- [x] Add Delete button to table rows for removing students.
- [x] Implement modal form for editing students.
- [x] Confirm delete action with user.
- [x] Update table after successful edit/delete operations.
