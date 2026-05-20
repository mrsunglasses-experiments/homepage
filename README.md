# Mr-Sunglasses Experiments

![License: WTFPL](https://img.shields.io/badge/License-WTFPL-brightgreen.svg)
![Astro](https://img.shields.io/badge/Built%20with-Astro-FF5D01?logo=astro&logoColor=white)

Solving real-world problems around me with GenAI and LLMs.

## 🚀 Vision

**Mr-Sunglasses Experiments** is where I build practical solutions for the world immediately around me. I believe GenAI and LLMs are incredibly powerful for solving real problems, especially the ones in my own city and community.

## 🧪 Adding a New Experiment

To add a new experiment to the homepage, you can use the interactive script:

```sh
npm run add-project
```

This will prompt you for the title, description, link, tags, and date, then update `src/data/projects.json` automatically.

## 🧞 Development Commands

| Command           | Action                                           |
| :---------------- | :----------------------------------------------- |
| `npm install`     | Installs dependencies                            |
| `npm run dev`     | Starts local dev server at `localhost:4321`      |
| `npm run build`   | Build your production site to `./dist/`          |
| `npm run preview` | Preview your build locally, before deploying     |

## Built With AI Assistance

This project was built with the help of **[Gemini CLI](https://github.com/google-gemini/gemini-cli)** - Google's open-source AI agent that runs in your terminal.

Model used: **Auto** - Gemini CLI selects the best model for each task automatically, choosing between [`gemini-3.1-pro`](https://deepmind.google/models/gemini/pro/) and [`gemini-3-flash`](https://deepmind.google/models/gemini/flash/).

## License

This project is licensed under the **[WTFPL](http://www.wtfpl.net/) — Do What The Fuck You Want To Public License**.

See the [LICENSE](./LICENSE) file for the full text.
