export const Z_PATH =
  "M450 269L541 223 820 383 820 429 402 673 540 758 730 649 730 581 820 533 820 701 713 758 634 704 629 806 540 857 261 698 261 646 681 407 540 330 353 431 353 501 261 543 261 378 365 322 453 376Z";

/** O "Z" do logo (`public/logo.png`) em vetor, para herdar a cor do contexto. */
export function BrandMark({ className }: { readonly className?: string }) {
  return (
    <svg viewBox="255 215 575 650" fill="currentColor" aria-hidden="true" className={className}>
      <path d={Z_PATH} />
    </svg>
  );
}
