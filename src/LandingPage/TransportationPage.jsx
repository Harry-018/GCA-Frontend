import { useEffect, useState } from "react";
import { Banknote, Bus, MapPinned, Route } from "lucide-react";

import TransportationBanner from "../Components/LandingpageComponents/Transportation/TransportationBanner";
import TransportationCard from "../Components/LandingpageComponents/Transportation/TransportationCard";
import LoginHeader from "../Components/LoginHeader";
import HomeSidebar from "../Components/HomeSidebar";
import Footer from "../Components/Footer";
import { TransportationContentSkeleton } from "../Components/LandingpageComponents/LandingPageSkeletons.jsx";
import LandingPageHeader from "../Components/LandingpageComponents/LandingPageHeader.jsx";

import { getTransportation } from "../requests/transporationRequests.js";
import BackToTopButton from "../Components/BackToTopButton.jsx";
import { formatCurrency, formatDistanceKm } from "../lib/formatters.js";
import Seo from "../Components/Seo.jsx";

const PAGE_TITLE = "TRANSPORTATION";

const TransportationPage = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [transpoData, setTranspoData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    const loadTransportation = async () => {
      try {
        setLoading(true);

        const response = await getTransportation();

        if (!cancelled) {
          setTranspoData(Array.isArray(response.r) ? response.r : []);
        }
      } catch (error) {
        console.error("Failed to load transportation:", error);

        if (!cancelled) {
          setTranspoData([]);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadTransportation();

    return () => {
      cancelled = true;
    };
  }, []);

  // Group transportation locations by city.
  const zones = transpoData.reduce((acc, cityGroup) => {
    const city = cityGroup.city;

    if (!acc[city]) {
      acc[city] = [];
    }

    acc[city].push(
      ...(Array.isArray(cityGroup.locations) ? cityGroup.locations : []),
    );

    return acc;
  }, {});

  // Preserve the previous city order, then include any additional cities.
  const preferredZoneOrder = ["Trece Martires City", "Tanza"];

  const zoneOrder = [
    ...preferredZoneOrder.filter((zone) => zones[zone]),
    ...Object.keys(zones).filter((zone) => !preferredZoneOrder.includes(zone)),
  ];

  const allLocations = transpoData.flatMap((cityGroup) =>
    Array.isArray(cityGroup.locations) ? cityGroup.locations : [],
  );

  const prices = allLocations
    .map((item) => Number(item.price))
    .filter((price) => Number.isFinite(price) && price >= 0);

  const distances = allLocations
    .map((item) => parseFloat(item.distance))
    .filter((distance) => Number.isFinite(distance) && distance >= 0);

  const feeRange =
    prices.length > 0
      ? prices.every((price) => price === prices[0])
        ? formatCurrency(prices[0])
        : `${formatCurrency(Math.min(...prices))} – ${formatCurrency(Math.max(...prices))}`
      : "Not available";

  const maxDistance =
    distances.length > 0
      ? formatDistanceKm(Math.max(...distances))
      : "Not available";

  const STATS = [
    {
      label: "Routes Available",
      value: String(allLocations.length),
      icon: Route,
    },
    {
      label: "Fee Range",
      value: feeRange,
      icon: Banknote,
    },
    {
      label: "Max Distance",
      value: maxDistance,
      icon: MapPinned,
    },
  ];

  return (
    <div className="flex min-h-dvh w-full flex-col">
      <Seo
        title="Transportation"
        description="Learn about the school bus routes, service areas, and transportation fees offered by Grace Christian Academy in Trece Martires, Cavite."
        image="/image/sb.webp"
        path="/transport"
      />

      <LoginHeader onMenuToggle={() => setSidebarOpen(true)} />

      <HomeSidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="flex w-full flex-1 flex-col overflow-x-hidden">
        <div className="flex w-full flex-1 flex-col bg-egg px-3 pt-6 pb-10 font-[Poppins] text-egg-dark sm:px-5 sm:pt-8 sm:pb-12 lg:px-6 lg:pt-10 lg:pb-14">
          <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 sm:gap-10">
            <div className="flex w-full flex-col gap-6 sm:gap-8 lg:gap-10">
              <LandingPageHeader title={PAGE_TITLE} />

              <TransportationBanner />
            </div>

            <section className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {STATS.map(({ label, value, icon: Icon }) => (
                <div
                  key={label}
                  className="relative flex items-center gap-4 overflow-hidden rounded-2xl bg-linear-to-br from-forest-green via-parent-green to-parent-accent p-4 shadow-[0_6px_16px_rgba(19,50,21,0.2)] sm:p-5"
                >
                  <div className="pointer-events-none absolute -right-6 -top-8 h-20 w-20 rounded-full bg-parent-mint/20 blur-2xl" />
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-linear-to-r from-parent-mint via-lime-green to-transparent" />

                  <div className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-bone/10 text-parent-mint ring-1 ring-bone/15 sm:h-12 sm:w-12">
                    <Icon
                      className="h-5 w-5 sm:h-6 sm:w-6"
                      strokeWidth={1.5}
                    />
                  </div>

                  <div className="relative flex min-w-0 flex-col">
                    <p className="font-[PoppinsBold] text-sm text-white sm:text-base lg:text-lg">
                      {value}
                    </p>
                    <p className="text-sm text-white">{label}</p>
                  </div>
                </div>
              ))}
            </section>

            <section className="flex flex-col gap-y-8">
              <div className="flex items-center gap-3">
                <Bus className="h-5 w-5 text-lime-green" />

                <h2 className="font-[PoppinsBold] uppercase text-xl text-parent-green">
                  Locations Available
                </h2>
              </div>

              {loading ? (
                <TransportationContentSkeleton />
              ) : allLocations.length === 0 ? (
                <p className="py-6 text-center text-sm text-ashlight">
                  No transportation routes found.
                </p>
              ) : (
                zoneOrder.map((zone) => (
                  <div key={zone} className="flex flex-col gap-y-4">
                    <div className="flex items-center gap-2">
                      <span className="font-[PoppinsBold] text-sm uppercase tracking-wider text-ashlight">
                        {zone}
                      </span>

                      <span className="rounded-full bg-swamp-green/15 px-2.5 py-0.5 text-xs font-[PoppinsBold] text-swamp-green">
                        {zones[zone].length}
                      </span>

                      <span className="h-px flex-1 bg-bone/60" />
                    </div>

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-4">
                      {zones[zone].map((transpo) => (
                        <TransportationCard
                          key={transpo.transportation_id}
                          location={transpo.location}
                          distance={transpo.distance}
                          price={transpo.price}
                        />
                      ))}
                    </div>
                  </div>
                ))
              )}
            </section>
          </div>
        </div>
      </div>

      <Footer />
      <BackToTopButton />
    </div>
  );
};

export default TransportationPage;
