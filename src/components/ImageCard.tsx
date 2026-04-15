type Props = {
  src: string;
  legenda: string;
};

export function ImageCard({ src, legenda }: Props) {
  return (
    <div className="image-card">
      <img src={src} alt={legenda} />
      <p>{legenda}</p>
    </div>
  );
}