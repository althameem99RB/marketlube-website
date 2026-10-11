# Tailora: the sample names, checked (12 Oct 2026)

Written by the independent review of 12 Oct 2026, as Odanta has `docs/research/dental-2026-10-11/checks.md`. The sample world is in `screens.md` §1 and in `src/components/proposals/pets/data.ts`.

## What the sample prints about people and places

- **The business:** "Sample Pet Care", Nadakkavu, Kozhikode. A name that says it is a sample.
- **Pet parents (37):** a first name and one initial ("Arjun M."), initials avatars, masked phones (`+91 98••• ••214`). No full name, no address, no photo.
- **Staff (7 named):** first names only ("Dr. Anjali", "Dr. Rahul", "Sinan", "Merin", "Joby", "Asha", "Fahad"); the front desk and the shop by role. No registration number, no photo.
- **Pets (56):** a name, a kind and a breed, drawn as geometric avatars. No photo of an animal.
- **No real business, vet, groomer, brand or supplier is named.** Medicines, vaccines and food by kind (`scripts/pets-kit.test.mjs` carries the brand list; "Tricat", part of one maker's product name, left the sample on 12 Oct 2026).

`scripts/pets-kit.test.mjs` keeps the shape: every parent is a first name and an initial with a masked phone, no two share a number or their initials, no two pets share a name, and the protected name never appears.

## Searches run on 12 Oct 2026

| Search | Result |
|---|---|
| "Sample Pet Care" with Kozhikode or Calicut, pet clinic, grooming, boarding | No business of that name. The results were other pet shops and groomers in Kozhikode (none named in our sample) |
| A vet clinic at Nadakkavu, Kozhikode with "Dr. Anjali" or "Dr. Rahul" | No such clinic or vet found. Both are common first names, printed without a surname |

## What this does not cover

- The searches were web searches from one place on one day. Before any paid launch, search again, and search Google Maps for a pet clinic at Nadakkavu.
- A first name with an initial can always match a real person somewhere. The screens say "Sample data" on every screen, sheet and tour frame for that reason.
- The product name's register search (W1: IP India classes 9, 42 and 44, WIPO, the UAE register) is a separate, open item.
