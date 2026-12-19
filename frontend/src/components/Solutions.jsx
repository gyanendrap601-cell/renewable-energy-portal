
import {
  Sun,
  Wind,
  Leaf,
  Droplets,
  ArrowUpRight,
  Zap,
} from "lucide-react";

const solutions = [
  {
    id: "solar",
    number: "01",
    title: "Solar Energy",
    category: "MOST POPULAR",
    description:
      "Generate clean electricity using rooftop solar panels. Reduce electricity bills and become energy independent.",
    image:
      "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1000",
    icon: Sun,
    color: "bg-amber-100 text-amber-700",
    link: "#solar-advisor",
  },
  {
    id: "wind",
    number: "02",
    title: "Wind Energy",
    description:
      "Harness natural wind power to generate renewable electricity for communities and larger installations.",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1000",
    icon: Wind,
    color: "bg-sky-100 text-sky-700",
    link: "#calculator",
  },
  {
    id: "biogas",
    number: "03",
    title: "Biogas Energy",
    description:
      "Convert organic waste into useful energy. Support waste management while producing a renewable fuel source.",
    image:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=1000",
    icon: Leaf,
    color: "bg-emerald-100 text-emerald-700",
    link: "#calculator",
  },
  {
    id: "hydro",
    number: "04",
    title: "Micro-Hydro Energy",
    description:
      "Use flowing water to produce clean electricity in suitable locations with reliable water resources.",
    image:
      "https://images.unsplash.com/photo-1437482078695-73f5ca6c96e2?w=1000",
    icon: Droplets,
    color: "bg-indigo-100 text-indigo-700",
    link: "#calculator",
  },
];

function SolutionCard({ solution }) {
  const Icon = solution.icon;

  return (
    <article className="group overflow-hidden rounded-3xl border border-gray-200 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-emerald-900/10">
      <div className="relative h-56 overflow-hidden">
        <img
          src={solution.image}
          alt={solution.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />

        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-gray-700">
          {solution.number}
        </span>

        {solution.category && (
          <span className="absolute right-5 top-5 rounded-full bg-emerald-500 px-3 py-1 text-xs font-bold text-white">
            {solution.category}
          </span>
        )}

        <div
          className={`absolute bottom-5 left-5 flex h-12 w-12 items-center justify-center rounded-2xl ${solution.color}`}
        >
          <Icon size={25} />
        </div>
      </div>

      <div className="p-7">
        <h3 className="text-xl font-bold text-[#123524]">
          {solution.title}
        </h3>

        <p className="mt-3 min-h-20 text-sm leading-7 text-gray-600">
          {solution.description}
        </p>

        <a
          href={solution.link}
          className="mt-5 inline-flex items-center gap-2 font-semibold text-emerald-700 transition group-hover:gap-3"
        >
          Explore solution
          <ArrowUpRight size={18} />
        </a>
      </div>
    </article>
  );
}

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="bg-[#f8faf9] px-6 py-24 sm:px-10 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-800">
              <Zap size={16} />
              Clean Energy Solutions
            </div>

            <h2 className="max-w-2xl text-3xl font-bold leading-tight text-[#123524] sm:text-5xl">
              Explore the power of
              <span className="text-emerald-600"> renewable energy.</span>
            </h2>

            <p className="mt-5 max-w-xl leading-7 text-gray-600">
              Discover sustainable energy technologies and find the right
              solution for your home, building or community.
            </p>
          </div>

          <div className="hidden rounded-2xl border border-emerald-100 bg-white p-5 md:block">
            <p className="text-sm text-gray-500">Our focus</p>
            <p className="mt-1 text-2xl font-bold text-emerald-700">
              A Greener Tomorrow
            </p>
          </div>
        </div>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {solutions.map((solution) => (
            <SolutionCard key={solution.id} solution={solution} />
          ))}
        </div>
      </div>
    </section>
  );
}
