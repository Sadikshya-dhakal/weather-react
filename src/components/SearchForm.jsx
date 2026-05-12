function SearchForm({ city, setCity, handleSubmit }) {
  return (
    <form>
      <input type="text" placeholder="Enter city name" value={city} onChange={(e) => setCity(e.target.value)} />
      <button onClick={handleSubmit}>Search</button>
    </form>
  )
}

export default SearchForm;
