**1. What did you ask the AI to help you with, and why did you choose to use AI for that specific task?**

Your response... I asked AI for help building the backend structure for my EventPlanner project, especially things like the event model, RSVP model, and how to correctly structure SQL queries with joins and constraints. I used AI because I understood the general MVC pattern, but I wasn’t fully confident about how to translate the API contract into correct SQL queries (especially things like COUNT with GROUP BY, and handling RSVPs with ON CONFLICT DO NOTHING). It helped me move faster instead of getting stuck reading documentation for every small piece.

**2. How did you evaluate whether the AI's output was correct or useful before using it?**

Your response... I checked the AI’s output by comparing it directly to the API contract and the reference projects we were given in class. I also ran the code in my database using seed.js and tested endpoints with curl to make sure the responses matched the expected shape. If something didn’t match (like missing fields or incorrect joins), I adjusted the SQL or controller logic manually.

**3. How did what the AI produced differ from what you ultimately used, and what does that tell you about your own understanding of the problem?**

Your response...The AI often gave me working solutions, but I had to adjust things like column selection, joins, and response formatting to match the exact API contract. For example, I had to modify RSVP queries to return full event objects instead of just RSVP rows. This showed me that I understand the overall structure (models, controllers, and database flow), but I still need to improve my ability to design precise SQL queries without relying on suggestions.

**4. What did you learn from using AI in this way?**

Your response... I learned that AI is most useful as a guide for structure and debugging, not as a final solution. It helped me understand patterns like JOINs, grouping for counts, and how to organize MVC code more clearly. I also learned that I still need to carefully read requirements because small details in the API contract (like response shape and error handling) are just as important as the code working. Overall, it helped me learn faster, but I still had to think critically and make sure everything matched the spec.
