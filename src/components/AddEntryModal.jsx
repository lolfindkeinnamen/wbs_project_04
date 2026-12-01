import EntryForm from './EntryForm'

function AddEntryModal({ onAdd, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded p-6 w-full max-w-lg">
        <h2 className="text-xl font-bold mb-4">New Entry</h2>
        <EntryForm onAdd={onAdd} onCancel={onClose} />
      </div>
    </div>
  )
}

export default AddEntryModal
