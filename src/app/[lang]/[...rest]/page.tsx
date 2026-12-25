import { notFound } from 'next/navigation';

/** Any unknown URL renders the localised not-found page inside the site layout. */
export default function CatchAll() {
  notFound();
}
