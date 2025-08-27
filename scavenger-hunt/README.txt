
🎉 Birthday Scavenger Hunt – How to Use

1) Replace the placeholder videos inside the `videos/` folder:
   - intro.mp4     → landing page
   - clue1.mp4     → Clue #1
   - clue2.mp4     → Clue #2
   - clue3.mp4     → Clue #3
   - clue4.mp4     → Clue #4
   - final.mp4     → Final page

2) Default answers (case/space/punctuation-insensitive):
   - Clue 1: echo
   - Clue 2: clock
   - Clue 3: shadow
   - Clue 4: map

   To change answers:
   - Pick your new answers (e.g., "cupcake").
   - Open `script.js`.
   - Replace the corresponding SHA-256 hash in CLUES with the hash of your normalized answer.
     Normalization: lowercase + remove spaces + remove punctuation/symbols.
   - You can generate SHA-256 hashes online or with a small script.

3) Test locally:
   - Just open `index.html` in your browser.

4) Deploy (free, easy):
   - Netlify: drag & drop the whole folder.
   - Vercel: `npx vercel` from the folder.
   - GitHub Pages: push to a repo → Settings → Pages → choose the branch.

Have fun! 💖
