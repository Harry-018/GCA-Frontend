import React, { useEffect, useState } from "react";
import Header from "../../Components/AdminComponents/Website Management/Header.jsx";
import TranspoRouteCard from "../../Components/AdminComponents/Website Management/Transportation/TranspoRouteCard.jsx";
import AddTranspoModal from "../../Components/AdminComponents/Website Management/Transportation/AddTranspoModal.jsx";
import RemoveModal from "../../Components/AdminComponents/Website Management/RemoveModal.jsx";
import AdminPageSkeleton from "../../Components/AdminPageSkeleton.jsx";

import {
  getTransportation,
  addTransportation,
  editTransportation,
  deleteTransportation,
} from "../../requests/transporationRequests.js";

const Transpo = () => {
  const [routes, setRoutes] = useState([]);
  const [addOpen, setAddOpen] = useState(false);
  const [editingRoute, setEditingRoute] = useState(null);
  const [removingRoute, setRemovingRoute] = useState(null);
  const [loading, setLoading] = useState(false);
  const [savingRoute, setSavingRoute] = useState(false);
  const [removingRouteLoading, setRemovingRouteLoading] = useState(false);

  const loadTransportation = async () => {
    try {
      setLoading(true);

      const data = await getTransportation();

      setRoutes(data.r || []);
    } catch (error) {
      console.error("Failed to load transportation:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      if (mounted) await loadTransportation();
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const handleAddSubmit = async (formData) => {
    if (savingRoute) return;

    try {
      setSavingRoute(true);

      await addTransportation({
        location: formData.location,
        distance: formData.distance,
        price: formData.price,
        city: formData.city,
      });

      await loadTransportation();

      setAddOpen(false);
    } catch (error) {
      console.error("Failed to add transportation:", error);
    } finally {
      setSavingRoute(false);
    }
  };

  const handleEditOpen = (route, city) => {
    setEditingRoute({
      ...route,
      city,
    });

    setAddOpen(true);
  };

  const handleEditSubmit = async (formData) => {
    if (savingRoute) return;

    try {
      setSavingRoute(true);

      await editTransportation(editingRoute.transportation_id, {
        location: formData.location,
        distance: formData.distance,
        price: formData.price,
        city: editingRoute.city,
      });

      await loadTransportation();

      setAddOpen(false);
      setEditingRoute(null);
    } catch (error) {
      console.error("Failed to edit transportation:", error);
    } finally {
      setSavingRoute(false);
    }
  };

  const handleRemoveOpen = (route) => {
    setRemovingRoute(route);
  };

  const handleRemoveConfirm = async () => {
    if (removingRouteLoading) return;

    try {
      setRemovingRouteLoading(true);

      await deleteTransportation(removingRoute.transportation_id);

      await loadTransportation();

      setRemovingRoute(null);
    } catch (error) {
      console.error("Failed to remove transportation:", error);
    } finally {
      setRemovingRouteLoading(false);
    }
  };

  const handleSubmit = async (formData) => {
    if (editingRoute) {
      await handleEditSubmit(formData);
    } else {
      await handleAddSubmit(formData);
    }
  };

  return (
    <div className="flex min-h-0 flex-1 cursor-default flex-col gap-4 overflow-hidden font-[Poppins]">
      <Header activeTab="transportation" />

      <div className="no-scrollbar flex min-h-0 w-full flex-1 flex-col gap-5 overflow-y-auto pb-6">
        <section className="relative w-full rounded-2xl">
          <div className="flex flex-col gap-4 py-3">
            <div className="flex flex-col gap-4 rounded-2xl bg-bone p-4 shadow-sm ring-1 ring-parent-accent/10 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <span className="font-[PoppinsBold] text-xs uppercase tracking-[0.25em] text-lime-dark sm:text-sm sm:tracking-[0.35em]">
                  Transportation
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setEditingRoute(null);
                    setAddOpen(true);
                  }}
                  className="shrink-0 rounded-xl bg-parent-green px-4 py-2 text-xs font-[PoppinsBold] text-white transition hover:bg-parent-accent"
                >
                  + Add route
                </button>
              </div>

              <div>
                <h2 className="wrap-break-word font-[SuperJoyful] text-2xl leading-[1.05] text-parent-green sm:text-4xl lg:text-5xl">
                  School Service Routes
                </h2>
                <p className="mt-3 max-w-2xl font-[Poppins] text-xs leading-relaxed text-parent-green/80 sm:text-base">
                  Manage pickup locations, distances, and transportation fees displayed on the landing page.
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-8 sm:mt-8">
              {loading && routes.length === 0 ? (
                <AdminPageSkeleton variant="transportation" />
              ) : routes.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-parent-accent/25 bg-bone px-4 py-10 text-center text-sm text-parent-green/60">
                  No transportation routes found.
                </div>
              ) : (
                routes.map((cityGroup) => (
                  <div key={cityGroup.city} className="flex flex-col gap-4">
                    <div className="flex items-center gap-3">
                      <h3 className="font-[PoppinsBold] text-sm uppercase tracking-wider text-parent-green sm:text-base">
                        {cityGroup.city}
                      </h3>
                      <span className="rounded-full bg-parent-pale px-2.5 py-0.5 text-xs font-[PoppinsBold] text-parent-green">
                        {cityGroup.locations.length}
                      </span>
                      <span className="h-px flex-1 bg-parent-accent/20" />
                    </div>

                    <div className="grid grid-cols-1 content-start gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                      {cityGroup.locations.map((route) => (
                        <TranspoRouteCard
                          key={route.transportation_id}
                          location={route.location}
                          distance={route.distance}
                          price={route.price}
                          onEdit={() => handleEditOpen(route, cityGroup.city)}
                          onRemove={() => handleRemoveOpen(route)}
                        />
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </section>
      </div>

      <AddTranspoModal
        isOpen={addOpen}
        routeData={editingRoute}
        onClose={() => {
          setAddOpen(false);
          setEditingRoute(null);
        }}
        onSubmit={handleSubmit}
        isSubmitting={savingRoute}
      />

      <RemoveModal
        isOpen={removingRoute !== null}
        title="Remove Route"
        itemName={removingRoute?.location}
        onClose={() => setRemovingRoute(null)}
        onRemove={handleRemoveConfirm}
        deleting={removingRouteLoading}
      />
    </div>
  );
};

export default Transpo;
