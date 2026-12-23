// Os links de uma pessoa com o ícone de cada serviço (Simple Icons, CC0). O site pessoal fica sem
// desenho (`d: null`): quem mostra usa o globo. Vale para Pessoas e para o Ranking.
import { siWikipedia, siBehance, siDribbble, siFlickr, si500px, siDeviantart, siArtstation, siInstagram, siVimeo, siGithub } from 'simple-icons';
import { linksDaPessoa } from './dados.js';

const marcas = { wikipedia: siWikipedia, behance: siBehance, dribbble: siDribbble, flickr: siFlickr, '500px': si500px, deviantart: siDeviantart, artstation: siArtstation, instagram: siInstagram, vimeo: siVimeo, github: siGithub };

export const iconesDaPessoa = (nome, lang, rotuloSite) => linksDaPessoa(nome, lang).map((l) => ({ ...l, rotulo: marcas[l.servico]?.title ?? rotuloSite, d: marcas[l.servico]?.path ?? null }));
