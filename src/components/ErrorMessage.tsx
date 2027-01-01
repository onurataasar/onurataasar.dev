"use client";

export function ErrorMessage({ message, reset }: { message: string; reset: () => void }) {
  return (
    <div className="wrap py-24">
      <h1 className="text-4xl">Bir şeyler ters gitti</h1>
      <p className="mt-4 text-muted">{message}</p>
      <button type="button" onClick={reset} className="button button-solid mt-8">
        Tekrar dene
      </button>
    </div>
  );
}
