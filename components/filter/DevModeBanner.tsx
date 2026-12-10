import { Alert02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { isDevelopmentMode } from "@/lib/dev-utils";

export function DevModeBanner() {
  if (!isDevelopmentMode()) return null;

  return (
    <Alert>
      <HugeiconsIcon icon={Alert02Icon} strokeWidth={2} />
      <AlertDescription>Development mode: showing 10 icons per category.</AlertDescription>
    </Alert>
  );
}
