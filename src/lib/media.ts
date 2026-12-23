// Catálogo de mídias do acervo fornecido — Vanessa Braz
// Fonte de verdade: apps/web/public/media/source/.
// Derivados WebP auditados: apps/web/public/media/optimized/web/.
//
// Diretriz editorial pública (23/09/2026):
// - priorizar cabelos já finalizados/tratados em hero e vitrines públicas;
// - não exibir por padrão fotos de cabelo desalinhado/frizz usadas como registro de processo;
// - preservar todo o acervo original para rastreabilidade, sem apagá-lo;
// - publicação continua condicionada às regras de consentimento do projeto.

const SOURCE_BASE = '/media/source';
const OPTIMIZED_BASE = '/media/optimized/web';

function sourceImage(name: string): string {
  return `${SOURCE_BASE}/images/${encodeURIComponent(name)}`;
}

function optimizedImage(name: string): string {
  return `${OPTIMIZED_BASE}/${name}`;
}

function video(name: string): string {
  return `${SOURCE_BASE}/videos/${encodeURIComponent(name)}`;
}

// Lote otimizado já integrado. São derivados determinísticos WebP das fotos reais.
const optimized = {
  hero1: optimizedImage('WhatsApp-Image-2026-09-12-at-10.23.51-121a8bba.webp'),
  hero2: optimizedImage('WhatsApp-Image-2026-09-12-at-10.24.30-df8e25a1.webp'),
  detail30: optimizedImage('WhatsApp-Image-2026-09-12-at-10.26.30-1-fc3283cf.webp'),
  gallery30: optimizedImage('WhatsApp-Image-2026-09-12-at-10.26.30-606cc281.webp'),
  detail31: optimizedImage('WhatsApp-Image-2026-09-12-at-10.26.31-1-818d9a43.webp'),
  gallery31: optimizedImage('WhatsApp-Image-2026-09-12-at-10.26.31-d476f468.webp'),
  detail32: optimizedImage('WhatsApp-Image-2026-09-12-at-10.26.32-1-8e7b7802.webp'),
  detail32b: optimizedImage('WhatsApp-Image-2026-09-12-at-10.26.32-2-a77d59e9.webp'),
};

// Registros de processo mantidos fora das vitrines públicas por decisão editorial.
// Não deletar: podem ser úteis internamente e, futuramente, em comparativos autorizados.
export const nonShowcaseHairImages = [
  sourceImage('WhatsApp Image 2026-09-12 at 10.26.39 (1).jpeg'),
  sourceImage('WhatsApp Image 2026-09-12 at 10.26.42.jpeg'),
  sourceImage('WhatsApp Image 2026-09-12 at 10.26.50.jpeg'),
];

export type PortfolioImage = {
  src: string;
  alt: string;
  category: 'Cabelos' | 'Unhas';
  group: string;
};

const photo = (time: string) => sourceImage(`WhatsApp Image 2026-09-12 at 10.${time}.jpeg`);

// Uma linha por trabalho, agrupando ângulos após inspeção visual.
// O arquivo 10.53.33 mostra unhas e nunca deve entrar na capa de cabelos.
const hair = [
  ['rosa', 'Cabelo longo e escuro sobre capa rosa', optimized.hero2, optimized.gallery30],
  ['pontas', 'Cabelo castanho na altura dos ombros com pontas curvas', photo('26.38')],
  ['camadas', 'Cabelo escuro com pontas em camadas', photo('26.40')],
  ['cobre', 'Cabelo longo em tom acobreado', photo('26.43')],
  ['escada', 'Cabelo escuro e liso junto à escada', photo('26.47 (1)')],
  ['mechas', 'Cabelo longo com mechas mais claras', photo('26.51')],
  ['loiro', 'Cabelo loiro curto com raiz escura', photo('26.52')],
];
const nails = [
  ['vermelho', 'Unhas vermelhas com detalhes prateados', optimized.gallery31, photo('26.32')],
  ['rose', 'Unhas rosadas com pequenos detalhes florais', photo('53.33')],
  ['amarelo', 'Unhas amarelas com detalhe no anelar', photo('53.04')],
  ['liso', 'Unhas quadradas com esmalte vermelho', photo('53.29')],
  ['escuro', 'Unhas curtas em tom azul-escuro', photo('53.45')],
  ['nude', 'Unhas em tom nude com brilho delicado', photo('53.48')],
];

function shuffled<T>(items: T[], random: () => number) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function selectPortfolio(random = Math.random) {
  function order(rows: string[][], category: PortfolioImage['category']) {
    return shuffled(rows, random).map(([group, alt, ...sources]) =>
      shuffled(sources, random).map((src) => ({ src, group, alt, category })),
    );
  }

  const h = order(hair, 'Cabelos');
  const n = order(nails, 'Unhas');
  const covers = h.map(([first]) => first);
  const hands = n.map(([first]) => first);

  // A home usa um único ângulo de cada trabalho, sem reutilizar a capa.
  const hero = covers.slice(0, 2);
  const mosaic = [covers[2], hands[0], covers[3], hands[1], hands[2]];
  const pair = [covers[4], hands[3]];
  const strip = [covers[5], hands[4], covers[6], hands[5]];

  // A segunda vista de um trabalho fica na metade oposta da sequência.
  // Intercalar as categorias também separa as fotos de esmaltes parecidos.
  function withAngles(groups: PortfolioImage[][]) {
    const sequence = groups.map(([first]) => first);
    for (const [first, ...alternatives] of groups) {
      for (const angle of alternatives) {
        const size = sequence.length + 1;
        const target = sequence.indexOf(first) + Math.floor(size / 2);
        // Inserir antes da primeira vista também desloca o índice dela.
        const opposite = target < size ? target : target - size + 1;
        sequence.splice(opposite, 0, angle);
      }
    }
    return sequence;
  }
  const allHair = withAngles(h);
  const allNails = withAngles(n);
  const gallery: PortfolioImage[] = [];
  for (let i = 0; i < Math.max(allHair.length, allNails.length); i++) {
    if (allHair[i]) gallery.push(allHair[i]);
    if (allNails[i]) gallery.push(allNails[i]);
  }
  return { hero, mosaic, pair, strip, gallery, covers, hands };
}

// Um sorteio por documento, compartilhado por todas as rotas e pelo StrictMode.
export const portfolio = selectPortfolio();
export const treatedHairImages = portfolio.covers.map((image) => image.src);
export const galleryImages = portfolio.gallery;
export const media = {
  hero: treatedHairImages,
  gallery: galleryImages.map((image) => image.src),
  details: portfolio.pair.map((image) => image.src),
  environment: [
    sourceImage('WhatsApp Image 2026-09-12 at 10.53.05.jpeg'),
    sourceImage('WhatsApp Image 2026-09-12 at 10.53.06.jpeg'),
    sourceImage('WhatsApp Image 2026-09-12 at 10.53.07.jpeg'),
    sourceImage('WhatsApp Image 2026-09-12 at 10.53.09.jpeg'),
    sourceImage('WhatsApp Image 2026-09-12 at 10.53.31.jpeg'),
    sourceImage('WhatsApp Image 2026-09-12 at 10.53.32.jpeg'),
  ],
  videos: [
    video('WhatsApp Video 2026-09-12 at 10.24.25.mp4'),
    video('WhatsApp Video 2026-09-12 at 10.26.29.mp4'),
    video('WhatsApp Video 2026-09-12 at 10.26.34.mp4'),
    video('WhatsApp Video 2026-09-12 at 10.53.29.mp4'),
  ],
};

// Hero principal: foto real de cabelo finalizado, substituindo a arte ilustrada anterior.
export const heroImage = treatedHairImages[0];

export const detailImages = media.details;
export const environmentImages = media.environment;

export const mediaStats = {
  total: 185,
  images: 157,
  videos: 28,
  optimizedBatchIntegrated: 8,
  publicGallerySelected: media.gallery.length,
  treatedHairSelected: treatedHairImages.length,
  hiddenProcessHair: nonShowcaseHairImages.length,
  source: 'Google Drive → GitHub',
  importedAt: '2026-09-12T15:24:22.405828+00:00',
};
