"use client";

import { PageTitle } from "@/components/page-title";
import { useSite } from "@/lib/data/site-provider";
import { asset } from "@/lib/format";

export default function GalleryPage() {
  const photos = useSite().data.gallery.filter((photo) => photo.image);
  return (
    <>
      <PageTitle title="গ্যালারি" />
      <div className="wrap section">
        {photos.length === 0 && <p className="empty">এখনো কোনো ছবি নেই।</p>}
        <ul className="gallery">
          {photos.map((photo) => (
            <li key={photo.id}>
              <a href={asset(photo.image)} target="_blank" rel="noreferrer">
                <img src={asset(photo.image)} alt="" loading="lazy" />
                <span>{photo.title}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
