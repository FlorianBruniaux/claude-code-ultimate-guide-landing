import type { APIRoute, GetStaticPaths } from 'astro'
import { DIAGRAM_THEMES } from '../../data/diagrams-data'

export const getStaticPaths: GetStaticPaths = () =>
  DIAGRAM_THEMES.flatMap(theme => theme.diagrams.flatMap((diagram, index) =>
    diagram.svg ? [{ params: { theme: theme.id, index: String(index) }, props: { svg: diagram.svg } }] : [],
  ))

export const GET: APIRoute = ({ props }) => {
  // The inline renderer prepends its class before Mermaid's class. Match the
  // former HTML rendering, where the first value wins, in standalone XML.
  const svg = props.svg.replace(/^<svg class="diagram-svg"([^>]*?) class="[^"]*"/, '<svg class="diagram-svg"$1')
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } })
}
