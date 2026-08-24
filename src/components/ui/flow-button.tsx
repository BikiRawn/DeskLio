import { ArrowRight, type LucideIcon } from 'lucide-react';

type FlowButtonType ={
  text?:string;
  icon?: LucideIcon
}

export function FlowButton({ text = "Modern Button", icon: Icon = ArrowRight }:FlowButtonType) {
  return (
    <button className="group/flow relative flex items-center gap-1 overflow-hidden rounded-[100px] border-[1.5px] border-[#333333]/40 dark:border-white/30 bg-transparent px-8 py-3 text-sm font-semibold text-[#111111] dark:text-white cursor-pointer transition-all duration-[600ms] ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-transparent hover:text-white dark:hover:text-black hover:rounded-[12px] active:scale-[0.95]">
      {/* Left arrow (arr-2) */}
      <Icon
        className="absolute w-4 h-4 left-[-25%] stroke-[#111111] dark:stroke-white fill-none z-[9] group-hover/flow:left-4 group-hover/flow:stroke-white dark:group-hover/flow:stroke-black transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]"
      />

      {/* Text */}
      <span className="relative z-[1] -translate-x-3 group-hover/flow:translate-x-3 transition-all duration-[800ms] ease-out">
        {text}
      </span>

      {/* Circle */}
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-[#111111] dark:bg-white rounded-[50%] opacity-0 group-hover/flow:w-[220px] group-hover/flow:h-[220px] group-hover/flow:opacity-100 transition-all duration-[800ms] ease-[cubic-bezier(0.19,1,0.22,1)]"></span>

      {/* Right arrow (arr-1) */}
      <Icon
        className="absolute w-4 h-4 right-4 stroke-[#111111] dark:stroke-white fill-none z-[9] group-hover/flow:right-[-25%] group-hover/flow:stroke-white dark:group-hover/flow:stroke-black transition-all duration-[800ms] ease-[cubic-bezier(0.34,1.56,0.64,1)]"
      />
    </button>
  );
}
