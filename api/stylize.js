import { decodePhoto, readBody, route, sendJson, HttpError } from './_state.js';
import { editImage, generateImage, requireImageKey } from './_openai.js';
import { STYLE_PROMPT, describedPrompt } from './_stylePrompt.js';

// Kept in step with DESCRIPTION_MAX in src/screens/FighterSheet.jsx.
const DESCRIPTION_MAX = 280;

// POST /api/stylize { photo: "data:image/jpeg;base64,…" }   redraw a photo
//               or { description: "a bald grandpa in a…" }  draw from words
//   → { image: "data:image/jpeg;base64,…" }  (1024×1024 arcade portrait)
export default route(
  {
    async POST(req, res) {
      requireImageKey();
      // Only the app's own pages may spend image credits from a browser.
      if (req.headers['sec-fetch-site'] === 'cross-site') throw new HttpError(403, 'Not allowed.');
      const body = (await readBody(req)) || {};
      let image;
      if (body.description !== undefined) {
        const description = typeof body.description === 'string' ? body.description.trim().replace(/\s+/g, ' ') : '';
        if (!description) throw new HttpError(400, 'Describe your fighter first.');
        if (description.length > DESCRIPTION_MAX) throw new HttpError(400, `Keep the description under ${DESCRIPTION_MAX} characters.`);
        image = await generateImage(describedPrompt(description));
      } else {
        image = await editImage(decodePhoto(body.photo), STYLE_PROMPT);
      }
      return sendJson(res, 200, { image: `data:image/jpeg;base64,${image.toString('base64')}` });
    },
  },
  "Couldn't generate the portrait."
);
