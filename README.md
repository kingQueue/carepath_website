# CarePath AI website

The public website for [CarePath AI](https://github.com/kingQueue/carepathai), a portfolio project
that uses synthetic data only. It is live at https://kingqueue.github.io/carepath_website/.

| File | Page |
|---|---|
| `index.html` | Overview: demo video, architecture map, analytics and security |
| `intro.html` | The problem CarePath addresses |
| `walkthrough.html` | A sample run, step by step (`sample-discharge-plan.pdf` is its document) |
| `improvements.html` | Test results, scores over time, what failed and what was fixed |
| `agents.html` | Integration guide for agents |
| `notes.html` | Developer notes |
| `llms.txt` | Index for AI agents |

There is no build step. GitHub Pages publishes the `main` branch on every push. When you add a
page, add its link to the menu in every HTML file and to `llms.txt`.

To preview it, run `python -m http.server 8790` in this folder and open http://localhost:8790.
