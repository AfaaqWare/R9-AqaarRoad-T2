// Import and export shared icon components from this module.

import {
  BadgeCheck,
  Bell,
  Dot,
  Eye,
  EyeOff,
  Heart,
  LogOut,
  Pentagon,
  Plus,
  UserRound,
  ArrowRight,
  ArrowLeft
} from "lucide-react";
export {
  BadgeCheck,
  Bell,
  Dot,
  Eye,
  EyeOff,
  Heart,
  LogOut,
  Pentagon,
  Plus,
  UserRound,
  ArrowRight,
  ArrowLeft
};

const iconClass = "size-10 shrink-0 self-center text-gold-dark";
export function PhoneIcon() {
  return (
    <svg viewBox="100 65 662 670" className={iconClass} aria-hidden="true">
      <path
        fill="currentColor"
        d="M232 108Q210 102 192 116L112 184Q100 195 101 214C120 470 290 640 610 725Q630 730 645 712L712 638Q725 620 708 604L565 468Q546 452 531 462L436 550C360 540 300 490 277 392L363 300Q378 282 366 268L232 108Z"
      />
      <path
        fill="currentColor"
        d="M449 65A313 313 0 0 1 762 378L693 378A244 244 0 0 0 449 134Z"
      />
      <path
        fill="currentColor"
        d="M449 205A173 173 0 0 1 623 378L554 378A105 105 0 0 0 449 273Z"
      />
    </svg>
  );
}

export function PinIcon() {
  return (
    <svg viewBox="105 100 1030 1030" className={iconClass} aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M620 100C800 100 928 245 928 435C928 600 800 760 652 912Q620 940 588 912C440 760 311 600 311 435C311 245 440 100 620 100Z M620 306a103 103 0 1 0 0 206a103 103 0 1 0 0-206Z"
      />
      <path
        fill="currentColor"
        d="M310 755A515 208 0 1 0 929 755L865 838A412 104 0 1 1 373 838Z"
      />
    </svg>
  );
}

export function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 840 842" className={iconClass} aria-hidden="true">
      <path
        d="M357 802A386 386 0 1 0 80 602"
        fill="none"
        stroke="currentColor"
        strokeWidth={66}
        strokeLinecap="round"
      />
      <path
        fill="currentColor"
        d="M52 617L3 800Q0 838 36 838L238 786Q258 779 258 752Q256 722 226 720L84 758L118 612Z"
      />
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M302 188Q330 188 350 210L400 268Q408 282 402 300L386 360Q383 372 390 382Q420 425 462 457Q470 460 480 456L527 441Q538 440 548 446L598 482Q658 528 650 556Q648 580 630 592L580 638Q555 660 530 655Q480 612 430 580Q300 490 230 390Q196 340 190 300Q188 270 205 255L250 210Q270 188 302 188Z M302 255L258 297Q262 330 300 384Q350 455 440 515Q500 558 532 585Q545 588 552 580L590 545L537 505L490 518Q460 520 436 500Q360 430 325 370Q318 350 340 305Z"
      />
    </svg>
  );
}

export function MailIcon() {
  return (
    <svg viewBox="36 88 503 396" className={iconClass} aria-hidden="true">
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M52 88H523Q539 88 539 104V468Q539 484 523 484H52Q36 484 36 468V104Q36 88 52 88Z M76 128H499V444H76Z"
      />
      <path
        fill="currentColor"
        d="M76 128H106L288 268L470 128H499V152L306 296Q288 309 270 296L76 152Z"
      />
    </svg>
  );
}
