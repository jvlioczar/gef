// Os cursores do site (src/data/icones.js) em um arquivo só. Antes iam no <head> de cada página.
import { cssCursores } from '../data/icones.js';

export const GET = () => new Response(cssCursores(), { headers: { 'Content-Type': 'text/css; charset=utf-8' } });
