import EntryCard from './EntryCard'

function EntryList({ entries, onEntryClick }) {
  if (entries.length === 0) {
    return <p className="text-gray-500 text-center mt-8">No entries yet.</p>
  }

  // Newest first (dates are "YYYY-MM-DD" strings, so they compare correctly)
  const sortedEntries = [...entries].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {sortedEntries.map((entry) => (
        <EntryCard key={entry.id} entry={entry} onClick={() => onEntryClick(entry)} />
      ))}
    </div>
  )
}

export default EntryList
