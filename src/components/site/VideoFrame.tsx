type Props = { src: string; poster: string; label: string; ratio?: string };

export default function VideoFrame({ src, poster, label, ratio = "16/9" }: Props) {
  return (
    <figure className="video">
      <video
        controls
        preload="none"
        poster={poster}
        playsInline
        aria-label={label}
        style={{ aspectRatio: ratio }}
      >
        <source src={src} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      <figcaption>{label}</figcaption>
    </figure>
  );
}
