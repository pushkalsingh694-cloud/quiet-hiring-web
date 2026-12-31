declare module "canvas-confetti";

declare namespace React {
  namespace JSX {
    interface IntrinsicElements {
      marquee: React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        scrollamount?: string | number;
      };
    }
  }
}
