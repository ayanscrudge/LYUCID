import { Suspense } from "react";
import { ErrorBoundary } from "./ErrorBoundary";
import { RealLaptop } from "./RealLaptop";
import { PlaceholderLaptop } from "./PlaceholderLaptop";

export function Laptop({ lidOpenRadRef, screenTexture }) {
  return (
    <ErrorBoundary
      fallback={<PlaceholderLaptop lidOpenRadRef={lidOpenRadRef} screenTexture={screenTexture} />}
    >
      <Suspense
        fallback={<PlaceholderLaptop lidOpenRadRef={lidOpenRadRef} screenTexture={screenTexture} />}
      >
        <RealLaptop lidOpenRadRef={lidOpenRadRef} screenTexture={screenTexture} />
      </Suspense>
    </ErrorBoundary>
  );
}
