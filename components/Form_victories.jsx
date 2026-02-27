import { useEffect, useState } from 'react';

export default function PetitionFetcher({ onSubmit }) {
    const [userInput, setUserInput] = useState('');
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
          const victoriesResponse = await fetch('/api/get_victories', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userInput, location })
          });

          const victories = await victoriesResponse.json();

          if (!victoriesResponse.ok) {
            setErrorMessage(victories.error || 'Error finding similar victories.');
          } else {
            onSubmit({
              userInput,
              recs: victories.recs
            });
          }
      } catch (error) {
          console.error(error);
          setErrorMessage('An error occurred while searching for victories.');
      } finally {
          setLoading(false);
      }
    }

    function handleKeyDown(e) {
      if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleSubmit(e);
      }
    }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl">
      {/* Textarea with embedded submit button */}
      <div className="relative bg-white rounded-2xl shadow-sm">
        <textarea
          name="userInput"
          id="userInput"
          rows={4}
          className="w-full rounded-2xl bg-white px-5 py-4 pr-16 text-base text-gray-800 placeholder:text-gray-400 focus:outline-none resize-none"
          placeholder="What do you want to change?"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        {/* Arrow submit button — bottom right inside textarea */}
        <button
          type="submit"
          disabled={loading}
          className="absolute bottom-3 right-3 w-9 h-9 flex items-center justify-center rounded-full disabled:opacity-50 transition-all duration-200 cursor-pointer"
          style={userInput.trim()
            ? { background: '#7c3aed', color: 'white' }
            : { background: '#e5e7eb', color: '#4b5563' }}
          aria-label="Submit"
        >
          {loading ? (
            <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
          )}
        </button>
      </div>

      {location && (
        <p className="text-xs text-gray-500 mt-3 text-center">
          Detected location: <span className="font-medium">{location}</span>
        </p>
      )}

      {errorMessage && (
        <p className="mt-3 text-sm text-red-500 text-center">{errorMessage}</p>
      )}
    </form>
  );
}
