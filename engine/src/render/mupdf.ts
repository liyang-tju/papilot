import { Shade } from "mupdf";

// MuPDF's drawing callback borrows the shading. The JavaScript wrapper
// registers it for finalization even though it does not own a reference.
export function unregisterBorrowedShade(shade: Shade) {
  (Shade as unknown as { _finalizer: FinalizationRegistry<number> })
    ._finalizer.unregister(shade);
}
