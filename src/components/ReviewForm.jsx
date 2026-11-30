import { useState } from 'react'

function ReviewForm() {
  const [name, setName] = useState('')
  const [review, setReview] = useState('')
  const [rating, setRating] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!name.trim() || !review.trim() || !rating) {
      alert('Semua kolom wajib diisi.')
      return
    }

    if (review.trim().length < 10) {
      alert('Catatan minimal harus 10 karakter.')
      return
    }

    alert(`Terima kasih, ${name}! Catatanmu berhasil disimpan.`)

    setName('')
    setReview('')
    setRating('')
  }

  return (
    <section className="review-section">
      <h2>Write Your Review</h2>
      <p>Bagikan pendapatmu tentang tontonan favorit.</p>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nama kamu"
          value={name}
          onChange={(event) => setName(event.target.value)}
        />

        <select
          value={rating}
          onChange={(event) => setRating(event.target.value)}
        >
          <option value="">Pilih rating</option>
          <option value="5">5 - Excellent</option>
          <option value="4">4 - Very Good</option>
          <option value="3">3 - Good</option>
          <option value="2">2 - Fair</option>
          <option value="1">1 - Poor</option>
        </select>

        <textarea
          placeholder="Tulis catatan atau pendapatmu (minimal 10 karakter)..."
          value={review}
          onChange={(event) => setReview(event.target.value)}
        />

        <button type="submit">Kirim Review</button>
      </form>
    </section>
  )
}

export default ReviewForm
