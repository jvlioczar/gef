// Os links de uma pessoa com o ícone de cada serviço (Simple Icons, CC0). O site pessoal fica sem desenho
// (`icone: false`): quem mostra usa o globo. Vale para Pessoas e para o Ranking.
// O desenho de cada serviço entra uma vez na página, em SimbolosServicos.astro, e cada link aponta para ele.
import { siWikipedia, siBehance, siDribbble, siFlickr, si500px, siDeviantart, siArtstation, siInstagram, siVimeo, siGithub } from 'simple-icons';
import { linksDaPessoa } from './dados.js';

const marcas = { wikipedia: siWikipedia, behance: siBehance, dribbble: siDribbble, flickr: siFlickr, '500px': si500px, deviantart: siDeviantart, artstation: siArtstation, instagram: siInstagram, vimeo: siVimeo, github: siGithub };

export const desenhos = Object.entries(marcas).map(([servico, { path }]) => ({ servico, path }));
export const rotulosServicos = (rotuloSite) => ({ site: rotuloSite, ...Object.fromEntries(Object.entries(marcas).map(([servico, { title }]) => [servico, title])) });
export const iconesDaPessoa = (nome, lang, rotuloSite) => linksDaPessoa(nome, lang).map((l) => ({ ...l, rotulo: marcas[l.servico]?.title ?? rotuloSite, icone: l.servico in marcas }));
