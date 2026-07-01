import { redirect } from 'next/navigation';
import { defaultLocale } from '@/lib/i18n/dictionary';

export default function RootPage() {
  redirect(`/${defaultLocale}`);
}
