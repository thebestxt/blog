import dagre from '@dagrejs/dagre'
import { Position } from '@vue-flow/core'

export const NODE_WIDTH = 240
export const NODE_HEIGHT = 196

const GROUP_PAD_X = 24
const GROUP_PAD_Y = 18
const GROUP_TITLE_HEIGHT = 30
const OUTER_PAD_X = 36
const OUTER_PAD_Y = 28
const OUTER_TITLE_HEIGHT = 48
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
    const width = __layout?.width || rest.width || NODE_WIDTH
    const height = __layout?.height || rest.height || NODE_HEIGHT
    return {
      ...rest,
      width,
      height,
      sourcePosition: isHorizontal ? Position.Right : Position.Bottom,
      targetPosition: isHorizontal ? Position.Left : Position.Top,
      position: {
        x: pos.x - width / 2,
        y: pos.y - height / 2,
      },
    }
  })
}

export function graphToFlow(graph) {
  const direction = graph?.direction === 'LR' ? 'LR' : 'TB'
  const sourceNodes = graph?.nodes || []
  const sourceEdges = graph?.edges || []
  const nodeIds = new Set(sourceNodes.map((node) => String(node.id)))
  const titles = new Map(sourceNodes.map((node) => [String(node.id), node.title || '']))
  const { innerGroups, outerGroups, parentOf, errors } = normalizeGroups(graph?.groups, nodeIds, titles)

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
  const flowEdges = liftEdges(sourceEdges, parentOf)
  const groupNodesById = new Map()
  const innerChildren = []

  for (const group of innerGroups) {
    const members = group.nodes.map((id) => nodesById.get(id)).filter(Boolean)
    const placed = placeGroup(group, members, flowEdges, direction)
    groupNodesById.set(group.id, placed.groupNode)
    innerChildren.push(...placed.children)
  }

  const outerChildren = []
  for (const group of outerGroups) {
    const members = group.nodes.map((id) => groupNodesById.get(id) || nodesById.get(id)).filter(Boolean)
    const placed = placeGroup(group, members, flowEdges, direction)
    groupNodesById.set(group.id, placed.groupNode)
    for (const child of placed.children) {
      if (child.type === 'group') {
        groupNodesById.set(child.id, child)
      } else {
        outerChildren.push(child)
      }
    }
  }

  const placedShotIds = new Set([...innerChildren, ...outerChildren].map((node) => node.id))
  const freeNodes = flowNodes.filter((node) => !placedShotIds.has(node.id))
  const topGroups = [...groupNodesById.values()].filter((node) => !node.parentNode)
  const nestedGroups = [...groupNodesById.values()].filter((node) => node.parentNode)
  const outerIds = new Set([...freeNodes, ...topGroups].map((node) => node.id))
  const outerEdges = flowEdges.filter((edge) => outerIds.has(edge.source) && outerIds.has(edge.target))
  const laidOuter = layoutGraph([...freeNodes, ...topGroups], outerEdges, direction)
  const nodes = [...laidOuter, ...nestedGroups, ...outerChildren, ...innerChildren]

  return {
    nodes,
    edges: routeOuterEdges(nodes, flowEdges),
    errors,
  }
}

function placeGroup(group, members, flowEdges, direction) {
  const memberIds = members.map((member) => member.id)
  const among = flowEdges.filter((edge) => memberIds.includes(edge.source) && memberIds.includes(edge.target))
  const columns = resolveGroupColumns(group, members.length)
  const laidChildren = columns
    ? layoutGroupGrid(members, columns)
    : group.arrange
      ? layoutGroupArrange(members, group.arrange)
      : layoutGraph(
        members,
        layoutOrderEdges(memberIds, among),
        group.direction || (direction === 'LR' ? 'TB' : 'LR'),
      )
  const outer = group.level === 2
  const padX = outer ? OUTER_PAD_X : GROUP_PAD_X
  const padY = outer ? OUTER_PAD_Y : GROUP_PAD_Y
  const titleHeight = group.title ? (outer ? OUTER_TITLE_HEIGHT : GROUP_TITLE_HEIGHT) : 0
  const bounds = contentBounds(laidChildren)
  const width = Math.ceil(bounds.width + padX * 2)
  const height = Math.ceil(bounds.height + padY * 2 + titleHeight)
  const interactive = Boolean(group.detail || group.screenshot)

  return {
    groupNode: {
      id: group.id,
      type: 'group',
      position: { x: 0, y: 0 },
      data: {
        title: group.title,
        detail: group.detail,
        screenshot: group.screenshot,
        level: group.level,
      },
      draggable: false,
      connectable: false,
      selectable: interactive,
      focusable: interactive,
      width,
      height,
      style: interactive ? undefined : { pointerEvents: 'none' },
      __layout: { width, height },
    },
    children: laidChildren.map((child) => {
      const { __layout, ...rest } = child
      return {
        ...rest,
        parentNode: group.id,
        extent: 'parent',
        position: {
          x: child.position.x - bounds.minX + padX,
          y: child.position.y - bounds.minY + padY + titleHeight,
        },
      }
    }),
  }
}

const EDGE_CLEARANCE = 18
const HANDLE_GAP = 20

function routeOuterEdges(nodes, edges) {
  const nodesById = new Map(nodes.map((node) => [node.id, node]))
  const boxes = nodes.map((node) => absoluteBox(node, nodesById))
  const byId = new Map(boxes.map((box) => [box.id, box]))

  return edges.map((edge) => {
    const source = byId.get(edge.source)
    const target = byId.get(edge.target)
    if (!source || !target) {
      return edge
    }
    const sourceNode = nodesById.get(edge.source)
    const targetNode = nodesById.get(edge.target)
    if (sourceNode.sourcePosition !== Position.Right || targetNode.targetPosition !== Position.Left) {
      return edge
    }
    const parentId = sourceNode.parentNode && sourceNode.parentNode === targetNode.parentNode
      ? sourceNode.parentNode
      : ''
    const centerX = chooseBendX(
      source,
      target,
      boxes.filter((box) => {
        if (box.id === source.id || box.id === target.id) {
          return false
        }
        const node = nodesById.get(box.id)
        if (parentId) {
          return node.parentNode === parentId && node.type === 'group'
        }
        return !sourceNode.parentNode && !targetNode.parentNode && !node.parentNode
      }),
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

function absoluteBox(node, nodesById) {
  let x = node.position.x
  let y = node.position.y
  let parentId = node.parentNode
  const seen = new Set([node.id])
  while (parentId && !seen.has(parentId)) {
    seen.add(parentId)
    const parent = nodesById.get(parentId)
    if (!parent) {
      break
    }
    x += parent.position.x
    y += parent.position.y
    parentId = parent.parentNode
  }
  const width = Number(node.width) || NODE_WIDTH
  const height = Number(node.height) || NODE_HEIGHT
  return {
    id: node.id,
    x,
    y,
    r: x + width,
    b: y + height,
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

function normalizeGroups(groups, nodeIds, titles) {
  const errors = []
  const raw = []
  const seenIds = new Set()

  for (const group of groups || []) {
    const id = String(group?.id || '')
    const level = group?.level == null || group.level === '' ? 1 : Number(group.level)
    if (!id) {
      errors.push('有分组没有填写 id')
      continue
    }
    if (nodeIds.has(id)) {
      errors.push(`分组「${id}」和节点重名`)
      continue
    }
    if (seenIds.has(id)) {
      errors.push(`分组 id「${id}」重复了`)
      continue
    }
    if (level !== 1 && level !== 2) {
      errors.push(`分组「${groupLabel(group, id)}」的 level 只能是 1 或 2`)
      continue
    }
    seenIds.add(id)
    raw.push({ source: group, id, level, title: group.title || '' })
  }

  const byId = new Map(raw.map((group) => [group.id, group]))
  const nodeOwner = new Map()
  const groupOwner = new Map()
  const innerGroups = []
  const outerGroups = []

  const labelOf = (id) => {
    const group = byId.get(id)
    if (group) {
      return groupLabel(group, id)
    }
    const title = titles.get(id)
    return title ? `${title}（${id}）` : id
  }

  for (const group of raw) {
    if (group.level !== 1) {
      continue
    }
    const memberIds = []
    const seen = new Set()
    for (const nodeId of group.source.nodes || []) {
      const key = String(nodeId)
      if (seen.has(key)) {
        continue
      }
      seen.add(key)
      if (key === group.id) {
        errors.push(`分组「${labelOf(group.id)}」不能包含自己`)
        continue
      }
      if (byId.has(key)) {
        errors.push(`一级分组「${labelOf(group.id)}」不能包含分组「${labelOf(key)}」`)
        continue
      }
      if (!nodeIds.has(key)) {
        errors.push(`分组「${labelOf(group.id)}」里的「${key}」不是节点`)
        continue
      }
      if (nodeOwner.has(key)) {
        errors.push(`节点「${labelOf(key)}」同时出现在分组「${labelOf(nodeOwner.get(key))}」和「${labelOf(group.id)}」`)
        continue
      }
      nodeOwner.set(key, group.id)
      memberIds.push(key)
    }
    if (memberIds.length) {
      innerGroups.push(finishGroup(group, memberIds))
    }
  }

  const innerIds = new Set(innerGroups.map((group) => group.id))
  for (const group of raw) {
    if (group.level !== 2) {
      continue
    }
    const memberIds = []
    const seen = new Set()
    for (const nodeId of group.source.nodes || []) {
      const key = String(nodeId)
      if (seen.has(key)) {
        continue
      }
      seen.add(key)
      if (key === group.id) {
        errors.push(`分组「${labelOf(group.id)}」不能包含自己`)
        continue
      }
      if (byId.has(key)) {
        const child = byId.get(key)
        if (child.level !== 1) {
          errors.push(`分组「${labelOf(key)}」是二级分组，不能再放进「${labelOf(group.id)}」`)
          continue
        }
        if (!innerIds.has(key)) {
          errors.push(`分组「${labelOf(key)}」没有可用的节点，不能放进「${labelOf(group.id)}」`)
          continue
        }
        if (groupOwner.has(key)) {
          errors.push(`分组「${labelOf(key)}」同时出现在「${labelOf(groupOwner.get(key))}」和「${labelOf(group.id)}」`)
          continue
        }
        groupOwner.set(key, group.id)
        memberIds.push(key)
        continue
      }
      if (!nodeIds.has(key)) {
        errors.push(`分组「${labelOf(group.id)}」里的「${key}」不存在`)
        continue
      }
      if (nodeOwner.has(key)) {
        errors.push(`节点「${labelOf(key)}」同时出现在分组「${labelOf(nodeOwner.get(key))}」和「${labelOf(group.id)}」`)
        continue
      }
      nodeOwner.set(key, group.id)
      memberIds.push(key)
    }
    if (memberIds.length) {
      outerGroups.push(finishGroup(group, memberIds))
    }
  }

  const parentOf = (id) => nodeOwner.get(id) || groupOwner.get(id) || null
  return { innerGroups, outerGroups, parentOf, errors }
}

function groupLabel(group, id) {
  return group.title ? `${group.title}（${id}）` : id
}

function finishGroup(group, memberIds) {
  const direction = group.source.direction === 'LR' || group.source.direction === 'TB'
    ? group.source.direction
    : ''
  return {
    id: group.id,
    title: group.title,
    detail: group.source.detail || '',
    screenshot: group.source.screenshot || '',
    level: group.level,
    direction,
    columns: positiveInt(group.source.columns),
    rows: positiveInt(group.source.rows),
    arrange: normalizeArrange(group.source),
    nodes: memberIds,
  }
}

function liftEdges(edges, parentOf) {
  const lifted = []
  for (let index = 0; index < edges.length; index += 1) {
    const edge = edges[index]
    const ends = liftEnds(String(edge.source), String(edge.target), parentOf)
    if (!ends) {
      continue
    }
    lifted.push({
      id: String(edge.id || `${ends.source}-${ends.target}-${index}`),
      source: ends.source,
      target: ends.target,
      label: edge.label || '',
      data: edge,
      interactionWidth: 28,
      updatable: false,
      class: edge.detail ? 'is-clickable' : '',
    })
  }
  return lifted
}

function chainOf(id, parentOf) {
  const chain = [id]
  const seen = new Set([id])
  let parent = parentOf(id)
  while (parent && !seen.has(parent)) {
    chain.push(parent)
    seen.add(parent)
    parent = parentOf(parent)
  }
  return chain
}

function liftEnds(sourceId, targetId, parentOf) {
  const source = chainOf(sourceId, parentOf).reverse()
  const target = chainOf(targetId, parentOf).reverse()
  let index = 0
  while (index < source.length && index < target.length && source[index] === target[index]) {
    index += 1
  }
  if (index >= source.length || index >= target.length || source[index] === target[index]) {
    return null
  }
  return { source: source[index], target: target[index] }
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

function nodeSize(node) {
  return {
    width: node.__layout?.width || node.width || NODE_WIDTH,
    height: node.__layout?.height || node.height || NODE_HEIGHT,
  }
}

function layoutGroupArrange(members, arrange) {
  const planned = arrange.elements.reduce((sum, count) => sum + count, 0)
  const lines = [...arrange.elements]
  if (planned < members.length) {
    lines.push(members.length - planned)
  }
  const lineLayouts = []
  let cursor = 0
  const crossGap = arrange.vertical ? GROUP_GAP_Y : GROUP_GAP_X
  const mainGap = arrange.vertical ? GROUP_GAP_X : GROUP_GAP_Y

  for (let line = 0; line < lines.length && cursor < members.length; line += 1) {
    const count = Math.min(lines[line], members.length - cursor)
    const items = []
    for (let index = 0; index < count; index += 1) {
      const member = members[cursor]
      const size = nodeSize(member)
      items.push({ member, size })
      cursor += 1
    }
    const cross = items.reduce((sum, item) => (
      sum + (arrange.vertical ? item.size.height : item.size.width)
    ), 0) + crossGap * (items.length - 1)
    const main = Math.max(...items.map((item) => (
      arrange.vertical ? item.size.width : item.size.height
    )))
    lineLayouts.push({ items, cross, main })
  }

  const maxCross = Math.max(...lineLayouts.map((line) => line.cross))
  const slots = []
  let mainCursor = 0
  for (const line of lineLayouts) {
    let crossCursor = (maxCross - line.cross) / 2
    for (const item of line.items) {
      const span = arrange.vertical ? item.size.height : item.size.width
      slots.push({
        member: item.member,
        size: item.size,
        x: arrange.vertical ? mainCursor : crossCursor,
        y: arrange.vertical ? crossCursor : mainCursor,
      })
      crossCursor += span + crossGap
    }
    mainCursor += line.main + mainGap
  }

  return slots.map(({ member, size, x, y }) => {
    const { __layout, ...rest } = member
    return {
      ...rest,
      width: size.width,
      height: size.height,
      sourcePosition: arrange.vertical ? Position.Right : Position.Bottom,
      targetPosition: arrange.vertical ? Position.Left : Position.Top,
      position: { x, y },
    }
  })
}

function layoutGroupGrid(members, columns) {
  const horizontal = columns > 1
  const rowCount = Math.max(1, Math.ceil(members.length / columns))
  const colW = Array(columns).fill(0)
  const rowH = Array(rowCount).fill(0)
  members.forEach((node, index) => {
    const size = nodeSize(node)
    colW[index % columns] = Math.max(colW[index % columns], size.width)
    rowH[Math.floor(index / columns)] = Math.max(rowH[Math.floor(index / columns)], size.height)
  })
  const colX = [0]
  const rowY = [0]
  for (let column = 1; column < columns; column += 1) {
    colX[column] = colX[column - 1] + colW[column - 1] + GROUP_GAP_X
  }
  for (let row = 1; row < rowCount; row += 1) {
    rowY[row] = rowY[row - 1] + rowH[row - 1] + GROUP_GAP_Y
  }

  return members.map((node, index) => {
    const { __layout, ...rest } = node
    const size = nodeSize(node)
    return {
      ...rest,
      width: size.width,
      height: size.height,
      sourcePosition: horizontal ? Position.Right : Position.Bottom,
      targetPosition: horizontal ? Position.Left : Position.Top,
      position: {
        x: colX[index % columns],
        y: rowY[Math.floor(index / columns)],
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
    const size = nodeSize(node)
    minX = Math.min(minX, node.position.x)
    minY = Math.min(minY, node.position.y)
    maxX = Math.max(maxX, node.position.x + size.width)
    maxY = Math.max(maxY, node.position.y + size.height)
  }

  return {
    minX,
    minY,
    width: maxX - minX,
    height: maxY - minY,
  }
}
