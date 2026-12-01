function EntryDetails({ entry }) {
  return (
    <div>
      <h2 className="text-2xl font-bold">{entry.title}</h2>
      <p className="text-sm text-gray-500 mb-4">{entry.date}</p>
      <img src={entry.imageUrl} alt={entry.title} className="w-full rounded mb-4" />
      <p className="whitespace-pre-wrap">{entry.content}</p>
    </div>
  )
}

export default EntryDetails
