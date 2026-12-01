import { useState } from 'react'

function EntryForm({ onAdd, onCancel }) {
  const [title, setTitle] = useState('')
  const [date, setDate] = useState('')
  const [imageUrl, setImageUrl] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(e) {
    e.preventDefault()

    if (!title.trim() || !date || !imageUrl.trim() || !content.trim()) {
      setError('Please fill in all fields.')
      return
    }

    const added = onAdd({
      title: title.trim(),
      date,
      imageUrl: imageUrl.trim(),
      content: content.trim(),
    })

    if (!added) {
      setError('An entry for this date already exists. Please come back tomorrow.')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="border rounded p-2"
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        className="border rounded p-2"
      />
      <input
        type="text"
        placeholder="Image URL"
        value={imageUrl}
        onChange={(e) => setImageUrl(e.target.value)}
        className="border rounded p-2"
      />
      <textarea
        placeholder="Content"
        rows="5"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="border rounded p-2"
      />

      {error && <p className="text-red-600">{error}</p>}

      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onCancel}
          className="px-4 py-2 rounded border hover:bg-gray-100"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Save
        </button>
      </div>
    </form>
  )
}

export default EntryForm
