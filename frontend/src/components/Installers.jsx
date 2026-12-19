
const installers = [
  {
    name: "Jas Ecoenergy Solutions INC",
    distance: "3–5 km",
    address:
      "Sankalpa, 2nd Main Road, Thurahalli, Subramanyapura, Bengaluru, Karnataka 560061",
    service: "Rooftop solar installation",
  },
  {
    name: "Spark Square",
    distance: "5–7 km",
    address:
      "Shop No-10/A, Vallaba House, Vasanthapura Main Road, Bengaluru, Karnataka 560061",
    rating: "3.6★ (13 reviews)",
    service: "Solar backup systems and batteries",
  },
  {
    name: "Soura Shakthi Renewable Solutions",
    distance: "9–12 km",
    address:
      "223, 4th Cross Road, Jnananjyothinagar, Balaji Layout, Mallathahalli, Bengaluru, Karnataka 560056",
    phone: "+91 99161 68955",
    service: "Rooftop solar and renewable energy",
  },
  {
    name: "Power Planet",
    distance: "10–12 km",
    address:
      "Nagarabhavi Main Road, 2nd Block, Maruthi Nagar, Bengaluru, Karnataka 560072",
    service: "Residential and commercial rooftop solar",
  },
];

function Installers() {
  return (
    <section id="installers" className="bg-white px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-green-700">
            Local solar network
          </p>

          <h2 className="text-3xl font-bold text-[#123524] md:text-4xl">
            Nearby Solar Installers
          </h2>

          <p className="mt-3 text-gray-500">
            Explore solar service providers near Srinivasapura, Bengaluru.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {installers.map((installer, index) => (
            <div
              key={installer.name}
              className="rounded-2xl border border-gray-200 bg-[#fbfdfb] p-6 transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-green-700">
                    Solar installer {index + 1}
                  </span>

                  <h3 className="mt-2 text-xl font-bold text-[#123524]">
                    {installer.name}
                  </h3>
                </div>

                <span className="shrink-0 rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-800">
                  {installer.distance}
                </span>
              </div>

              <p className="mt-4 text-sm text-gray-600">
                {installer.service}
              </p>

              <p className="mt-2 text-sm text-gray-500">
                📍 {installer.address}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-gray-200 pt-4">
                <div>
                  {installer.rating && (
                    <span className="text-sm font-semibold text-gray-800">
                      {installer.rating}
                    </span>
                  )}

                  {installer.phone && (
                    <a
                      href={`tel:${installer.phone.replace(/\s/g, "")}`}
                      className="text-sm font-semibold text-green-700 hover:underline"
                    >
                      Call: {installer.phone}
                    </a>
                  )}

                  {!installer.rating && !installer.phone && (
                    <span className="text-sm text-gray-500">
                      Rating/contact details unavailable
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-gray-400">
          Distances and business information are indicative details supplied
          for this demonstration. Please verify availability and service
          details directly with the installer.
        </p>
      </div>
    </section>
  );
}

export default Installers;
