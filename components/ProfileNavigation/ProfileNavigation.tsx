'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import css from './ProfileNavigation.module.css';

export default function ProfileNavigation() {
  const pathname = usePathname();

  return (
    <nav className={css.nav}>
      <Link
        href="/profile/own"
        className={`${css.link} ${pathname === '/profile/own' ? css.active : ''}`}
      >
        My Recipes
      </Link>
      <Link
        href="/profile/favorites"
        className={`${css.link} ${pathname === '/profile/favorites' ? css.active : ''}`}
      >
        Saved Recipes
      </Link>
    </nav>
  );
}