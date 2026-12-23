// Responsive Pexels originals for private review. Source, location and credit in docs/asset-register.md.
// Each height matches the exact local WebP supplied at that width.
const images = {
  group: { alt: 'A Chennai Metro train travelling past high-rise buildings.', heights: [672, 1260] },
  strategy: { alt: 'Two people preparing a plan with a notebook and laptop.', heights: [320, 601] },
  reviewing: { alt: 'A team examining a printed report with a calculator.', heights: [320, 600] },
  operations: { alt: 'Workstations in a modern open office.', heights: [343, 643] },
  evidence: { alt: 'Two people reviewing a document together.', heights: [317, 595] },
  resources: { alt: 'A calculator, pen and printed example chart on a desk.', heights: [320, 600] },
  contact: { alt: 'A bright workplace with desks, a meeting space and plants.', heights: [320, 600] },
  hero: { alt: 'A professional discussing a project with a colleague across an office desk.', heights: [320, 512, 720, 960] },
  mentoring: { alt: 'Two colleagues giving a presentation with a laptop and microphone.', heights: [720, 1349] },
  hands: { alt: 'Studio lights arranged around a floral display for a product photograph.', heights: [320, 600] },
  interview: { alt: 'A professional portrait of a man in a white shirt and glasses.', heights: [716, 1343] },
  owner: { alt: 'A designer practising with a stylus and a drawing tablet.', heights: [320, 600] },
  realestate: { alt: 'Apartment buildings across the Chennai skyline.', heights: [320, 600] },
  trading: { alt: 'Freight containers and handling equipment at a cargo terminal.', heights: [320, 601] },
  textiles: { alt: 'A merchant sitting among folded fabrics in a textile shop.', heights: [427, 600] },
  desk: { alt: 'A man writing in a notebook at a desk beside a computer.', heights: [427, 600] },
  planning: { alt: 'Two people discussing notes beside a laptop.', heights: [427, 601] },
  analytics: { alt: 'A laptop displaying a graph in a technology workspace.', heights: [320, 600] },
};

export type PhotoName = keyof typeof images;

export function photo(name: PhotoName) {
  const { alt, heights } = images[name];
  const supplied = name === 'textiles' || name === 'desk' || name === 'planning'; // Sample 05's own files, kept at their original sizes
  const widths = name === 'hero' ? [480, 768, 1080, 1440] : [supplied ? 640 : 480, 900];
  const paths: Record<PhotoName, string> = {
    group: 'inner-group', strategy: 'inner-strategy', reviewing: 'inner-reviewing', resources: 'inner-resources',
    operations: 'inner-operations', evidence: 'inner-evidence', contact: 'inner-contact',
    hero: 'tn-hero', mentoring: 'work-presentation', hands: 'tn-hands', owner: 'tn-owner', interview: 'work-candidate',
    realestate: 'tn-realestate', trading: 'work-logistics', textiles: 'textiles', desk: 'owner', planning: 'hands', analytics: 'analytics',
  };
  const prefix = paths[name];
  const files = widths.map((width, i) => ({ src: `/photos/${prefix}${supplied ? (i ? '' : '-sm') : `-${width}`}.webp`, width, height: heights[i] }));
  return { alt, files, small: files[0], large: files[files.length - 1], srcSet: files.map(f => f.src + ' ' + f.width + 'w').join(', ') };
}
