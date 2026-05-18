import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { FiUpload, FiX, FiImage } from 'react-icons/fi';
import clsx from 'clsx';
import { api } from '../../../lib/api';

const LISTING_TYPES = [
  { value: 'APARTMENT', label: 'Apartment' },
  { value: 'HOUSE', label: 'House' },
  { value: 'VILLA', label: 'Villa' },
  { value: 'CABIN', label: 'Cabin' },
] as const;

type ListingType = (typeof LISTING_TYPES)[number]['value'];

interface CreatedListing {
  id: string;
  title: string;
}

export default function CreateListingPage() {
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);
  const [formError, setFormError] = useState('');
  const [photos, setPhotos] = useState<File[]>([]);
  const [previews, setPreviews] = useState<string[]>([]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [pricePerNight, setPricePerNight] = useState('');
  const [guests, setGuests] = useState('2');
  const [type, setType] = useState<ListingType>('APARTMENT');
  const [amenitiesText, setAmenitiesText] = useState('WiFi, Kitchen, AC');

  function validate(): string | null {
    if (title.trim().length < 5) return 'Title must be at least 5 characters.';
    if (description.trim().length < 10) return 'Description must be at least 10 characters.';
    if (!location.trim()) return 'Location is required.';
    const price = Number(pricePerNight);
    if (!Number.isFinite(price) || price <= 0) return 'Enter a valid price per night.';
    const guestNum = Number(guests);
    if (!Number.isInteger(guestNum) || guestNum < 1) return 'Guests must be at least 1.';
    const amenities = amenitiesText.split(',').map((a) => a.trim()).filter(Boolean);
    if (amenities.length === 0) return 'Add at least one amenity (comma-separated).';
    return null;
  }

  function handlePhotoSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    const combined = [...photos, ...files].slice(0, 5);
    setPhotos(combined);
    previews.forEach((url) => URL.revokeObjectURL(url));
    setPreviews(combined.map((f) => URL.createObjectURL(f)));
    e.target.value = '';
  }

  function removePhoto(index: number) {
    URL.revokeObjectURL(previews[index]);
    const nextPhotos = photos.filter((_, i) => i !== index);
    const nextPreviews = previews.filter((_, i) => i !== index);
    setPhotos(nextPhotos);
    setPreviews(nextPreviews);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError('');
    const err = validate();
    if (err) {
      setFormError(err);
      return;
    }

    const amenities = amenitiesText.split(',').map((a) => a.trim().toLowerCase()).filter(Boolean);

    setLoading(true);
    try {
      const created = await api.post<CreatedListing>('/listings', {
        title: title.trim(),
        description: description.trim(),
        location: location.trim(),
        pricePerNight: Number(pricePerNight),
        guests: Number(guests),
        type,
        amenities,
      });

      if (photos.length > 0) {
        const formData = new FormData();
        photos.forEach((file) => formData.append('photos', file));
        try {
          await api.upload(`/listings/${created.id}/photos`, formData);
        } catch (uploadErr) {
          toast(
            uploadErr instanceof Error
              ? `Listing created, but photos failed: ${uploadErr.message}`
              : 'Listing created, but photo upload failed. Check Cloudinary settings.',
            { icon: '⚠️', duration: 5000 }
          );
          navigate(`/listings/${created.id}`);
          return;
        }
      }

      toast.success('Listing submitted! An admin will review it before it goes public.');
      navigate(`/listings/${created.id}`);
    } catch (submitErr) {
      setFormError(submitErr instanceof Error ? submitErr.message : 'Failed to create listing.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-[#111111] dark:text-[#e8e8ea]">Add a new listing</h1>
        <p className="text-[#777777] dark:text-[#9090a0] text-sm mt-1">
          Share your space with guests. Only hosts can publish listings.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="card-base p-8 space-y-6" noValidate>
        {formError && (
          <div className="p-3 rounded-xl bg-red-50 dark:bg-red-900/20 border border-error/30 text-error text-sm" role="alert">
            {formError}
          </div>
        )}

        <div>
          <label className="block text-sm font-semibold mb-1.5">Title <span className="text-error">*</span></label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="input-base"
            placeholder="Cozy apartment in city center"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5">Description <span className="text-error">*</span></label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="input-base min-h-[120px] resize-y"
            placeholder="Describe your space, neighborhood, and what makes it special..."
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5">Location <span className="text-error">*</span></label>
            <input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="input-base"
              placeholder="Lagos, Nigeria"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">Price per night (USD) <span className="text-error">*</span></label>
            <input
              type="number"
              min="1"
              step="0.01"
              value={pricePerNight}
              onChange={(e) => setPricePerNight(e.target.value)}
              className="input-base"
              placeholder="120"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold mb-1.5">Max guests <span className="text-error">*</span></label>
            <input
              type="number"
              min="1"
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              className="input-base"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1.5">Property type <span className="text-error">*</span></label>
            <select value={type} onChange={(e) => setType(e.target.value as ListingType)} className="input-base">
              {LISTING_TYPES.map((t) => (
                <option key={t.value} value={t.value}>{t.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1.5">Amenities <span className="text-error">*</span></label>
          <input
            value={amenitiesText}
            onChange={(e) => setAmenitiesText(e.target.value)}
            className="input-base"
            placeholder="WiFi, Pool, Kitchen, Parking"
          />
          <p className="text-xs text-[#888888] mt-1">Separate with commas</p>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2">Photos (up to 5)</label>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handlePhotoSelect}
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={photos.length >= 5}
            className={clsx(
              'w-full border-2 border-dashed rounded-xl py-8 flex flex-col items-center gap-2 transition-colors',
              photos.length >= 5
                ? 'border-[#e8e8e8] text-[#aaaaaa] cursor-not-allowed'
                : 'border-brand/40 text-brand hover:bg-brand/5'
            )}
          >
            <FiUpload className="text-2xl" />
            <span className="text-sm font-medium">
              {photos.length >= 5 ? 'Maximum 5 photos' : 'Click to upload photos'}
            </span>
          </button>

          {previews.length > 0 && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
              {previews.map((src, i) => (
                <div key={src} className="relative aspect-[4/3] rounded-xl overflow-hidden group">
                  <img src={src} alt="" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removePhoto(i)}
                    className="absolute top-2 right-2 p-1.5 bg-black/60 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Remove photo"
                  >
                    <FiX />
                  </button>
                </div>
              ))}
            </div>
          )}
          {photos.length === 0 && (
            <p className="text-xs text-[#888888] mt-2 flex items-center gap-1">
              <FiImage /> Photos are optional but recommended. Requires Cloudinary on the server.
            </p>
          )}
        </div>

        <div className="flex gap-3 pt-2">
          <button type="button" onClick={() => navigate(-1)} className="flex-1 py-3 rounded-xl border border-[#e8e8e8] dark:border-dark-border font-semibold text-sm hover:bg-[#f5f5f5] dark:hover:bg-dark-alt transition-colors">
            Cancel
          </button>
          <button type="submit" disabled={loading} className="btn-primary flex-[2] disabled:opacity-60">
            {loading ? 'Publishing...' : 'Publish listing'}
          </button>
        </div>
      </form>
    </div>
  );
}
