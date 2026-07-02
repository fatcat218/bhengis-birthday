# Devika's 20th birthday website

A dependency-free, multi-page birthday site. Open `index.html` directly, or serve the folder locally.

## Personalize it

All editable content lives in `site-data.js`:

- name and age
- gallery captions and file paths
- 20 reasons
- songs and Spotify/YouTube links
- letters
- quiz questions
- final birthday message

Put gallery photos inside `assets/photos/` and use the filenames listed in `site-data.js`, or change the paths there.

The homepage birthday edit is stored at `assets/videos/devika-birthday-edit.m4v`.

## Preview locally

```sh
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Visual styles

Use the four colored circles in the top-right corner:

1. Soft editorial
2. Midnight sparkle
3. Color pop
4. Garden party

The selection is remembered across pages.
