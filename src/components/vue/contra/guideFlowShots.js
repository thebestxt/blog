import { reactive } from 'vue'
import { NODE_HEIGHT, NODE_WIDTH } from './guideFlowchartLayout.js'

export const loadedShotIds = reactive({})

const PRELOAD_PX = 200

export function markShotsInView(nodes, viewport, viewSize) {
  for (const id of shotIdsInView(nodes, viewport, viewSize)) {
    if (!loadedShotIds[id]) {
      loadedShotIds[id] = true
    }
  }
}

export function shotIdsInView(nodes, viewport, viewSize, marginPx = PRELOAD_PX) {
  const zoom = Number(viewport?.zoom)
  if (!zoom || zoom <= 0 || !viewSize?.width || !viewSize?.height) {
    return []
  }

  const margin = marginPx / zoom
  const left = -viewport.x / zoom - margin
  const top = -viewport.y / zoom - margin
  const right = (viewSize.width - viewport.x) / zoom + margin
  const bottom = (viewSize.height - viewport.y) / zoom + margin
  const absolute = absolutePositions(nodes)
  const ids = []

  for (const node of nodes) {
    if (node.type !== 'screenshot' || !node.data?.screenshot) {
      continue
    }
    const point = absolute.get(node.id)
    if (!point) {
      continue
    }
    const nodeRight = point.x + (Number(node.width) || NODE_WIDTH)
    const nodeBottom = point.y + (Number(node.height) || NODE_HEIGHT)
    if (nodeRight < left || point.x > right || nodeBottom < top || point.y > bottom) {
      continue
    }
    ids.push(node.id)
  }

  return ids
}

function absolutePositions(nodes) {
  const byId = new Map(nodes.map((node) => [node.id, node]))
  const cache = new Map()

  const place = (node) => {
    if (cache.has(node.id)) {
      return cache.get(node.id)
    }
    let x = node.position?.x || 0
    let y = node.position?.y || 0
    if (node.parentNode && byId.has(node.parentNode)) {
      const parent = place(byId.get(node.parentNode))
      x += parent.x
      y += parent.y
    }
    const point = { x, y }
    cache.set(node.id, point)
    return point
  }

  for (const node of nodes) {
    place(node)
  }
  return cache
}
