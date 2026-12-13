import { PROJECTS, projectHref, HOME } from './projects.js'

test('every portfolio link is https and points at Kevin\'s GitHub or Pages', () => {
  for (const p of PROJECTS) {
    for (const u of [p.url, p.repo, projectHref(p)].filter((x) => x !== null)) expect(u).toMatch(/^https:\/\/(github\.com\/kevinbenii\/|kevinbenii\.github\.io\/)/)
    expect(p.color).toMatch(/^#[0-9a-f]{6}$/i)
  }
})

test('pending projects link to the portfolio home, not a 404', () => {
  for (const p of PROJECTS.filter((x) => !x.live)) expect(projectHref(p).startsWith(HOME)).toBe(true)
})

test('live demos hosted on the portfolio site have no repo link yet', () => {
  for (const id of ['shoplens', 'carematch', 'twibridge']) {
    const p = PROJECTS.find((x) => x.id === id)
    expect(p.live).toBe(true)
    expect(projectHref(p)).toBe(p.url)
    expect(p.repo).toBeNull()
  }
})

test('field guides link straight to each live project page', async () => {
  const { default: guides } = await import('../data/guides.js')
  for (const g of guides) {
    expect(g.project.url).toMatch(/^https:\/\/kevinbenii\.github\.io\/[A-Za-z-]+\/$/)
    expect(PROJECTS.some((p) => p.live && p.url === g.project.url)).toBe(true)
  }
})
