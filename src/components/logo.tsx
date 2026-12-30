import Link from 'next/link';

// butov.dev mark: [b] in JetBrains Mono ExtraBold, outlined. Source files live in public/brand.
const MARK_PATH =
  'M15.5 18.839H28.855V25.516H22.177V74.484H28.855V81.161H15.5ZM84.5 18.839H71.145V25.516H77.823V74.484H71.145V81.161H84.5ZM53.172 70.589Q49.388 70.589 47.218 68.363Q45.604 66.749 45.215 64.19H45.048V70.032H36.979V29.411H45.326V37.758L45.048 45.27H45.215Q45.604 42.71 47.218 41.041Q49.388 38.871 53.172 38.871Q57.79 38.871 60.573 42.126Q63.355 45.381 63.355 50.835V58.625Q63.355 64.134 60.573 67.361Q57.79 70.589 53.172 70.589ZM50.167 63.355Q52.504 63.355 53.756 62.047Q55.008 60.74 55.008 58.347V51.113Q55.008 48.72 53.756 47.413Q52.504 46.105 50.167 46.105Q47.885 46.105 46.606 47.413Q45.326 48.72 45.326 51.113V58.347Q45.326 60.74 46.606 62.047Q47.885 63.355 50.167 63.355Z';

export default function Logo() {
  return (
    <Link href="/" className="site-logo" aria-label="butov.dev home">
      <svg width="28" height="28" viewBox="0 0 100 100" aria-hidden="true">
        <rect width="100" height="100" rx="22.5" className="site-logo-tile" />
        <path d={MARK_PATH} className="site-logo-mark" />
      </svg>
      <span className="font-mono text-[15px] font-semibold tracking-tight">
        butov.dev
      </span>
    </Link>
  );
}
