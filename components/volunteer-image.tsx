export function VolunteerImage({priority = false}: {priority?: boolean}) {
  return <div className="volunteer-photo">
    {/* Responsive editorial artwork shared by the homepage and volunteering page. */}
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/media/volunteering-community.webp" srcSet="/media/volunteering-community-640.webp 640w, /media/volunteering-community-960.webp 960w, /media/volunteering-community.webp 1536w" sizes="(max-width: 760px) 100vw, 50vw" width={1536} height={1024} loading={priority ? 'eager' : 'lazy'} fetchPriority={priority ? 'high' : 'auto'} decoding="async" alt="Illustrative scene of volunteers setting out materials together"/>
    <span className="volunteer-photo-caption">Small acts. Shared purpose.</span>
  </div>;
}
