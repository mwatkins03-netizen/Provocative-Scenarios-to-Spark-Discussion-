# AI as a Divisive Topic: Faculty Activity Studio

A static, GitHub Pages-ready faculty development website based on the attached article, **"Using AI as a Divisive Topic to Create Pedagogical Opportunities"** by Marc Watkins and Stephen Monroe.

The site turns the article's AI topics into interactive, provocative faculty-development scenarios for K-12 and higher education. Each card includes:

- a provocative scenario;
- stakeholders to assign;
- a deep dive activity;
- a reflective pause;
- faculty discussion prompts;
- an assignment seed for students;
- K-12 and higher education adaptations;
- working source links;
- local browser notes;
- copy, print, and assignment-builder actions.

## Files

```text
index.html          Main static webpage
styles.css          Responsive styling and print styles
app.js              Scenario data and interactive functionality
README.md           Hosting and customization instructions
facilitator-guide.md Workshop facilitation options and protocols
sources.md          Scenario-to-source map
```

No build process, package manager, server, database, or external JavaScript dependency is required.

## How to host on GitHub Pages

1. Create a new GitHub repository.
2. Upload `index.html`, `styles.css`, `app.js`, `README.md`, `facilitator-guide.md`, and `sources.md` to the root of the repository.
3. In GitHub, go to **Settings > Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/root` folder.
6. Save. GitHub will publish the site at your repository's Pages URL.

## How to customize scenarios

Open `app.js` and edit the `scenarios` array. Each scenario has fields for:

- `title`
- `articleTopic`
- `audience`
- `domain`
- `move`
- `summary`
- `provocation`
- `stakeholders`
- `deepDive`
- `reflect`
- `discussion`
- `assignment`
- `k12`
- `higherEd`
- `resources`

To add a new scenario, copy an existing object, change the `id` to a unique lowercase slug, and update the content.

## Notes and privacy

The notes feature uses browser `localStorage`. Notes remain on the participant's device unless the participant exports them. This is intentional so the site can remain static and GitHub-hostable without a backend.

## Suggested use

Use the site in a faculty workshop as follows:

1. Start with the four-step process: Trigger, Evidence, Reflection, Design.
2. Ask faculty to choose one or two scenario cards that feel locally relevant.
3. Use the source links to complicate the scenario.
4. Have faculty add scenarios to the assignment builder.
5. Generate a draft assignment plan.
6. Close with a gallery walk and peer feedback.

## Accessibility notes

The site uses semantic HTML, keyboard-openable scenario cards, visible focus states, responsive layout, and print styles. Review institutional accessibility requirements before publishing widely.
