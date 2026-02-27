'use client';

import { useState } from 'react';
import Form_victories from '../../components/Form_victories';


export default function Victories() {

  const [result, setResult] = useState(null)
  const rec = result?.recs;

  return (
    <div className="min-h-[80vh] flex flex-col">
      {/* Hero gradient card */}
      <div className="rounded-3xl mx-2 mb-10 px-6 py-20 flex flex-col items-center text-center"
        style={{
          background: 'linear-gradient(135deg, #e8d5f5 0%, #f5e6ff 30%, #fde8d8 70%, #fad4c0 100%)'
        }}>

        <h1 className="text-5xl font-bold tracking-tight text-gray-900 mb-2 leading-tight">
          Find victorious petitions
        </h1>
        <p className="text-lg font-semibold mb-10"
          style={{ background: 'linear-gradient(90deg, #c084fc, #f97316)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          See what&apos;s already been won.
        </p>

        <Form_victories onSubmit={setResult} />
      </div>

      {/* Result card */}
      {rec && (
        rec.raw ? (
          // Fallback: JSON parse failed, show raw text
          <div className="mx-2 bg-white border border-gray-200 rounded-2xl p-5 shadow-sm">
            <pre className="font-sans text-sm text-gray-700 whitespace-pre-wrap break-words">{rec.raw}</pre>
          </div>
        ) : (
          <div className="mx-2 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">

            {/* Similarity badge */}
            {rec.similarity != null && (
              <div className="mb-4">
                <span className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: 'linear-gradient(90deg, #e9d5ff, #fed7aa)', color: '#7c3aed' }}>
                  {Math.round(rec.similarity * 100)}% match
                </span>
              </div>
            )}

            {/* Petition title */}
            {rec.title && (
              <h2 className="text-xl font-bold text-gray-900 mb-3 leading-snug">{rec.title}</h2>
            )}

            {/* Match reason */}
            {rec.match_reason && (
              <p className="text-sm text-gray-500 mb-4">{rec.match_reason}</p>
            )}

            {/* Excerpt quote */}
            {rec.excerpt && (Array.isArray(rec.excerpt) ? rec.excerpt[0] : rec.excerpt) && (
              <blockquote className="border-l-4 pl-4 mb-5 italic text-sm text-gray-600"
                style={{ borderColor: '#c084fc' }}>
                &ldquo;{Array.isArray(rec.excerpt) ? rec.excerpt[0] : rec.excerpt}&rdquo;
              </blockquote>
            )}

            {/* CTA */}
            {rec.url && (
              <a
                href={rec.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-5 py-2.5 rounded-xl text-sm font-semibold text-white shadow-sm hover:opacity-90 transition-opacity"
                style={{ background: 'linear-gradient(90deg, #ec4899, #ef4444)' }}
              >
                View petition →
              </a>
            )}

          </div>
        )
      )}
    </div>
  );
}
