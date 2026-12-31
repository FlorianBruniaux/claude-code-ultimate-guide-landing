// Only combine two pending decisions. Existing permissions keep their own lifetimes.
export function preferences(action, analytics, source) {
  if (action === 'save') return { analytics, source }
  const both = action === 'allow'
  return { analytics: both, source: both }
}

export function combineChoices(panel, decideSource) {
  const doc = panel.ownerDocument
  const fr = doc.documentElement.lang.startsWith('fr')
  const [decline, accept] = panel.querySelectorAll('button')
  const original = Array.from(panel.childNodes)
  const group = doc.createElement('div')
  group.className = 'privacy-choices'
  function option(name, title, detail) {
    const label = doc.createElement('label')
    const box = doc.createElement('input')
    box.type = 'checkbox'
    box.name = name
    box.autocomplete = 'off'
    const text = doc.createElement('span')
    const heading = doc.createElement('strong')
    heading.textContent = title
    text.append(heading, detail)
    label.append(box, text)
    group.append(label)
    return box
  }
  const analytics = option('analytics', fr ? 'Mesure d’audience · 180 jours' : 'Analytics · 180 days', fr
    ? 'Autoriser les cookies Google Analytics pour mesurer les visites, leur provenance et les interactions sur ce guide.'
    : 'Allow Google Analytics cookies to measure visits, traffic sources and interactions on this guide.')
  const source = option('source', fr ? 'Demandes de ressources · 30 min max.' : 'Resource requests · Up to 30 min', fr
    ? 'Mémoriser ma provenance pour mes demandes. Si je passe entre Claude Code, Cowork et le portfolio de Florian, transmettre le canal, le site de départ et les horaires au site suivant.'
    : 'Remember my source for requests. When I follow a link between Claude Code, Cowork and Florian’s portfolio, share the channel, referring site and timestamps with the next site.')
  const note = doc.createElement('span')
  note.textContent = fr ? 'Choix indépendants, modifiables en pied de page.' : 'Choose separately. Manage settings in the footer.'
  const actions = doc.createElement('div')
  actions.className = 'privacy-actions'
  group.append(note, actions)
  const restore = () => panel.replaceChildren(...original)
  function action(name, text) {
    const button = doc.createElement('button')
    button.type = 'button'
    button.className = 'btn btn-secondary'
    button.dataset.privacy = name
    button.textContent = text
    button.onclick = () => {
      if (panel.hidden || !panel.contains(button)) return
      const choice = preferences(name, analytics.checked, source.checked)
      decideSource(choice.source)
      restore()
      // Use the ordinary consent handler, including storage failure and withdrawal.
      ;(choice.analytics ? accept : decline).click()
    }
    actions.append(button)
  }
  action('decline', fr ? 'Tout refuser' : 'Decline all')
  action('allow', fr ? 'Tout autoriser' : 'Allow all')
  action('save', fr ? 'Valider mes choix' : 'Save choices')
  panel.replaceChildren(group)
  return restore
}
