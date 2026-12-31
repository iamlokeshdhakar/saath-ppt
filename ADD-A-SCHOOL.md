# Add a school or a clinic

One school or clinic is one folder. Nothing else in the app changes.

```
presentations/
  hema/
    school.json      name, place, fonts, link to your private notes
    scenes/index.ts  exports `scenes`, in the order they play
    scenes/…         the drawings
    kit/…            the pieces this school's drawings use
    public/…         pictures, if any
```

1. Make a folder in `presentations`. Its name becomes the address, so `podar` opens at `/show/podar`. Use small letters, numbers and hyphens.
2. Copy `school.json` from `presentations/hema` and change the words. For a clinic, copy the one in `presentations/marvel`. The file is called `school.json` for clinics too.
3. Put the scenes in `scenes`, with an `index.ts` that has `export const scenes`. Until that file is there, the school is only a name under "Being drawn".
4. Run `npm run build`, then `npm test`. Put the change on GitHub, and Vercel updates the site.

## school.json

| Line | What it is |
| --- | --- |
| `name`, `place` | What the card shows |
| `added` | The date, like `2026-12-30`. Newest comes first |
| `notes` | A link to your private notes, or `""`. It never goes into the presentation |
| `kind` | Leave it out for a school. `"clinic"` puts it on the Clinics list, and `"how"` under "How we work" |
| `order` | Leave it out, or use 1, 2, 3 to put the most important ones first. Marvel, Vaidehi, Venus and Zindal use it |
| `button` | Only for the general presentations: the words on the button that leads to this one |
| `next` | Leave it out, and the last scene leads on to `how-education` for a school or `how-healthcare` for a clinic, once that is ready. `""` turns that off, or name another folder |
| `fonts` | One line for each font: its name on npm under `@fontsource`, then the weights, like `"lobster 400"`. List every font the scenes use, because the page has no other way to get one |

## A scene

```ts
type Now = { t: number; b: number; bt: number; tall: boolean };
type Scene = { id: string; steps: string[]; bg: string; draw: (n: Now) => ReactNode };
```

- `id`: one short word, different for each scene. `/show/hema#sign` opens that scene.
- `steps`: one sentence for each click in the scene. Screen readers read them out.
- `bg`: the background colour, past the edges of the drawing.
- `draw`: gives SVG for that moment. `t` is seconds since the scene opened, `b` the step, `bt` seconds since that step. Draw on 1600 by 900, or on 900 by 1700 when `tall` is true. From 900 seconds on, everything must be finished and still.

The first scene, finished and still, becomes the school's picture on the list.

Each one has its own `kit`, so changing one never changes another. To begin, copy `kit`, `scenes/types.ts` and `saath.ts` from `hema`.

For a picture, put `theirs/1.jpg` in the school's `public` folder and write `"theirs/1.jpg"` in the scene. It is packed into the page.

## How we work

`presentations/how-education`, `how-healthcare` and `strategy-education` are the same kind of folder, with `"kind": "how"`. They have their own place at the top of the list.

A school's story fetches the Education one in the background when it opens, and a clinic's story fetches the Healthcare one. On its last scene a button offers it, and the right arrow goes on to it too. It needs no internet by then. The Education one leads on to the content strategy in the same way. The left arrow on its first scene goes back to the story.

## Bring in a newer version of HEMA School

Copy `kit`, `scenes` and `saath.ts` from the newer project over the ones in `presentations/hema`, and its `public/theirs` pictures into `presentations/hema/public/theirs`.
