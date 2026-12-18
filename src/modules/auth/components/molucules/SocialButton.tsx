import { ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "../atoms/Button";

type Props = {
  label: string;
  icon: ReactNode;
  loading?: boolean;
  disabled?: boolean;
  onClick: () => void;
};

export const SocialButton = ({ label, icon, loading, disabled, onClick }: Props) => (
  <Button
    type="button"
    variant="outline"
    onClick={onClick}
    disabled={disabled || loading}
    aria-busy={loading}
  >
    <span className="absolute start-5 flex h-6 w-6 items-center justify-center">
      {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : icon}
    </span>
    <span>{label}</span>
  </Button>
);