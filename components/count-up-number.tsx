type CountUpNumberProps = {
  end: number;
  suffix?: string;
};

export function CountUpNumber({ end, suffix = "" }: CountUpNumberProps) {
  return (
    <>
      {end}
      {suffix ? (
        <span className="ml-1 text-2xl font-semibold text-[#6B6862]">
          {suffix}
        </span>
      ) : null}
    </>
  );
}
