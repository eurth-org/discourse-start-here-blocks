# Eurth Start Here Blocks

A Discourse theme component for eurth.org. It turns `[wrap]` blocks in a post into tiles, buttons, panels and cards in the Eurth style. The text stays in the post, so any staff member can edit it.

The file `examples/start-here-post.md` holds the full Start here page. Paste it into a new wiki post to start. Before you save it, replace `PAGE-1-URL` to `PAGE-10-URL` with the links of the ten pages. Fill or remove each block that holds a `TODO` or a text in square brackets.

## Install

1. Go to **Admin › Appearance › Themes and components › Components**.
2. Click **Install**, then **From your device**, and select the `.zip` file. Or use **From a git repository** if the component is in a repo.
3. Open the component. Under **Include component on these themes**, add every theme that members can use.
4. Check the setting **svg_icons**. It holds the icons that the blocks can use.

## Edit the page

You can edit in two modes. Use the toggle in the composer toolbar to switch.

- **Rich text mode:** You see the text as it will look. To change a block setting, click the title bar of the block. A dialog opens with its settings, for example `size` or `icon`. To make a new block, select text and use **Apply wrap** in the toolbar.
- **Markdown mode:** You see the markup, as in the examples below. Copy a block, then change the words and the link.

The full look (colours, tiles, icons) shows in the post after you save. It also shows in the preview pane of Markdown mode.

## The blocks

| Block | What it makes | Settings |
| --- | --- | --- |
| `lead` | An open heading with a sentence or two, in the middle of the page. No box. | `size=major` for the top of the page |
| `row` | A picture beside a heading, a short text and one link. | `side=right` puts the picture on the right |
| `quote` | One member quote in large text, as a pause between two parts. | none |
| `panel` | A box around other blocks. Use it for the top of the page and for a call to action. | `style=dark` or `style=outline` |
| `kicker` | A small label in capitals above a heading. | none |
| `button` | A link that looks like a button. Give each button its own line. | `style=primary` or `style=secondary`, `icon=` |
| `tiles` | A group of tiles. Put 2 big tiles first, then 3 small tiles. | `style=plain` for tiles without boxes |
| `tile` | One tile with an icon, a title link and one line of text. The whole tile is clickable. | `size=major` for a big tile, `icon=`, `color=` |
| `quotes` | Member quotes side by side. Put normal quotes (`>`) inside. | none |
| `stories` | A list of stories with a small picture. | `style=plain` for a list without lines |
| `card` | One item with a big icon, for example the podcast. | `style=dark`, `icon=` |

### Keep the page calm

- The component puts space between the parts of the page. You do not need a line (`---`).
- Show one idea at a time. Use `lead` and `row` for the main path, and one `panel` at the end.
- Change the side of the picture in each next `row`.
- Put a `quote` between two parts. It gives the reader a pause.

### Row

```
[wrap=row side=right]
![What the picture shows|690x495](upload://your-picture.jpeg)

### Then build your nation

One or two sentences.

[The Academy](/t/topic/123)
[/wrap]
```

- Put the picture first, then the heading, one paragraph, and the link last.
- The picture is cut to 4:3.

### Panel

```
[wrap=panel style=dark]
[wrap=kicker]Welcome to Eurth[/wrap]

## Build a nation. Write its story.

One or two lines of text.

[wrap=button style=primary icon=user-plus][Join Eurth](/signup)[/wrap]
[/wrap]
```

To show a video, paste a YouTube link on its own line, above or below the panel. Discourse makes a video preview only from a link that is outside all blocks.

### Buttons

```
[wrap=button style=primary icon=user-plus][Join Eurth](/signup)[/wrap]
[wrap=button style=secondary icon=bell][Follow along](https://example.com)[/wrap]
```

- Use one `primary` button for the main action.
- Give each button its own line. Buttons on lines that follow each other stand side by side.

### Tiles

```
[wrap=tiles]
[wrap=tile size=major icon=circle-info]
[What is Eurth](/t/about-us/17674)

Who we are, what we write, and where Eurth lives online.
[/wrap]

[wrap=tile icon=comments]
[How Eurth Works](/t/how-to-use-this-forum-for-new-users/17694)

The forum, Discord, the staff, and where to ask for help.
[/wrap]
[/wrap]
```

- The first line of a tile is the title. Make it a link.
- Keep the text under the title to one short sentence.
- 2 big tiles fill one row. 3 small tiles fill one row. On a phone, each tile has its own row.
- Each tile gets its number (01, 02, 03) by itself, in the order of the post. If you move a tile, the numbers change with it. Tiles in the style `plain` have no number.
- The icon and the title have a colour. The ten icons of the Start here page have a fixed colour:

| Icon | Colour | Forum category with this colour |
|---|---|---|
| `circle-info` | `blue` | Hello, my name is... |
| `graduation-cap` | `amber` | Academy |
| `comments` | `vermilion` | Diplomacy |
| `scale-balanced` | `grey` | Business |
| `life-ring` | `lime` | Technical Helpdesk |
| `book-open` | `green` | Factbooks |
| `map` | `teal` | Map of Eurth |
| `palette` | `sky` | The Art Gallery |
| `hand-holding-heart` | `red` | Documentation |
| `mug-hot` | `orange` | The Pub |

- To choose a different colour, add its name to the tile, for example `[wrap=tile icon=flag color=teal]`. Give tiles that are next to each other different colours.

### Quotes

```
[wrap=quotes]
> “What the member said.”
>
> Member name, nation

> “Another quote.”
>
> Member name, nation
[/wrap]
```

Leave an empty line between two quotes. The last line of a quote shows as the name.

### Stories

```
[wrap=stories]
- ![Thumbnail|150x50](upload://your-picture.png)
  [Story title](/t/story-topic/123)
  *Featured story*
[/wrap]
```

- Upload a 3:1 picture (for example 1500 × 500 px). It shows small, at 150 × 50 px.
- Write the title as a plain link, without bold.
- The line in `*stars*` is the small grey label.

### Card

```
[wrap=card style=dark icon=podcast]
**Eurth Deep Dive**
The Eurth podcast. A new episode every other Tuesday.
[Listen on Spotify](https://open.spotify.com/...)
[/wrap]
```

## Icons

- The icons are Font Awesome icons, the same set as the forum.
- Write the icon name after `icon=`, for example `icon=map`.
- Before you use a new icon, add its name to the setting **svg_icons**. If you do not, the icon does not show.
- Find icon names at fontawesome.com/search (free, solid icons).

Icons in this component now: `circle-info`, `graduation-cap`, `scale-balanced`, `comments`, `life-ring`, `book-open`, `map`, `palette`, `hand-holding-heart`, `mug-hot`, `user-plus`, `bell`, `podcast`, `envelope`, `arrow-right`, `play`, `globe`, `flag`.

## Limits

- A post cannot hold a form. The newsletter block is a button that links to the signup page of the newsletter service.
- The rich text editor shows a block as a frame with a title bar, not with its final look.
- If the component is off, the blocks show as normal text and links. No content is lost.
- Replace every `#TODO-...` link and `[...]` placeholder in the example post before you publish it.

## Style

The look follows [eurth-style](https://github.com/eurth-org/eurth-style) (v1.18.0), the same style as the Eurth tools:

- **Colours:** the tokens from `tokens.json`. Eurth blue `#2698d4` never changes, and labels on it are white, 19px bold. Other text and links reach WCAG AAA in the light and the Night colour scheme. The tile colours are the category colours, made darker for the light scheme and lighter for Night. They have a contrast of 4.5:1 or more (WCAG AA).
- **Blocks:** each block copies a class of eurth-style. The button is `eu-btn`, the main button is `eu-btn--primary`, a panel is `eu-card`, a tile is `eu-tile`, the card is `eu-note` and the kicker is `eu-kicker`.
- **Type:** the device's own fonts, bold headlines, nothing smaller than 14px, except the numbers on the tiles (12 and 13px).
- **Shape:** flat, with 12px corners.

The forum does not load the eurth-style stylesheet. So the tokens are copied at the top of `common/common.scss`, as `--sh-*` properties. When a token changes in eurth-style, change it there too.
