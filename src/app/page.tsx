import { siteConfig } from "@/config/site";
import { weddingPackages } from "@/data/packages";
import { getPricingLabel } from "@/lib/pricing";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#faf7f2] px-6 py-16 text-[#302b26]">
      <div className="mx-auto max-w-6xl">
        {siteConfig.isDemo && <p className="mb-6 text-center text-xs uppercase tracking-widest">Concept Website - demonstration only</p>}

        <header className="mb-16 text-center">
          <p className="mb-4 text-sm uppercase tracking-widest">Wedding planning & organizing</p>

          <h1 className="font-serif text-4xl md:text-6xl">{siteConfig.name}</h1>

          <p className="mt-4 text-lg">{siteConfig.tagline}</p>
        </header>

        <section aria-labelledby="packages-heading">
          <h2 id="packages-heading" className="mb-8 font-serif text-3xl">
            Our wedding packages
          </h2>

          <div className="grid gap-6 md:grid-cols-3">
            {weddingPackages.length === 0 ? (
              <div className="rounded-xl border p-8 text-center">
                <h3 className="font-serif text-2xl">Every wedding is unique.</h3>

                <p className="mt-3 text-sm">Our wedding packages are tailored to your needs.</p>
              </div>
            ) : (
              <div className="grid gap-6 md:grid-cols-3">
                {weddingPackages.map((item) => (
                  <article key={item.id} className="rounded-xl border border-[#ded6ca] bg-white p-6">
                    {item.featured && <p className="mb-3 text-xs uppercase tracking-wide">Featured package</p>}

                    <h3 className="font-serif text-2xl">{item.name}</h3>

                    <p className="mt-3 text-sm text-[#625a50]">{item.description}</p>

                    <p className="my-5 text-xl font-semibold">{getPricingLabel(item.pricing)}</p>

                    <p className="text-sm">Up to {item.guestCapacity} guests</p>

                    <p className="mt-1 text-sm">{item.durationHours} hours</p>

                    <ul className="mt-6 list-disc space-y-2 pl-5 text-sm">
                      {item.features.map((feature) => (
                        <li key={feature}>{feature}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}
