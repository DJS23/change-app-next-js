'use client';

import { useState } from 'react';
import Form_suppastars from '../../components/Form_suppastars';


export default function SupporterToStarter() {

  const [result, setResult] = useState(null)

  return (
    <div className="min-h-[80vh] flex flex-col">
      {/* Hero gradient card */}
      <div className="rounded-3xl mx-2 mb-10 px-6 py-20 flex flex-col items-center text-center"
        style={{
          background: 'linear-gradient(135deg, #e8d5f5 0%, #f5e6ff 30%, #fde8d8 70%, #fad4c0 100%)'
        }}>

        <h1 className="text-5xl font-bold tracking-tight text-gray-900 mb-2 leading-tight">
          What to start next
        </h1>
        <p className="text-lg font-semibold mb-10"
          style={{ background: 'linear-gradient(90deg, #c084fc, #f97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Turn your signature into action.
        </p>

        <Form_suppastars onSubmit={setResult} />
      </div>

      {/* Result */}
      {result && (
        <div className="mx-2 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-4">Recommendations</h2>
          <p className="font-sans text-base text-gray-800 whitespace-pre-wrap break-words">{result.recs}</p>
        </div>
      )}
    </div>
  );
}
