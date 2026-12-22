# Running the site

How to run the course site, manage accounts, and use the optional instructor tools.

The site is open to everyone. Visitors can read every lesson, run the code and do the exercises without an account. An account (free, e-mail and password) only keeps their progress across devices.

## 1. Settings

Edit `.env.local` in the `electro-course` folder with any text editor:

```
# Instructor accounts: comma-separated e-mail addresses that get the instructor dashboard.
TEACHER_EMAILS=your.name@example.com

# Optional access code for creating an account. Leave empty so anyone can register.
CLASS_CODE=
```

Restart the site after a change: run `start.bat` again. It stops the copy that is running and starts a new one. `start.bat rebuild` forces a fresh build if something looks stale.

- Leave `CLASS_CODE` empty for a public site. Set it only if you want to run a closed group (a class or a company workshop) where only people with the code can create accounts. Reading the lessons stays open in both cases.
- Accounts whose e-mail is listed in `TEACHER_EMAILS` see **Instructor dashboard** in the account menu. Nobody else can open it.

## 2. What is saved for people with an account

| What | When |
|---|---|
| Lesson completed | They click "Mark lesson as complete" |
| Quiz answer | Their first answer to each quiz question |
| Exercise score | Every "Run & check"; the best score is kept, attempts are counted |
| Feedback | "Was this lesson clear?" at the end of each lesson (anonymous visitors can send it too) |

Everything is stored in one file, `data/course.db` (SQLite). Back it up by copying that file while the site is stopped.

## 3. The instructor dashboard

Sign in with an address from `TEACHER_EMAILS` and open **Instructor dashboard** (or go to `/teacher`). It refreshes every minute.

- **Lessons**: completions, the share of correct quiz answers, the exercise pass rate and feedback counts per lesson. A lesson with many 🤔 needs a clearer explanation.
- **Learners**: one row per account with one square per lesson (green: done, yellow: started). Click a row for details.
- **Exercises by difficulty**: the exercises with the lowest pass rate first.
- **Feedback and questions**: what people wrote, newest first.
- **Export (CSV for Excel)**: one row per learner with completion, quiz and exercise percentages per lesson. Useful when you run the course for a class.

## 4. Presenting

Open any lesson and click **Present**. The lesson becomes full-screen slides, one `##` section per slide. Use the arrow keys or the buttons at the bottom; Esc leaves. Demos and code cells keep working.

## 5. Putting it online

- **Quick test on your network**: run `start.bat`. Others on the same network open the "Network" address shown in the window, for example `http://10.69.1.27:3100`. Windows may ask to allow Node.js through the firewall.
- **Public website**: use a server that stays on (a VM or any Linux/Windows server with Node.js 24 or newer). Copy the folder, run `npm install`, `npm run build`, then `npm start` (port 3100). Put HTTPS in front of it (for example Caddy or nginx with a Let's Encrypt certificate, or the hosting provider's proxy) so passwords travel encrypted, and keep `data/` on persistent storage.
- Python runs in each visitor's browser, so the server does little work: a small VM handles many visitors.

## 6. Checking lessons after edits

With the site running:

```bash
node scripts/check-lessons.mjs
```

It runs every code cell and exercise in Edge and reports anything broken. See `docs/AUTHORING.md` for how to write and change lessons.
