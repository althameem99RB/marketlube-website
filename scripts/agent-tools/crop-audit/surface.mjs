// surface (component) of a record, from its page, section and data-* path
export function surface(x) {
  const d = x.data || '', s = x.section || '';
  if (d.includes('data-cta')) return d.includes('data-site') ? 'closing card: site tile' : 'closing card: work column';
  if (x.page.startsWith('work') && /^(Real work|Proposals)/.test(s)) return '/work grid';
  if (x.page === 'home') {
    if (d.includes('data-wall-plane')) return 'home wall (hero)';
    if (/^Selected work/.test(s)) return 'home: selected work rail';
    if (/house of Marketlube|Built by our team/.test(s)) return 'home: case studies + stores (ProofStory)';
    if (/Sixteen disciplines/.test(s)) return 'home: services bento';
    if (/Fluent in your industry/.test(s)) return 'home: industries proof';
    if (/Five steps/.test(s)) return 'home: process story';
    if (/Reels we/.test(s)) return 'home: reels strip';
    if (/Made with AI/.test(s)) return 'home: AI films';
    if (/Latest insights/.test(s)) return 'home: latest insights (blog covers)';
    if (/numbers/.test(s)) return 'home: numbers';
    return 'home: other (' + s.slice(0, 30) + ')';
  }
  if (x.page === 'case-studies') return '/case-studies hub (CaseList)';
  if (x.page === 'case-branding') return '/case-studies/branding hub (BrandTile)';
  if (x.page.startsWith('svc-')) {
    if (/Work that proves it|More work from the team/.test(s)) return 'service: work section (ServiceWork)';
    if (/What.s included/.test(s)) return 'service: included (Included)';
    if (/Brand identities we/.test(s)) return 'service: brand studies strip';
    if (/Stores we/.test(s)) return 'service: stores showcase';
    if (/SaaS explainer videos look/.test(s)) return 'service: SaaS reels';
    if (/Related services/.test(s)) return 'service: related services';
    if (/Read this before/.test(s)) return 'service: reading list (blog covers)';
    if (d.includes('data-relay') || d.includes('data-wall-static') || d.includes('data-film-open') || d === '' ) return 'service: hero wall (HeroWall)';
    return 'service: other (' + s.slice(0, 30) + ')';
  }
  return 'other';
}
