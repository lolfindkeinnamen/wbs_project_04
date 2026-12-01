import { useState, useEffect } from 'react'
import Header from './components/Header'
import EntryList from './components/EntryList'
import AddEntryModal from './components/AddEntryModal'
import ViewEntryModal from './components/ViewEntryModal'

const STORAGE_KEY = 'diaryEntries'

function App() {
  const [entries, setEntries] = useState([])
  const [selectedEntry, setSelectedEntry] = useState(null)
  const [showAddModal, setShowAddModal] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)

  // Load entries from localStorage when the app first mounts
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      setEntries(JSON.parse(stored))
    }
  }, [])

  // Returns false if an entry for that date already exists
  function addEntry(newEntry) {
    const exists = entries.some((entry) => entry.date === newEntry.date)
    if (exists) {
      return false
    }

    const updatedEntries = [...entries, { ...newEntry, id: Date.now() }]
    setEntries(updatedEntries)
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedEntries))
    setShowAddModal(false)
    return true
  }

  function openEntry(entry) {
    setSelectedEntry(entry)
    setShowViewModal(true)
  }

  function closeEntry() {
    setSelectedEntry(null)
    setShowViewModal(false)
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header onAddClick={() => setShowAddModal(true)} />

      <main className="max-w-5xl mx-auto p-4">
        <EntryList entries={entries} onEntryClick={openEntry} />
      </main>

      {showAddModal && (
        <AddEntryModal onAdd={addEntry} onClose={() => setShowAddModal(false)} />
      )}

      {showViewModal && selectedEntry && (
        <ViewEntryModal entry={selectedEntry} onClose={closeEntry} />
      )}
    </div>
  )
}

export default App
