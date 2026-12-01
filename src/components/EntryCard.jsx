function EntryCard({ entry, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white rounded shadow cursor-pointer hover:shadow-lg overflow-hidden"
    >
      <img src={entry.imageUrl} alt={entry.title} className="w-full h-48 object-cover" />
      <div className="p-4">
        <p className="text-sm text-gray-500">{entry.date}</p>
        <h2 className="text-lg font-semibold">{entry.title}</h2>
      </div>
    </div>
  )
}

export default EntryCard
