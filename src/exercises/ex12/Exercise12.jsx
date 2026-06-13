import Counter from './Counter'
import ControlledInput from './ControlledInput'
import ToggleVisibility from './ToggleVisibility'
import TodoList from './TodoList'
import ColorSwitcher from './ColorSwitcher'
import SearchFilter from './SearchFilter'
import DragDropList from './DragDropList'

// Exercise 12: useState hook
function Exercise12() {
  return (
    <div>
      <h2>Exercise 12 — useState</h2>
      <div className="grid">
        <Counter />
        <ControlledInput />
        <ToggleVisibility />
        <TodoList />
        <ColorSwitcher />
        <SearchFilter />
        <DragDropList />
      </div>
    </div>
  )
}

export default Exercise12
