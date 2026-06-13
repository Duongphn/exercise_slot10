import { useState } from 'react'

// 7. Drag and drop list: reorder items by dragging
function DragDropList() {
  const [items, setItems] = useState([
    'Item 1',
    'Item 2',
    'Item 3',
    'Item 4',
    'Item 5',
  ])
  const [draggingItem, setDraggingItem] = useState(null)

  const handleDragStart = (index) => {
    setDraggingItem(index)
  }

  const handleDragOver = (e, index) => {
    e.preventDefault()
    if (draggingItem === null || draggingItem === index) return

    const updated = [...items]
    // remove the dragged item and insert it at the new position
    const [moved] = updated.splice(draggingItem, 1)
    updated.splice(index, 0, moved)
    setItems(updated)
    setDraggingItem(index)
  }

  const handleDragEnd = () => {
    setDraggingItem(null)
  }

  return (
    <div className="card">
      <h3>7. Drag and Drop List</h3>
      <p className="muted">Drag items to reorder them.</p>
      <ul className="list">
        {items.map((item, index) => (
          <li
            key={item}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragEnd={handleDragEnd}
            className={draggingItem === index ? 'dragging' : ''}
            style={{ cursor: 'grab' }}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default DragDropList
