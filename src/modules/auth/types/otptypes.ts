// otpverify
export interface OtpFormValues {
  token: string;
}

// otpinfo
export interface OtpinfoProps {
  token: string;
  onTokenChange: (value: string) => void;

  onKeyDown: (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => void;

  onPaste: (
    e: React.ClipboardEvent<HTMLInputElement>
  ) => void;

  inputRefs: React.MutableRefObject<
    (HTMLInputElement | null)[]
  >;
}

// otpfooter
export interface OtpfooterProps {
  email: string;
}