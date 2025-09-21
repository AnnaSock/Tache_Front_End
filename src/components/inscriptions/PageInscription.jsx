
export default function PageInscription() {
  return (
       <div className="relative w-screen h-screen inset-0 bg-[#AECCD6] flex items-center justify-center">
      {/* Dégradé noir par-dessus transparent */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-transparent pointer-events-none"></div>

      {/* Formulaire centré par-dessus */}
      <form className="relative z-10 bg-gray-300 bg-opacity-90 rounded p-10 w-full max-w-md text-gray-700 shadow-md">
        <div className="flex items-center mb-6 gap-2">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-red-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h.01M15 12h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h1 className="text-xl font-bold text-black">To Do LIST</h1>
        </div>

        <h2 className="text-lg font-semibold mb-6">Créer un compte</h2>

        {/* Inputs alignés deux par deux */}
        <div className="flex gap-6 mb-5">
          <div className="flex-1">
            <label className="block text-sm mb-1">Nom</label>
            <input type="text" placeholder="Nom" className="w-full border-b border-gray-500 py-1 bg-transparent focus:border-black outline-none" />
          </div>
          <div className="flex-1">
            <label className="block text-sm mb-1">Prénom</label>
            <input type="text" placeholder="Prénom" className="w-full border-b border-gray-500 py-1 bg-transparent focus:border-black outline-none" />
          </div>
        </div>

        <div className="flex gap-6 mb-5">
          <div className="flex-1">
            <label className="block text-sm mb-1">Email</label>
            <input type="email" placeholder="Email" className="w-full border-b border-gray-500 py-1 bg-transparent focus:border-black outline-none" />
          </div>
          <div className="flex-1">
            <label className="block text-sm mb-1">Adresse</label>
            <input type="text" placeholder="Adresse" className="w-full border-b border-gray-500 py-1 bg-transparent focus:border-black outline-none" />
          </div>
        </div>

        <div className="flex gap-6 mb-5">
          <div className="flex-1">
            <label className="block text-sm mb-1">Photo (URL)</label>
            <input type="url" placeholder="https://example.com/photos/awa.jpg" className="w-full border-b border-gray-500 py-1 bg-transparent focus:border-black outline-none" />
          </div>
          <div className="flex-1">
            <label className="block text-sm mb-1">Login</label>
            <input type="text" placeholder="Login" className="w-full border-b border-gray-500 py-1 bg-transparent focus:border-black outline-none" />
          </div>
        </div>

        <div className="flex gap-6 mb-5">
          <div className="flex-1">
            <label className="block text-sm mb-1">Téléphone</label>
            <input type="tel" placeholder="Téléphone" className="w-full border-b border-gray-500 py-1 bg-transparent focus:border-black outline-none" />
          </div>
          <div className="flex-1">
            <label className="block text-sm mb-1">Genre</label>
            <select className="w-full border-b border-gray-500 py-1 bg-transparent focus:border-black outline-none" defaultValue="">
              <option value="" disabled>Sélectionnez</option>
              <option value="Femme">Femme</option>
              <option value="Homme">Homme</option>
              <option value="Autre">Autre</option>
            </select>
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-sm mb-1">Mot de passe</label>
          <input type="password" placeholder="Mot de passe" className="w-full border-b border-gray-500 py-1 bg-transparent focus:border-black outline-none" />
        </div>

        <button className="w-full bg-black rounded-full py-3 text-red-600 font-semibold hover:bg-gray-900 transition">
          S'inscrire
        </button>
      </form>
    </div>
  )
}
