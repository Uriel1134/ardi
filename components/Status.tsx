import { STATUS } from '@/lib/site';

export default function Status({ value }: { value: string }) {
  const st = STATUS[value] ?? { cls: 'study', label: value || '—' };
  return (
    <span className={`status status--${st.cls}`}>
      <i />
      {st.label}
    </span>
  );
}
