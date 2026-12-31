# Saath presentations

One private website for Saath. You log in, pick a school or a clinic, click, and its presentation opens.

- `/login` asks for the team's password. It is the only page a stranger can see.
- `/` is the list: how we work, then the stories, with one button for **Schools** and one for **Clinics**. Click a card and the presentation opens.
- `/show/hema` is one presentation. It needs the login too.

## Try it on your computer

You need Node.js 22 or newer.

```
npm install
npm run password
npm run build
npm start
```

`npm run password` asks you to choose the team's password. Nothing shows while you type. Open http://localhost:3000 and log in.

## Put it online with GitHub and Vercel

1. **GitHub:** make a new repository and choose **Private**. Upload everything in this folder except `node_modules`, `.next`, `generated` and `.env.local`. With git, those four are left out for you.
2. **Password:** if you haven't yet, run `npm install` and `npm run password` on your computer. It makes a file called `.env.local` with two lines.
3. **Vercel:** choose **Add New**, then **Project**, and pick the repository. Make it a new project, separate from saath-desk. Leave the build settings as they are.
4. **Settings:** before you press Deploy, open **Environment Variables**. Add the two from `.env.local`, with the type **Secret**:
   - Name `SAATH_LOGIN`, value: everything after `SAATH_LOGIN=`
   - Name `SAATH_SECRET`, value: everything after `SAATH_SECRET=`
5. Press **Deploy**.
6. **Check it:** open the new address in a private window. You should see only the login page. Then try the address with `/show/hema` at the end, which should send you to the login too.

If the login page says it isn't set up yet, the two settings are missing. Add them and redeploy, because Vercel uses new settings only after a new deploy.

**Your Vercel plan:** Vercel's terms allow the free Hobby plan only for personal or non-commercial use, and this is a business tool. Check which plan saath-desk is on before you add this. The app has nothing special to Vercel in it, so it runs on any host that runs Next.js.

**One more lock, worth two minutes:** the app makes a visitor wait after 8 wrong passwords, but on Vercel each running copy counts on its own. Vercel can count for the whole site. In the project, open **Firewall**, **Configure**, **New Rule**: if **Request Path** equals `/login/enter`, then **Rate Limit**, 10 requests in 600 seconds, by IP. Then publish it.

## The password

- Everyone at Saath uses the same one. The app keeps only a one-way scramble of it, so nobody can read the password from the code or from Vercel.
- To change it, run `npm run password` again, replace both settings in Vercel and redeploy. That also logs everyone out.
- A login lasts 14 days on a device. On someone else's computer, press **Log out** when you finish.

## In the meeting

- Open the presentation before you share your screen, because the list shows everyone else you are pitching.
- Right arrow, space, a tap or a swipe goes on. Left arrow, or a tap on the left edge, goes back. `F` is full screen and `Home` returns to the start.
- Once it has opened, it needs no internet. Don't refresh it without a connection.
- For a place with no internet at all, open **Private notes** on the list and save a copy to your laptop before you leave. That copy opens without a login, so delete it afterwards.
- After a story, press the right arrow once more, or the yellow button, to go on to **How we work**: Education after a school, Healthcare after a clinic. Education then leads on to the content strategy. The left arrow brings you back.
- The X closes the presentation. It asks first, because your full list will show.
- **Private notes** also has what to say, for each one. Those open on claude.ai, so a co-founder can read them only if you share the notes with them there.

## Add a school or a clinic

See [ADD-A-SCHOOL.md](ADD-A-SCHOOL.md). In short: add one folder in `presentations`.

## For a developer

- `proxy.ts` runs before every address and lets a stranger reach only the login page. The list and each presentation check the login again themselves.
- `scripts/decks.mjs` packs each school into one page in `generated/decks.json`, which only the server reads. No presentation is ever in a public file.
- `npm run dev` remakes the presentations as you save. `npm run check` checks types. `npm run build` then `npm test` checks the locks and walks through every presentation.
