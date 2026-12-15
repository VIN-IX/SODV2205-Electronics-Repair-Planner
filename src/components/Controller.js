import Svg, { G, Path, Circle, Rect } from 'react-native-svg';

// Decorative line drawing that scales with the search panel.
export default function Controller() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 190 161">
      <G fill="none" stroke="#549178" strokeWidth={1.4} strokeDasharray="3 5">
        <Circle cx="97" cy="83" r="70" />
        <Path d="M3 80H187M96 0V157" />
      </G>
      <G transform="rotate(-18 96 85)" stroke="#102F29" strokeWidth={3} strokeLinejoin="round">
        <Path d="M42 52V38Q42 30 50 30H68Q78 30 78 41V48M116 48V40Q116 30 125 30H143Q152 30 152 39V54" fill="#99BA9D"/>
        <Path d="M32 70Q36 49 56 49H139Q158 49 162 70L176 122C183 149 159 158 144 140L122 116H71L50 140C34 158 10 151 17 124Z" fill="#7CA38C"/>
        <Path d="M32 61Q36 40 56 40H139Q158 40 162 61L176 113C183 140 159 149 144 131L122 107H71L50 131C34 149 10 142 17 115Z" fill="#EAF6D9"/>
        <Path d="M49 56H60V66H70V77H60V87H49V77H39V66H49Z" fill="#234C40"/>
        <G fill="#235746">
          <Circle cx="80" cy="91" r="13"/><Circle cx="113" cy="91" r="13"/>
        </G>
        <G fill="#A9D698">
          <Circle cx="80" cy="88" r="9"/><Circle cx="113" cy="88" r="9"/>
          <Circle cx="139" cy="56" r="6"/><Circle cx="126" cy="69" r="6"/>
        </G>
        <Circle cx="139" cy="82" r="6" fill="#F5AE58"/>
        <Circle cx="152" cy="69" r="6" fill="#CBF86C"/>
        <Rect x="85" y="52" width="24" height="8" rx="4" fill="#CDFA74" />
      </G>
      <Path fill="#D2F785" d="M32 10L35 22L47 25L35 28L32 40L29 28L17 25L29 22ZM150 124L152 132L160 134L152 136L150 144L148 136L140 134L148 132Z"/>
      <Path d="M168 9V23M161 16H175" stroke="#FFBD76" strokeWidth={3} strokeLinecap="round" />
    </Svg>
  );
}
