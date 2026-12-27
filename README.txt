Mostafa Sayed — Portfolio Website
=================================

HOW TO OPEN
-----------
Open index.html in your browser. It works directly from the folder,
no server and no internet needed. It also works as-is on GitHub Pages:
upload the whole folder to a repo, then Settings -> Pages -> deploy from branch.

FILES (edit each part separately)
---------------------------------
index.html          Home page: hero, about, skills, services, projects,
                    timeline, FAQ, contact form.
projects.html       All projects page with filter + search.
case-studies.html   Sakani / ENERGIA / Safra case studies.
css/style.css       All styling. Colours are variables at the top of the file
                    (--accent/--accent-2 are the violet-pink gradient; dark is the
                    default theme, light lavender variables are at the top).
js/projects.js      PROJECT DATA. Add or edit a project here (title, description
                    in English + Arabic, stack, image, links) and it appears
                    on both project pages automatically.
js/main.js          Behaviour + all English/Arabic texts (the I18N dictionary
                    at the top). Edit a text there and it changes everywhere.
images/             Real screenshots: sakani.png, energia.png, alam-almoquette.png
files/              Mostafa-Sayed-CV.pdf (the Download CV button).

FEATURES
--------
- English / Arabic toggle with full RTL layout
- Dark mode toggle (both choices are remembered)
- Project filter (All / Live / Full-Stack / Frontend) + live search
- Case studies: problem / my role / result & honest status
- Services, education & training timeline, FAQ
- Contact form that opens WhatsApp with the message ready, copy-email button
- Animated honest stats, scroll progress bar, scroll-spy nav,
  back-to-top button, reveal animations, reduced-motion support
- Fully responsive, mobile menu, no horizontal overflow

TO UPDATE LATER
---------------
- New project: add one block in js/projects.js + drop a screenshot in images/.
- New CV: replace files/Mostafa-Sayed-CV.pdf (keep the same name).
- Your photo: replace the "MS" monogram in index.html with an <img> when ready.
- Phone/email/links: search in index.html and js/main.js (wa.me number).
