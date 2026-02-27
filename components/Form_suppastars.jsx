import { useEffect, useState } from 'react';

export default function PetitionFetcher({ onSubmit }) {
    const [petitionUrl, setPetitionUrl] = useState('');
    const [errorMessage, setErrorMessage] = useState('');
    const [loading, setLoading] = useState(false);
    const [location, setLocation] = useState('');

    useEffect(() => {
      async function fetchLocation() {
        const res = await fetch('/api/get_location')
        const { location } = await res.json()
        setLocation(location)
      }
      fetchLocation()
    }, [])

    async function handleSubmit(e) {
      e.preventDefault();
      setLoading(true);
      setErrorMessage('');

      try {
          const response = await fetch('/api/get_petition_content', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ petitionUrl }),
          });

          const data = await response.json();

          if (!response.ok) {
            setErrorMessage(data.error || 'Error fetching petition data.');
          } else {
            const petitionTitle = data.ask;
            const petitionContent = data.description.replace(/<[^>]+>/g, '');

            const suppastarsResponse = await fetch('/api/generate_suppastars_recs', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ petitionTitle, petitionContent, location })
            });

            const suppastarsRecs = await suppastarsResponse.json();

            onSubmit({
              petitionTitle,
              petitionContent,
              recs: suppastarsRecs.recs
            });
          }
      } catch (error) {
          console.error(error);
          setErrorMessage('An error occurred while fetching petition data.');
      } finally {
          setLoading(false);
      }
    }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl">
      <div className="bg-white rounded-2xl shadow-sm px-5 py-3">
        <input
          type="text"
          name="url"
          id="url"
          className="w-full text-base text-gray-800 placeholder:text-gray-400 focus:outline-none bg-transparent"
          placeholder="https://www.change.org/p/petition_slug"
          value={petitionUrl}
          onChange={(e) => setPetitionUrl(e.target.value)}
        />
      </div>

      {location && (
        <p className="text-xs text-gray-500 mt-3 text-center">
          Detected location: <span className="font-medium">{location}</span>
        </p>
      )}

      <div className="mt-4 flex items-center justify-end">
        <button
          type="submit"
          disabled={loading}
          className="flex items-center rounded-xl px-8 py-2.5 text-sm font-semibold text-white shadow-sm cursor-pointer disabled:opacity-50 transition-opacity hover:opacity-90"
          style={{ background: '#7c3aed' }}
        >
          {loading && (
            <svg className="animate-spin -ml-1 mr-3 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
            </svg>
          )}
          {loading ? 'Loading...' : 'Submit'}
        </button>
      </div>

      {errorMessage && (
        <p className="mt-3 text-sm text-red-500 text-center">{errorMessage}</p>
      )}
    </form>
  );
}
