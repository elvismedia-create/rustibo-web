const flakes = [
  ["8%", "-8%", "0s", "13s", "12px", "18px"],
  ["18%", "-12%", "2.5s", "16s", "10px", "24px"],
  ["29%", "-10%", "5s", "14s", "14px", "20px"],
  ["41%", "-9%", "1s", "18s", "9px", "26px"],
  ["53%", "-11%", "7s", "15s", "13px", "22px"],
  ["65%", "-8%", "3.5s", "17s", "11px", "28px"],
  ["77%", "-12%", "9s", "14s", "15px", "19px"],
  ["89%", "-10%", "6s", "19s", "10px", "25px"],
  ["13%", "-7%", "11s", "20s", "8px", "30px"],
  ["35%", "-9%", "13s", "16s", "12px", "23px"],
  ["60%", "-8%", "15s", "18s", "9px", "21px"],
  ["84%", "-11%", "10s", "15s", "13px", "27px"],
];

export default function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map(([left, top, delay, duration, size, drift], index) => (
        <span
          className="snowfall-flake"
          key={`${left}-${index}`}
          style={{
            "--snow-left": left,
            "--snow-top": top,
            "--snow-delay": delay,
            "--snow-duration": duration,
            "--snow-size": size,
            "--snow-drift": drift,
          }}
        >
          ❄
        </span>
      ))}
    </div>
  );
}
