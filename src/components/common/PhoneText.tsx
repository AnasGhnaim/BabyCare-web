import { formatPhone } from '@/lib/phone'

/** Phone number that keeps its left-to-right order on Arabic pages. */
export const PhoneText = ({ phone }: { phone: string }) => (
  <bdi dir="ltr" className="whitespace-nowrap">
    {formatPhone(phone)}
  </bdi>
)
