# Phase 1 Assessment: Frontend Fundamentals

> **Instructions**: Answer each question in your own words. For coding tasks, write your answers in the code blocks provided. Try to answer without looking back at the lessons first.
>
> **Grading**: ✅ Confident | 🟡 Partially understood | ❌ Need to revisit

---

## Section A: Conceptual Questions (Theory)

### Q1: Client-Side vs Server-Side ⬜
**Explain the difference between client-side and server-side rendering. Give a real-world example of each.**

```
Your answer:



```

---

### Q2: The DOM ⬜
**What is the DOM? How does the browser construct it? Why is it important for JavaScript?**

```
Your answer:



```

---

### Q3: Browser Rendering Pipeline ⬜
**List the 5 steps the browser takes from receiving HTML to displaying pixels on screen.**

```
Your answer:
1. 
2. 
3. 
4. 
5. 
```

---

### Q4: SPA vs MPA ⬜
**What is a Single Page Application? How does it differ from a traditional multi-page website? Name 2 pros and 2 cons of SPAs.**

```
Your answer:



```

---

### Q5: Component-Based Architecture ⬜
**What does "component-based architecture" mean? Why is it better than the old page-based approach? Name 3 benefits.**

```
Your answer:



```

---

### Q6: Storage Comparison ⬜
**Compare cookies, sessionStorage, and localStorage. Fill in the table:**

```
| Feature         | Cookies        | Session Storage | Local Storage |
|-----------------|----------------|-----------------|---------------|
| Max Size        |                |                 |               |
| Lifespan        |                |                 |               |
| Sent to Server? |                |                 |               |
| Accessible by JS|                |                 |               |
| Scope (tabs)    |                |                 |               |
| Best Use Case   |                |                 |               |
```

---

### Q7: Cookie Security Flags ⬜
**Explain what these cookie flags do and why they matter: `HttpOnly`, `Secure`, `SameSite`**

```
Your answer:

HttpOnly: 

Secure: 

SameSite: 

```

---

### Q8: JWT vs Server Sessions ⬜
**Explain the difference between JWT-based authentication and server-side sessions. When would you prefer one over the other?**

```
Your answer:



```

---

### Q9: Security Threats ⬜
**What is XSS (Cross-Site Scripting)? What is CSRF (Cross-Site Request Forgery)? How do you prevent each?**

```
XSS:


CSRF:


Prevention:


```

---

### Q10: Token Storage ⬜
**Where should you store JWT tokens in a frontend app? Why is localStorage considered less secure than HttpOnly cookies?**

```
Your answer:



```

---

## Section B: Scenario-Based Questions

### Q11: Architecture Decision ⬜
**Your team is building an internal dashboard for a company. Users need to stay logged in for 8 hours. The dashboard has multiple pages (users, analytics, settings). What would you recommend?**

- SPA or MPA? Why?
- How would you handle authentication? (JWT or server sessions? Where would you store tokens?)
- What storage would you use for user preferences like theme and language?

```
Your answer:



```

---

### Q12: Debugging Scenario ⬜
**A user reports: "I logged in on Tab 1, but when I open Tab 2, I'm not logged in." What could be the cause? How would you fix it?**

```
Your answer:



```

---

### Q13: State Identification ⬜
**For an e-commerce website, classify each piece of data as the appropriate type of state (Local, Shared, Global, Server, or URL):**

```
1. Whether a dropdown menu is open:        ___________
2. Items in the shopping cart:               ___________
3. The current user's auth status:           ___________
4. Product list from the API:                ___________
5. The current search query (?q=shoes):      ___________
6. Which tab is selected in a tab component: ___________
7. The user's preferred language:            ___________
```

---

## Section C: Hands-On Tasks

### Task 1: DevTools Exploration ⬜
**Open any website (e.g., github.com) and perform these tasks using Developer Tools (F12):**

1. Using the **Elements** panel: Change the main heading text to "I hacked this!"
2. Using the **Console**: Run `document.title` to see the page title, then change it
3. Using the **Network** tab: Refresh the page and note how many requests are made and the total size
4. Using the **Application** tab: Check what cookies and localStorage data the site uses

```
Record your findings:

Website used: 
Number of network requests: 
Total page size: 
Cookies found: 
localStorage data found: 

```

---

### Task 2: Storage Code Challenge ⬜
**Without looking at the lessons, write JavaScript code that:**

1. Saves a user object `{name: "John", theme: "dark"}` to localStorage
2. Reads it back and logs the user's name
3. Saves the current step of a wizard to sessionStorage
4. Sets a cookie with a 7-day expiry

```javascript
// 1. Save to localStorage


// 2. Read from localStorage and log name


// 3. Save wizard step to sessionStorage


// 4. Set a cookie (7 days)


```

---

### Task 3: Identify the Vulnerability ⬜
**What security issue exists in this code? How would you fix it?**

```javascript
// After login, the server returns a JWT token
const response = await fetch('/api/login', {
  method: 'POST',
  body: JSON.stringify({ email, password })
});
const { token } = await response.json();

// Store the token
localStorage.setItem('auth_token', token);

// Use it for API calls
fetch('/api/user/profile', {
  headers: { 'Authorization': `Bearer ${localStorage.getItem('auth_token')}` }
});
```

```
Security issue:


How to fix:


```

---

## Scoring

Count your results:
- ✅ Confident answers: ___ / 16
- 🟡 Partial answers: ___ / 16  
- ❌ Need to revisit: ___ / 16

### Next Steps:
- **13-16 ✅**: Excellent! Move to Phase 2: JavaScript Essentials
- **9-12 ✅**: Good. Review the topics you marked 🟡 and retry those questions
- **Below 9 ✅**: Revisit the Phase 1 lessons, especially the ❌ topics, before moving on

---

> **When you're ready, let's move to Phase 2: JavaScript Essentials!**
