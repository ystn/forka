import Link from "next/link";

export default function LocalhostFallback() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4">
      <div className="max-w-md text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">LeMarket.io</h1>
        <p className="text-lg text-gray-600 mb-8">
          Pour tester le système de restaurant dynamique, veuillez configurer un
          sous-domaine local.
        </p>

        <div className="bg-gray-50 p-6 rounded-lg mb-8">
          <h2 className="text-lg font-semibold mb-4">
            Restaurants disponibles :
          </h2>
          <div className="space-y-2">
            <Link
              href="/restaurant/majestic"
              className="block bg-[#00a2d3] text-white px-4 py-2 rounded-lg hover:bg-[#00a2d3]/90 transition-colors"
            >
              Majestic Restaurant
            </Link>
            <p className="text-sm text-gray-500 mt-2">
              En production : <code>majestic.domainname.com</code>
            </p>
          </div>
        </div>

        <div className="text-sm text-gray-500">
          <p>Configuration locale pour test :</p>
          <p>Ajoutez dans votre fichier hosts :</p>
          <code className="bg-gray-100 px-2 py-1 rounded">
            127.0.0.1 majestic.localhost
          </code>
        </div>
      </div>
    </div>
  );
}
