import { useState } from "react";
import { ShieldCheck, ShieldX, Search } from "lucide-react";

export default function App() {
  const [folio, setFolio] = useState("");
  const [valido, setValido] = useState(null);

  const validar = () => {
    if (folio.toUpperCase() === "EMP001") {
      setValido(true);
    } else {
      setValido(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-200 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-xl overflow-hidden border border-gray-300">

        <div className="bg-gray-100 px-6 py-4 border-b text-gray-600 text-sm font-medium">
          CDMX / VALIDACIÓN
        </div>

        <div className="p-8">

          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-blue-600 tracking-wide">
              DATOS PERSONALES
            </h1>
          </div>

          <div className="space-y-6">

            <div>
              <label className="block text-gray-600 font-semibold mb-2 uppercase tracking-wide text-sm">
                Nombre Completo
              </label>

              <div className="border rounded-lg p-4 bg-gray-50 text-xl text-gray-800">
                JUAN PÉREZ
              </div>
            </div>

            <div>
              <label className="block text-gray-600 font-semibold mb-2 uppercase tracking-wide text-sm">
                Folio
              </label>

              <input
                type="text"
                value={folio}
                onChange={(e) => setFolio(e.target.value)}
                className="w-full border rounded-lg p-4 bg-gray-50 text-xl text-gray-800"
                placeholder="Ingrese folio"
              />
            </div>

            <div>
              <label className="block text-gray-600 font-semibold mb-2 uppercase tracking-wide text-sm">
                Fecha Expedición
              </label>

              <div className="border rounded-lg p-4 bg-gray-50 text-xl text-gray-800">
                2026-04-13
              </div>
            </div>

            <div>
              <label className="block text-gray-600 font-semibold mb-2 uppercase tracking-wide text-sm">
                Módulo
              </label>

              <div className="border rounded-lg p-4 bg-gray-50 text-xl text-gray-800">
                ADIPWEB
              </div>
            </div>

          </div>

          <div className="mt-10">
            <button
              onClick={validar}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl text-lg font-bold flex items-center justify-center gap-2"
            >
              <Search />
              VALIDAR
            </button>
          </div>

          {valido === true && (
            <div className="mt-8 bg-green-100 border border-green-300 rounded-2xl px-6 py-5 flex items-center gap-4 justify-center shadow-md">
              <ShieldCheck className="text-green-700" size={38} />

              <div className="text-green-700 text-2xl font-bold">
                Su documento es válido.
              </div>
            </div>
          )}

          {valido === false && (
            <div className="mt-8 bg-red-100 border border-red-300 rounded-2xl px-6 py-5 flex items-center gap-4 justify-center shadow-md">
              <ShieldX className="text-red-700" size={38} />

              <div className="text-red-700 text-2xl font-bold">
                Documento no válido.
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}