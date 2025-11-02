import React from 'react'

const SPOTIFY_ARTIST_ID = '1qoApE9HzNbP2RiogZkE89'
const heroImage = '/assets/hero.jpg'
const artistAvatar = '/assets/avatar.jpg'
const galleryImages = ['/assets/g1.jpg','/assets/g2.jpg','/assets/g3.jpg','/assets/g4.jpg']

export default function App(){
  const tourDates = [
    { id: 1, date: '2026-06-05', city: 'Milano', venue: 'Alcatraz', tickets: '#' },
    { id: 2, date: '2026-06-08', city: 'Roma', venue: 'Atlantico', tickets: '#' },
  ]

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={artistAvatar} alt="ELO" className="w-12 h-12 rounded-full object-cover" />
            <div>
              <h1 className="text-xl font-bold">ELO</h1>
              <div className="text-xs text-gray-500">Official Artist Website</div>
            </div>
          </div>
          <nav className="hidden md:flex gap-6 items-center">
            <a href="#about" className="hover:underline">About</a>
            <a href="#music" className="hover:underline">Music</a>
            <a href="#tour" className="hover:underline">Tour</a>
            <a href="#gallery" className="hover:underline">Gallery</a>
            <a href="#contact" className="px-4 py-2 bg-black text-white rounded">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="relative bg-black text-white">
          <div className="h-96 bg-cover bg-center" style={{ backgroundImage: `url(${heroImage})` }}>
            <div className="max-w-6xl mx-auto p-8 flex items-end h-full">
              <div className="bg-black/50 p-6 rounded">
                <h2 className="text-4xl font-extrabold">ELO</h2>
                <p className="mt-2 text-lg">Official music, tour dates and merch.</p>
                <div className="mt-4 flex gap-3">
                  <a href={`https://open.spotify.com/artist/${SPOTIFY_ARTIST_ID}`} target="_blank" rel="noreferrer" className="px-4 py-2 bg-green-600 rounded">Open on Spotify</a>
                  <a href="#music" className="px-4 py-2 bg-white text-black rounded">Ascolta qui</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="max-w-6xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-semibold">About</h3>
            <p className="mt-3 text-gray-700">Bio taken from your Spotify page and press materials. Replace this with your official biography.</p>

            <div id="music" className="mt-8">
              <h4 className="text-xl font-semibold mb-3">Listen</h4>
              <div className="bg-white rounded shadow overflow-hidden">
                <iframe title="spotify-embed" src={`https://open.spotify.com/embed/artist/${SPOTIFY_ARTIST_ID}`} width="100%" height="380" frameBorder="0" allow="encrypted-media" />
              </div>
            </div>

          </div>

          <aside className="space-y-6">
            <div className="p-4 bg-white rounded shadow">
              <h4 className="font-semibold">Quick Links</h4>
              <ul className="mt-2 text-sm text-gray-600 space-y-1">
                <li><a href="#music" className="hover:underline">Spotify</a></li>
                <li><a href="#" className="hover:underline">YouTube</a></li>
                <li><a href="#" className="hover:underline">Instagram</a></li>
              </ul>
            </div>

            <div className="p-4 bg-white rounded shadow">
              <h4 className="font-semibold">Merch</h4>
              <p className="text-sm text-gray-600">Official store coming soon — connect Shopify or WooCommerce.</p>
              <a className="mt-3 inline-block px-3 py-2 border rounded" href="#">Vai allo shop</a>
            </div>
          </aside>
        </section>

        <section id="tour" className="max-w-6xl mx-auto px-6 py-12">
          <h3 className="text-2xl font-semibold mb-4">Tour & Live</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {tourDates.map(t => (
              <div key={t.id} className="p-4 bg-white rounded shadow">
                <div className="text-sm text-gray-500">{t.date}</div>
                <div className="font-semibold">{t.city} — {t.venue}</div>
                <div className="mt-3">
                  <a className="inline-block px-3 py-2 border rounded" href={t.tickets}>Biglietti</a>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="gallery" className="max-w-6xl mx-auto px-6 py-12">
          <h3 className="text-2xl font-semibold mb-4">Gallery</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map((src, i) => (
              <div key={i} className="bg-white rounded shadow overflow-hidden">
                <img src={src} alt={`gallery-${i}`} className="w-full h-48 object-cover" />
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="max-w-6xl mx-auto px-6 py-12">
          <h3 className="text-2xl font-semibold mb-4">Contact & Booking</h3>
          <p className="text-gray-700 mb-4">Per booking, press e collaborazioni: scrivi a <span className="font-medium">booking@elowrld.com</span>.</p>

          <form className="grid md:grid-cols-2 gap-4">
            <input className="px-3 py-2 border rounded" placeholder="Nome" />
            <input className="px-3 py-2 border rounded" placeholder="Email" />
            <input className="px-3 py-2 border rounded md:col-span-2" placeholder="Oggetto" />
            <textarea className="px-3 py-2 border rounded md:col-span-2" rows={5} placeholder="Messaggio" />
            <button className="px-4 py-2 bg-black text-white rounded md:col-span-2">Invia</button>
          </form>
        </section>
      </main>

      <footer className="bg-white border-t mt-12">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm">© {new Date().getFullYear()} ELO — Official site</div>
          <div className="text-sm">Privacy · Credits · Terms</div>
        </div>
      </footer>
    </div>
  )
}
