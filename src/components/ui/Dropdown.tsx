"use client";

import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Search } from "lucide-react";

export type DropdownOption = {
  value: string;
  label: string;
  /** Shown before the label, e.g. a flag. */
  leading?: ReactNode;
  /** Shown muted at the right, e.g. a dialling code. */
  trailing?: string;
  /** Extra text the search matches against (codes, abbreviations). */
  keywords?: string;
};

/**
 * The site's dropdown. Replaces native `<select>` everywhere on the enquiry
 * form, because the open list of a native select is drawn by the operating
 * system: on Windows a square grey box with a system-blue highlight, in the
 * system font, which looked nothing like the form around it. This one opens a
 * panel in the site's own surface, border, radius, type and brand colour.
 *
 * Accessibility follows the ARIA collapsible-listbox pattern. The trigger is a
 * real `<button>` with `aria-haspopup="listbox"`; while open, focus sits in
 * the search box (searchable) or on the listbox itself, and the highlighted
 * row is announced through `aria-activedescendant`. Keyboard: ↑/↓ open and
 * move, Home/End jump, Enter/Space pick, Escape closes and returns focus to
 * the trigger, Tab closes and moves on, and typing a letter jumps to the next
 * matching option (non-searchable lists).
 *
 * The value is submitted through a hidden input, so the form's `FormData`
 * contract is exactly what the native select produced. Works controlled
 * (`value` + `onChange`) or uncontrolled (`defaultValue`).
 */
export default function Dropdown({
  id,
  name,
  value: controlledValue,
  defaultValue = "",
  options,
  placeholder,
  onChange,
  searchable = false,
  searchPlaceholder = "Search",
  emptyMessage = "No matches.",
  invalid = false,
  ariaLabel,
  ariaLabelledBy,
  ariaDescribedBy,
  renderValue,
  triggerClassName = "",
  rootClassName = "relative",
  panelClassName = "left-0 right-0",
}: {
  id: string;
  name: string;
  value?: string;
  defaultValue?: string;
  options: readonly DropdownOption[];
  /** Shown when nothing is chosen, and offered as the first row so a choice can be cleared. */
  placeholder?: string;
  onChange?: (value: string) => void;
  searchable?: boolean;
  searchPlaceholder?: string;
  emptyMessage?: string;
  invalid?: boolean;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  ariaDescribedBy?: string;
  /** Custom trigger content for the selected option (the phone row shows flag + code only). */
  renderValue?: (option: DropdownOption) => ReactNode;
  triggerClassName?: string;
  /** The positioned ancestor the panel hangs from. Pass "" to anchor to an outer `relative` row. */
  rootClassName?: string;
  panelClassName?: string;
}) {
  const [innerValue, setInnerValue] = useState(defaultValue);
  const value = controlledValue ?? innerValue;

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const listId = useId();

  // The placeholder is a real, selectable row: these fields are optional, and
  // a native select let you go back to "Choose a level". So does this.
  const allOptions = useMemo<DropdownOption[]>(
    () => (placeholder ? [{ value: "", label: placeholder }, ...options] : [...options]),
    [options, placeholder],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase().replace(/^\+/, "");
    if (!q) return allOptions;
    return allOptions.filter(
      (o) =>
        o.value !== "" &&
        (o.label.toLowerCase().includes(q) || (o.keywords ?? "").toLowerCase().split(" ").some((k) => k.startsWith(q))),
    );
  }, [allOptions, query]);

  const selected = allOptions.find((o) => o.value === value);
  const hasValue = !!selected && selected.value !== "";

  function openList() {
    setQuery("");
    setActive(Math.max(0, allOptions.findIndex((o) => o.value === value)));
    setOpen(true);
  }

  function close(returnFocus: boolean) {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }

  function choose(next: string) {
    if (controlledValue === undefined) setInnerValue(next);
    if (next !== value) onChange?.(next);
    close(true);
  }

  useEffect(() => {
    if (!open) return;
    (searchable ? searchRef.current : listRef.current)?.focus({ preventScroll: true });
    listRef.current?.querySelector<HTMLElement>('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [open, searchable]);

  useEffect(() => {
    if (!open) return;
    listRef.current?.querySelector<HTMLElement>(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active, open]);

  // A click or tap anywhere else closes the panel, without pulling focus back.
  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  function onListKeyDown(e: KeyboardEvent<HTMLElement>) {
    const last = filtered.length - 1;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setActive((i) => Math.min(last, i + 1));
        return;
      case "ArrowUp":
        e.preventDefault();
        setActive((i) => Math.max(0, i - 1));
        return;
      case "Home":
        e.preventDefault();
        setActive(0);
        return;
      case "End":
        e.preventDefault();
        setActive(Math.max(0, last));
        return;
      case "Enter":
        // Never let Enter inside the panel submit the enquiry form.
        e.preventDefault();
        if (filtered[active]) choose(filtered[active].value);
        return;
      case " ":
        if (searchable) return; // a space is part of a search like "new zealand"
        e.preventDefault();
        if (filtered[active]) choose(filtered[active].value);
        return;
      case "Escape":
        e.preventDefault();
        close(true);
        return;
      case "Tab":
        setOpen(false);
        return;
    }
    // Typeahead for short lists: a letter jumps to the next option starting with it.
    if (!searchable && e.key.length === 1 && /\S/.test(e.key)) {
      const letter = e.key.toLowerCase();
      const order = [...filtered.keys()].map((k) => (active + 1 + k) % filtered.length);
      const hit = order.find((i) => filtered[i].value !== "" && filtered[i].label.toLowerCase().startsWith(letter));
      if (hit !== undefined) setActive(hit);
    }
  }

  const activeId = filtered[active] ? `${listId}-${active}` : undefined;

  return (
    <div ref={rootRef} className={rootClassName}>
      <input type="hidden" name={name} value={value} />

      <button
        ref={buttonRef}
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listId : undefined}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabelledBy}
        aria-describedby={ariaDescribedBy}
        onClick={() => (open ? close(false) : openList())}
        onKeyDown={(e) => {
          if (!open && (e.key === "ArrowDown" || e.key === "ArrowUp")) {
            e.preventDefault();
            openList();
          }
        }}
        className={`flex w-full items-center gap-2 rounded-[var(--radius-card-sm)] border bg-[var(--color-surface)] py-3 pr-3 pl-4 text-left font-body text-[16px] transition-colors duration-[var(--dur-fast)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-brand)] ${
          invalid
            ? "border-[var(--color-danger)]"
            : open
              ? "border-[var(--color-brand)]"
              : "border-[var(--color-border)] hover:border-[var(--color-ink-muted)]/40"
        } ${triggerClassName}`}
      >
        <span
          id={`${id}-value`}
          className={`flex min-w-0 flex-1 items-center gap-2 truncate ${
            hasValue ? "text-[var(--color-ink)]" : "text-[var(--color-ink-muted)]"
          }`}
        >
          {selected && renderValue ? renderValue(selected) : (selected?.label ?? placeholder)}
        </span>
        <ChevronDown
          aria-hidden="true"
          strokeWidth={2}
          className={`h-4 w-4 shrink-0 text-[var(--color-ink-muted)] transition-transform duration-[var(--dur-fast)] ${
            open ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={`absolute top-full z-30 mt-2 overflow-hidden rounded-[var(--radius-card-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] shadow-[0_1px_3px_rgba(3,1,13,0.04),0_16px_40px_-12px_rgba(3,1,13,0.18)] ${panelClassName}`}
          >
            {searchable && (
              <div className="relative border-b border-[var(--color-border)]">
                <Search
                  aria-hidden="true"
                  strokeWidth={2}
                  className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--color-ink-muted)]"
                />
                {/* 16px like every other control: iOS zooms the page on focus below it. */}
                <input
                  ref={searchRef}
                  type="text"
                  role="combobox"
                  aria-label={searchPlaceholder}
                  aria-expanded="true"
                  aria-controls={listId}
                  aria-autocomplete="list"
                  aria-activedescendant={activeId}
                  autoComplete="off"
                  spellCheck={false}
                  placeholder={searchPlaceholder}
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setActive(0);
                  }}
                  onKeyDown={onListKeyDown}
                  className="w-full bg-transparent py-3 pr-4 pl-11 font-body text-[16px] text-[var(--color-ink)] placeholder:text-[var(--color-ink-muted)] focus:outline-none"
                />
              </div>
            )}

            <ul
              ref={listRef}
              id={listId}
              role="listbox"
              tabIndex={searchable ? undefined : -1}
              aria-label={ariaLabel}
              aria-labelledby={ariaLabel ? undefined : ariaLabelledBy?.split(" ")[0]}
              aria-activedescendant={searchable ? undefined : activeId}
              onKeyDown={searchable ? undefined : onListKeyDown}
              className="max-h-[272px] overflow-y-auto overscroll-contain p-1.5 focus:outline-none"
            >
              {filtered.map((o, i) => {
                const isSelected = o.value === value;
                const isPlaceholder = o.value === "";
                return (
                  <li
                    key={o.value || "__placeholder"}
                    id={`${listId}-${i}`}
                    data-index={i}
                    role="option"
                    aria-selected={isSelected}
                    // Keep focus where it is; the click still lands.
                    onMouseDown={(e) => e.preventDefault()}
                    onMouseMove={() => setActive(i)}
                    onClick={() => choose(o.value)}
                    className={`flex cursor-pointer items-center gap-3 rounded-[6px] px-3 py-2.5 font-body text-[15px] leading-[1.35] ${
                      i === active ? "bg-[var(--color-surface-alt)]" : ""
                    }`}
                  >
                    {o.leading}
                    <span
                      className={`min-w-0 flex-1 ${
                        isSelected && !isPlaceholder
                          ? "font-semibold text-[var(--color-brand)]"
                          : isPlaceholder
                            ? "font-medium text-[var(--color-ink-muted)]"
                            : "font-medium text-[var(--color-ink)]"
                      }`}
                    >
                      {o.label}
                    </span>
                    {o.trailing && (
                      <span className="font-medium tabular-nums text-[var(--color-ink-muted)]">{o.trailing}</span>
                    )}
                    <Check
                      aria-hidden="true"
                      strokeWidth={2.5}
                      className={`h-4 w-4 shrink-0 text-[var(--color-brand)] ${
                        isSelected && !isPlaceholder ? "" : "invisible"
                      }`}
                    />
                  </li>
                );
              })}

              {filtered.length === 0 && (
                <li className="px-3 py-4 font-body text-[14px] leading-[1.5] font-medium text-[var(--color-ink-muted)]">
                  {emptyMessage}
                </li>
              )}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
