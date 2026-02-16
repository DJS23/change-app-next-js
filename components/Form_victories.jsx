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
        setLocation(location)  // e.g. "San Francisco, California, United States"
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
    }
      finally {
        setLoading(false)
    }
  }

  

  return (
    <form onSubmit={handleSubmit}>
      <div className="space-y-12">
        <div className="border-b border-gray-900/10 pb-12">

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6">

            <div className="sm:col-span-6">
              <label htmlFor="userInput" className="block text-sm/6 font-medium text-gray-900">What do you want to change?</label>
              <div className="mt-2">
                <textarea
                  name="userInput"
                  id="userInput"
                  rows={3}
                  className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 placeholder:text-gray-400 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6"
                  placeholder="e.g. I want to stop deforestation in the Amazon rainforest"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                />
                <p className="text-sm text-gray-500 mt-6 break-words">
                  {location
                    ? <>Detected location: <span className="font-medium">{location}</span></>
                    : 'No location found yet...'}
                </p>
              </div>
            </div>


          </div>
        </div>
      </div>


      {errorMessage && (
        <p className="mt-4 text-sm text-red-600">{errorMessage}</p>
      )}
      
      <div className="mt-6 flex items-center justify-end gap-x-6">
      <button type="submit"
              className="flex items-center rounded-lg bg-indigo-600 px-12 py-3 text-sm font-semibold text-white shadow-xs hover:bg-indigo-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 cursor-pointer"
              disabled={loading}>
              {loading && (
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                  </svg>)}
              {loading ? "Loading..." : "Submit"}
      </button>
      </div>
    </form>
  );
}
