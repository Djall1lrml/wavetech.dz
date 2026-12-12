// Place the official WaveTech logo at public/images/logo.png.
// Keep its original aspect ratio: only height is set, width is automatic.
export default function Logo({ height = 40 }: { height?: number }) {
  return <img src="/images/logo.png" alt="WaveTech" style={{ height, width: "auto" }} />;
}
