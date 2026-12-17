import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

// Fond vidéo plein écran.
// Le fichier est monté en boucle sans couture (la fin est fondue dans le début
// directement dans la vidéo), donc un simple attribut `loop` suffit : plus de
// double lecteur, plus de saut ni d'écran noir au raccord.
// L'image `poster` (= première image de la vidéo) s'affiche pendant le chargement.

const POSTER = "/videos/desert-loop-poster.jpg";

const isSafari = () =>
  typeof navigator !== "undefined" && /^((?!chrome|android).)*safari/i.test(navigator.userAgent);

const isSmallScreen = () =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 768px)").matches;

const style = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100vw",
  height: "100vh",
  objectFit: "cover",
  zIndex: -1,
  // Fond identique à l'image poster tant que rien n'est chargé
  background: `#c8733a url(${POSTER}) center / cover no-repeat`,
};

export default function BackgroundVideo() {
  const prefersReducedMotion = usePrefersReducedMotion();

  // Animations réduites : image fixe uniquement
  if (prefersReducedMotion) {
    return <div aria-hidden="true" style={style} />;
  }

  const small = isSmallScreen();

  return (
    <video
      aria-hidden="true"
      autoPlay
      loop
      muted
      playsInline
      preload="auto"
      poster={POSTER}
      style={style}
    >
      {small ? (
        <source src="/videos/desert-loop-720.mp4" type="video/mp4" />
      ) : (
        <>
          {!isSafari() && <source src="/videos/desert-loop-1080.webm" type="video/webm" />}
          <source src="/videos/desert-loop-1080.mp4" type="video/mp4" />
        </>
      )}
    </video>
  );
}
