"use client";

import Image from "next/image";
import Dropdown, { type DropdownOption } from "@/components/ui/Dropdown";

export type CountryOption = { iso: string; name: string; dial: string };

/**
 * The country-code half of `PhoneInput`: the site's `Dropdown`, searchable,
 * with flags. The closed button shows only flag + code so it stays narrow; the
 * panel hangs from the whole phone row (the row is `relative`), so on a phone
 * the list is as wide as the form rather than a cramped 118px.
 *
 * Flags are SVGs from /public/flags (flag-icons, MIT; LICENSE beside them),
 * not emoji: Windows renders flag emoji as two plain letters. es.svg is the
 * civil flag (no coat of arms): the full version is 81 KB of detail that is an
 * unreadable smudge at 20px. The whole set is ~37 KB.
 */
export default function CountryCodePicker({
  id,
  name,
  value,
  countries,
  onChange,
}: {
  id: string;
  name: string;
  value: string;
  countries: readonly CountryOption[];
  onChange: (iso: string) => void;
}) {
  const options: DropdownOption[] = countries.map((c) => ({
    value: c.iso,
    label: c.name,
    leading: <Flag iso={c.iso} />,
    trailing: `+${c.dial}`,
    keywords: `${c.iso} ${c.dial}`,
  }));
  const selected = countries.find((c) => c.iso === value) ?? countries[0];

  return (
    <Dropdown
      id={id}
      name={name}
      value={selected.iso}
      options={options}
      onChange={onChange}
      searchable
      searchPlaceholder="Search country or code"
      emptyMessage="No match. You can also type the full number with its + code, e.g. +33 6 12 34 56 78."
      ariaLabel={`Country code, ${selected.name} +${selected.dial}`}
      renderValue={() => (
        <>
          <Flag iso={selected.iso} />
          <span className="tabular-nums">+{selected.dial}</span>
        </>
      )}
      rootClassName="shrink-0"
      triggerClassName="h-full w-[118px]"
      panelClassName="left-0 right-0 tab:right-auto tab:w-[360px]"
    />
  );
}

function Flag({ iso }: { iso: string }) {
  return (
    <Image
      src={`/flags/${iso.toLowerCase()}.svg`}
      alt=""
      width={20}
      height={15}
      unoptimized
      // Eager, not the default lazy: inside the scrolling list lazy-loading
      // left blank boxes for a beat after the panel opened.
      loading="eager"
      className="h-[15px] w-5 shrink-0 rounded-[2px] object-cover ring-1 ring-[var(--color-ink)]/10"
    />
  );
}
