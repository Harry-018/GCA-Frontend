import React, { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";

const AddTranspoModal = ({ isOpen, routeData = null, onClose, onSubmit, isSubmitting = false }) => {
  const [formData, setFormData] = useState({
    city: "",
    location: "",
    distance: "",
    price: "",
  });

  useEffect(() => {
    if (isOpen) {
      setFormData({
        city: routeData?.city || "",
        location: routeData?.location || "",
        distance: routeData?.distance || "",
        price: routeData?.price || "",
      });
    }
  }, [isOpen, routeData]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;
    await onSubmit?.(formData);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 p-4">
      <div className="w-full max-w-md rounded-2xl bg-bone p-5 shadow-lg">
        <h2 className="font-[Poppins] text-[9px] sm:text-base text-parent-green">
          {routeData ? "Edit Route" : "Add Route"}
        </h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-6">
          <div className="flex flex-col gap-1">
            <label className="font-[Poppins] text-[9px] sm:text-xs text-gray-600">
              City:
            </label>

            <select
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
              className="h-10 w-full rounded-lg border border-parent-accent/25 bg-bone font-[Poppins] text-xs sm:text-sm outline-none focus:border-parent-green"
            >
              <option value="" disabled>
                Select city
              </option>

              <option value="Trece Martires City">Trece Martires City</option>

              <option value="Tanza">Tanza</option>
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="font-[Poppins] text-[9px] sm:text-xs text-gray-600">
              Location:
            </label>

            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              required
              className="h-8 w-full rounded-lg border border-parent-accent/25 bg-bone px-2.5 font-[Poppins] text-[9px] sm:text-sm outline-none focus:border-parent-green"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-1">
              <label className="font-[Poppins] text-[9px] sm:text-xs text-gray-600">
                Distance in km:
              </label>

              <input
                type="text"
                name="distance"
                value={formData.distance}
                onChange={handleChange}
                required
                className="h-8 w-full rounded-lg border border-parent-accent/25 bg-bone px-2.5 font-[Poppins] text-[9px] sm:text-sm outline-none focus:border-parent-green"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-[Poppins] text-[9px] sm:text-xs text-gray-600">
                Price:
              </label>

              <input
                type="text"
                name="price"
                value={formData.price}
                onChange={handleChange}
                required
                className="h-8 w-full rounded-lg border border-parent-accent/25 bg-bone px-2.5 font-[Poppins] text-[9px] sm:text-sm outline-none focus:border-parent-green"
              />
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              disabled={isSubmitting}
              className="flex-1 rounded-full border border-parent-accent/25 px-4 py-2 font-[Poppins] text-[9px] sm:text-xs text-gray-600 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-parent-green px-4 py-2 font-[Poppins] text-[9px] sm:text-xs text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isSubmitting && <Loader2 size={12} className="animate-spin" />}
              {isSubmitting
                ? routeData
                  ? "Saving..."
                  : "Adding..."
                : routeData
                  ? "Save"
                  : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddTranspoModal;
