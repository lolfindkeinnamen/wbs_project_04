import AddEntryButton from './AddEntryButton'

function Header({ onAddClick }) {
  return (
    <header className="bg-white shadow">
      <div className="max-w-5xl mx-auto p-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">My Diary</h1>
        <AddEntryButton onClick={onAddClick} />
      </div>
    </header>
  )
}

export default Header
