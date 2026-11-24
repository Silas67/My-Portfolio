export function ProjectCover({id, image, label}: {id: string; image: string; label: string}) {
  return <div className={'project-visual cover-' + id}>
    <img
      className="project-screenshot"
      src={image}
      alt={label + ' website screenshot'}
      loading="lazy"
      decoding="async"
      width={1830}
      height={1000}
    />
  </div>;
}
