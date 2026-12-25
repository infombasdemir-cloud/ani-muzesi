import { replace } from '../app/router.js';
import { newMuseumId } from '../lib/id.js';
import { drafts } from '../services/drafts.js';
import { defaultConfig } from '../config/museum-config.js';
export default async function () { const id = newMuseumId(); await drafts.set(id, defaultConfig()); replace('/duzenle/' + id); }
