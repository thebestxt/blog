import dagre from '@dagrejs/dagre'
import { Position } from '@vue-flow/core'

export const NODE_WIDTH = 240
export const NODE_HEIGHT = 196

const GROUP_PAD_X = 24
const GROUP_PAD_Y = 18
const GROUP_TITLE_HEIGHT = 30
const GROUP_GAP_X = 48
const GROUP_GAP_Y = 80

export function layoutGraph(nodes, edges, direction = 'TB') {
  const dagreGraph = new dagre.graphlib.Graph()
  dagreGraph.setDefaultEdgeLabel(() => ({}))
  dagreGraph.setGraph({
    rankdir: direction,
    nodesep: 48,
    ranksep: 80,
    edgesep: 16,
  })

  for (const node of nodes) {
    dagreGraph.setNode(node.id, {
      width: node.__layout.width,
      height: node.__layout.height,
    })
  }
  const seen = new Set()
  for (const edge of edges) {
    const key = `${edge.source}->${edge.target}`
    if (seen.has(key)) {
      continue
    }
    seen.add(key)
    dagreGraph.setEdge(edge.source, edge.target)
  }

  if (nodes.length) {
    dagre.layout(dagreGraph)
  }

  const isHorizontal = direction === 'LR'

  return nodes.map((node) => {
    const { __layout, ...rest } = node
    const pos = dagreGraph.node(node.id)
    return {
      ...rest,
      sourcePosition: isHorizontal ? Position.Right : Position.Bottom,
      targetPosition: isHorizontal ? Position.Left : Position.Top,
      position: {
        x: pos.x - __layout.width / 2,
        y: pos.y - __layout.height / 2,
      },
    }
  })
}

export function graphToFlow(graph) {
  const direction = graph?.direction === 'LR' ? 'LR' : 'TB'
  const sourceNodes = graph?.nodes || []
  const sourceEdges = graph?.edges || []
  const nodeIds = new Set(sourceNodes.map((node) => String(node.id)))
  const { groups, membership } = normalizeGroups(graph?.groups, nodeIds)

  const flowNodes = sourceNodes.map((node) => ({
    id: String(node.id),
    type: 'screenshot',
    position: { x: 0, y: 0 },
    data: node,
    draggable: false,
    connectable: false,
    style: { width: `${NODE_WIDTH}px` },
    __layout: { width: NODE_WIDTH, height: NODE_HEIGHT },
  }))
  const nodesById = new Map(flowNodes.map((node) => [node.id, node]))

  const childNodes = []
  const groupNodes = []

  for (const group of groups) {
    const members = group.nodes.map((id) => nodesById.get(id)).filter(Boolean)
    const internalEdges = sourceEdges.filter((edge) => (
      membership.get(String(edge.source)) === group.id
      && membership.get(String(edge.target)) === group.id
    ))
    const columns = resolveGroupColumns(group, members.length)
    const laidChildren = columns
      ? layoutGroupGrid(members, columns)
      : group.arrange
        ? layoutGroupArrange(members, group.arrange)
        : layoutGraph(
          members,
          layoutOrderEdges(group.nodes, internalEdges),
          group.direction || (direction === 'LR' ? 'TB' : 'LR'),
        )
    const bounds = contentBounds(laidChildren)
    const titleHeight = group.title ? GROUP_TITLE_HEIGHT : 0
    const width = Math.ceil(bounds.width + GROUP_PAD_X * 2)
    const height = Math.ceil(bounds.height + GROUP_PAD_Y * 2 + titleHeight)
    const interactive = Boolean(group.detail || group.screenshot)

    groupNodes.push({
      id: group.id,
      type: 'group',
      position: { x: 0, y: 0 },
      data: {
        title: group.title,
        detail: group.detail,
        screenshot: group.screenshot,
      },
      draggable: false,
      connectable: false,
      selectable: interactive,
      focusable: interactive,
      width,
      height,
      style: interactive ? undefined : { pointerEvents: 'none' },
      __layout: { width, height },
    })

    for (const child of laidChildren) {
      childNodes.push({
        ...child,
        parentNode: group.id,
        extent: 'parent',
        position: {
          x: child.position.x - bounds.minX + GROUP_PAD_X,
          y: child.position.y - bounds.minY + GROUP_PAD_Y + titleHeight,
        },
      })
    }
  }

  const groupedIds = new Set(childNodes.map((node) => node.id))
  const freeNodes = flowNodes.filter((node) => !groupedIds.has(node.id))
  const flowEdges = sourceEdges.flatMap((edge, index) => {
    const sourceGroup = membership.get(String(edge.source))
    const targetGroup = membership.get(String(edge.target))
    const internal = sourceGroup && sourceGroup === targetGroup
    const source = internal ? String(edge.source) : (sourceGroup || String(edge.source))
    const target = internal ? String(edge.target) : (targetGroup || String(edge.target))
    if (!internal && source === target) {
      return []
    }
    return [{
      id: String(edge.id || `${source}-${target}-${index}`),
      source,
      target,
      label: edge.label || '',
      data: edge,
      interactionWidth: 28,
      updatable: false,
      class: edge.detail ? 'is-clickable' : '',
    }]
  })

  const outerIds = new Set([...freeNodes, ...groupNodes].map((node) => node.id))
  const outerEdges = flowEdges.filter((edge) => outerIds.has(edge.source) && outerIds.has(edge.target))
  const laidOuter = layoutGraph([...freeNodes, ...groupNodes], outerEdges, direction)

  return {
    nodes: [...laidOuter, ...childNodes],
    edges: routeOuterEdges(laidOuter, flowEdges),
  }
}

const EDGE_CLEARANCE = 18
const HANDLE_GAP = 20

function routeOuterEdges(nodes, edges) {
  const boxes = nodes.map(nodeBox)
  const byId = new Map(boxes.map((box) => [box.id, box]))

  return edges.map((edge) => {
    const source = byId.get(edge.source)
    const target = byId.get(edge.target)
    if (!source || !target) {
      return edge
    }
    const centerX = chooseBendX(
      source,
      target,
      boxes.filter((box) => box.id !== source.id && box.id !== target.id),
    )
    if (centerX == null) {
      return edge
    }
    return {
      ...edge,
      data: {
        ...edge.data,
        centerX,
      },
    }
  })
}

function nodeBox(node) {
  const width = Number(node.width) || NODE_WIDTH
  const height = Number(node.height) || NODE_HEIGHT
  return {
    id: node.id,
    x: node.position.x,
    y: node.position.y,
    r: node.position.x + width,
    b: node.position.y + height,
  }
}

function chooseBendX(source, target, obstacles) {
  const sourceX = source.r
  const sourceY = (source.y + source.b) / 2
  const targetX = target.x
  const targetY = (target.y + target.b) / 2
  const toward = targetX >= sourceX ? 1 : -1
  const mid = (sourceX + targetX) / 2
  if (bendIsClear(mid, sourceX, sourceY, targetX, targetY, obstacles)) {
    return null
  }

  const candidates = [
    bendBeforeObstacle(sourceX, sourceY, targetX, toward, obstacles),
    targetX - toward * (HANDLE_GAP + EDGE_CLEARANCE),
  ]
  for (const box of obstacles) {
    candidates.push(box.x - EDGE_CLEARANCE)
    candidates.push(box.r + EDGE_CLEARANCE)
  }

  for (const centerX of candidates) {
    if (bendIsClear(centerX, sourceX, sourceY, targetX, targetY, obstacles)) {
      return centerX
    }
  }
  return null
}

function bendBeforeObstacle(sourceX, sourceY, targetX, toward, obstacles) {
  let limit = targetX - toward * HANDLE_GAP
  for (const box of obstacles) {
    if (sourceY <= box.y - EDGE_CLEARANCE || sourceY >= box.b + EDGE_CLEARANCE) {
      continue
    }
    if (toward > 0 && box.x > sourceX && box.x - EDGE_CLEARANCE < limit) {
      limit = box.x - EDGE_CLEARANCE
    }
    if (toward < 0 && box.r < sourceX && box.r + EDGE_CLEARANCE > limit) {
      limit = box.r + EDGE_CLEARANCE
    }
  }
  const inner = sourceX + toward * HANDLE_GAP
  if ((limit - inner) * toward <= 0) {
    return null
  }
  return (inner + limit) / 2
}

function bendIsClear(centerX, sourceX, sourceY, targetX, targetY, obstacles) {
  const toward = targetX >= sourceX ? 1 : -1
  if (toward > 0 && (centerX < sourceX + HANDLE_GAP || centerX > targetX - HANDLE_GAP)) {
    return false
  }
  if (toward < 0 && (centerX > sourceX - HANDLE_GAP || centerX < targetX + HANDLE_GAP)) {
    return false
  }
  return !segmentHits(centerX, sourceY, centerX, targetY, obstacles)
    && !segmentHits(sourceX, sourceY, centerX, sourceY, obstacles)
    && !segmentHits(centerX, targetY, targetX, targetY, obstacles)
}

function segmentHits(x1, y1, x2, y2, boxes) {
  const left = Math.min(x1, x2)
  const right = Math.max(x1, x2)
  const top = Math.min(y1, y2)
  const bottom = Math.max(y1, y2)
  return boxes.some((box) => (
    right > box.x - EDGE_CLEARANCE
    && left < box.r + EDGE_CLEARANCE
    && bottom > box.y - EDGE_CLEARANCE
    && top < box.b + EDGE_CLEARANCE
  ))
}

function normalizeGroups(groups, nodeIds) {
  const membership = new Map()
  const normalized = []

  for (const group of groups || []) {
    const id = String(group?.id || '')
    if (!id || nodeIds.has(id) || normalized.some((item) => item.id === id)) {
      continue
    }
    const memberIds = []
    for (const nodeId of group.nodes || []) {
      const key = String(nodeId)
      if (!nodeIds.has(key) || membership.has(key)) {
        continue
      }
      membership.set(key, id)
      memberIds.push(key)
    }
    if (!memberIds.length) {
      continue
    }
    const direction = group.direction === 'LR' || group.direction === 'TB' ? group.direction : ''
    normalized.push({
      id,
      title: group.title || '',
      detail: group.detail || '',
      screenshot: group.screenshot || '',
      direction,
      columns: positiveInt(group.columns),
      rows: positiveInt(group.rows),
      arrange: normalizeArrange(group),
      nodes: memberIds,
    })
  }

  return { groups: normalized, membership }
}

function positiveInt(value) {
  const number = Number(value)
  if (!Number.isInteger(number) || number < 1) {
    return 0
  }
  return number
}

function resolveGroupColumns(group, count) {
  if (group.columns) {
    return group.columns
  }
  if (group.rows) {
    return Math.max(1, Math.ceil(count / group.rows))
  }
  return 0
}

function normalizeArrange(group) {
  const source = arrangeSource(group.arrange) || arrangeSource(group)
  if (!source) {
    return null
  }
  const vertical = isVerticalArrange(source.directory ?? source.direction)
  if (vertical === null) {
    return null
  }
  const elements = source.elements
    .map((item) => positiveInt(item))
    .filter((item) => item > 0)
  if (!elements.length) {
    return null
  }
  return { vertical, elements }
}

function arrangeSource(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value) || !Array.isArray(value.elements)) {
    return null
  }
  return value
}

function isVerticalArrange(value) {
  const text = String(value ?? '').trim().toLowerCase()
  if (text === 'column' || text === 'vertical') {
    return true
  }
  if (text === 'row' || text === 'horizontal') {
    return false
  }
  return null
}

function layoutGroupArrange(members, arrange) {
  const cellW = NODE_WIDTH + GROUP_GAP_X
  const cellH = NODE_HEIGHT + GROUP_GAP_Y
  const planned = arrange.elements.reduce((sum, count) => sum + count, 0)
  const lines = [...arrange.elements]
  if (planned < members.length) {
    lines.push(members.length - planned)
  }
  const maxCount = Math.max(...lines)
  const slots = []
  let cursor = 0

  for (let line = 0; line < lines.length && cursor < members.length; line += 1) {
    const size = Math.min(lines[line], members.length - cursor)
    const offset = (maxCount - size) / 2
    for (let index = 0; index < size; index += 1) {
      slots.push({
        memberIndex: cursor,
        x: arrange.vertical ? line * cellW : (offset + index) * cellW,
        y: arrange.vertical ? (offset + index) * cellH : line * cellH,
      })
      cursor += 1
    }
  }

  return slots.map(({ memberIndex, x, y }) => {
    const { __layout, ...rest } = members[memberIndex]
    return {
      ...rest,
      sourcePosition: arrange.vertical ? Position.Right : Position.Bottom,
      targetPosition: arrange.vertical ? Position.Left : Position.Top,
      position: { x, y },
    }
  })
}

function layoutGroupGrid(members, columns) {
  const horizontal = columns > 1
  return members.map((node, index) => {
    const { __layout, ...rest } = node
    return {
      ...rest,
      sourcePosition: horizontal ? Position.Right : Position.Bottom,
      targetPosition: horizontal ? Position.Left : Position.Top,
      position: {
        x: (index % columns) * (NODE_WIDTH + GROUP_GAP_X),
        y: Math.floor(index / columns) * (NODE_HEIGHT + GROUP_GAP_Y),
      },
    }
  })
}

function layoutOrderEdges(memberIds, internalEdges) {
  const edges = internalEdges.map((edge) => ({
    source: String(edge.source),
    target: String(edge.target),
  }))

  for (let index = 0; index < memberIds.length - 1; index += 1) {
    const source = memberIds[index]
    const target = memberIds[index + 1]
    if (edges.some((edge) => edge.source === source && edge.target === target)) {
      continue
    }
    if (reaches(edges, target, source)) {
      continue
    }
    edges.push({ source, target })
  }

  return edges
}

function reaches(edges, start, goal) {
  const next = new Map()
  for (const edge of edges) {
    if (!next.has(edge.source)) {
      next.set(edge.source, [])
    }
    next.get(edge.source).push(edge.target)
  }

  const stack = [start]
  const seen = new Set()
  while (stack.length) {
    const current = stack.pop()
    if (current === goal) {
      return true
    }
    if (seen.has(current)) {
      continue
    }
    seen.add(current)
    stack.push(...(next.get(current) || []))
  }
  return false
}

function contentBounds(nodes) {
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity

  for (const node of nodes) {
    minX = Math.min(minX, node.position.x)
    minY = Math.min(minY, node.position.y)
    maxX = Math.max(maxX, node.position.x + NODE_WIDTH)
    maxY = Math.max(maxY, node.position.y + NODE_HEIGHT)
  }

  return {
    minX,
    minY,
    width: maxX - minX,
    height: maxY - minY,
  }
}
