# Smart Study Hub

Run with Node.js 22.13 or newer using `npm start`. The default port is 8175. No packages need to be installed. For a hosted Node web service use the repository root, Node 24 and start command `npm start`. Set STUDY_DATA to a writable directory on persistent storage for a single server instance. The default .study-data folder may be lost on redeploy on ephemeral hosting.

## Learning

The [VIT Pune 2025–26 first-year syllabus](https://www.vit.edu/DESH/wp-content/uploads/2025/09/FY-B-Tech-Syllabus-A.Y2025-26.pdf#page=4) is the reference for subject selection. Semester order is suggested. The eight short lessons are selected topics, not the full curriculum. Keep lesson IDs stable by appending to lessons.js and updating the allowed lesson range in server.js.

Students open the linked Harvard CS50 or 3Blue1Brown lecture, return and confirm completion. The app does not track external playback. Scores appear after each attempt and the worked answers appear after the second. Print the notes using the browser PDF destination.

Progress, attempts, bookmarks, ratings and discussion posts are local to this browser. The existing account forms are a local demo. Use fictitious details only. Do not use these accounts or browser-based limits for graded work. Students can use all lessons as guests.

## Anonymous question board

The board requires the Node server. Static hosting only supports private drafts. The board stores the lesson number, question and moderator answer without attaching a display name. Avoid personal details in posts. Hosting provider access logs may exist. Only answered questions appear on the public board.

Run these commands from the project directory on the server with the same STUDY_DATA value. Check each pending question for personal details and suitability before answering. Replace 12 with the actual question ID.

- `node server.js pending` lists pending questions.
- `node server.js answer 12 "Your explanation here"` publishes the question and answer together.
- `node server.js reject 12` deletes the question.

Keep the database outside any publicly served static directory.
