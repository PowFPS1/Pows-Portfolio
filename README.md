# PowFPS1’s portfolio

Run `npm ci` and `npm run dev`, then open [localhost:3000](http://localhost:3000). Run `npm run lint` and `npm run build` before shipping.

## Video

The homepage reads clip details from `src/data/work.ts`. A matching MP4 in `public/work` plays directly. Clips without a local file use the existing Vimeo player. The player only loads video after a click.

To import original recordings, install FFmpeg and ffprobe locally. Keep the originals outside the site or in the ignored `recordings` folder. Check the recording for private Studio UI, chat and audio before importing. Run the commands for the clips you have.

```sh
npm run clip -- combat "recordings/Combat System.mp4"
npm run clip -- parkour "recordings/Parkour System.mp4"
npm run clip -- basketball "recordings/Basketball System.mp4"
```

The importer exports H.264 MP4 with fast start, retains the first audio track as AAC if present, strips source metadata, and checks the duration. Add `--replace` to replace an existing export. The build does not need FFmpeg. Refresh the dev page after adding media and rebuild before deployment.

If you change a recording, update the matching poster under `public/work`, the displayed length in `src/data/work.ts`, and the poster crop in `src/app/globals.css` as needed.

## Site content

- Availability, minimum prices, payment methods and Discord are in `src/data/commissions.ts`. Revision terms are in `src/components/Contact.tsx`.
- Add only cleared excerpts to `examples/` following [the example instructions](examples/README.md). The code section and navigation appear when an excerpt is present. The old `/code-showcase` route redirects to the relevant section.
- Edit the bio and profile links in `src/components/About.tsx`. The original reviews and avatar paths are in `src/components/Testimonials.tsx`.
