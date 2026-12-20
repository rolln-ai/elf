// Anton's advance widths in ems, set in capitals (measured in Chrome from
// public/fonts/anton.woff2; Anton has no kerning pairs among these). A split
// headline's two lines are each sized to fill the measure, so an edited
// headline still fits: the size is set from its own letters.
const W: Record<string, number> = {"0":0.4941,"1":0.3306,"2":0.4941,"3":0.4941,"4":0.4941,"5":0.4941,"6":0.4941,"7":0.4941,"8":0.4941,"9":0.4941," ":0.2344,"!":0.229,"\"":0.4287,"$":0.4619,"&":0.52,"'":0.2139,"(":0.291,")":0.291,",":0.2363,"-":0.311,".":0.2285,"/":0.4053,":":0.2417,";":0.2451,"?":0.4922,"A":0.4854,"B":0.4785,"C":0.4741,"D":0.4932,"E":0.4116,"F":0.3989,"G":0.4849,"H":0.499,"I":0.2266,"J":0.4663,"K":0.4722,"L":0.3975,"M":0.7461,"N":0.498,"O":0.4863,"P":0.4722,"Q":0.4937,"R":0.4766,"S":0.4614,"T":0.3955,"U":0.4736,"V":0.4692,"W":0.7119,"X":0.4839,"Y":0.4463,"Z":0.4102,"’":0.2319,"“":0.4639,"”":0.4629};
/** The font size, in cqw of the 12-column measure, at which a line of Anton capitals fills it (a hair under, never over; at most 30cqw). */
export const fill = (text: string) => {
  const ems = [...text.toUpperCase()].reduce((a, c) => a + (W[c] ?? 0.75), 0);
  return `${Math.min(30, (98.5 / ems)).toFixed(2)}cqw`;
};
