import EntryDetails from './EntryDetails'

function ViewEntryModal({ entry, onClose }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <EntryDetails entry={entry} />
        <div className="flex justify-end mt-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded border hover:bg-gray-100"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  )
}

export default ViewEntryModal
