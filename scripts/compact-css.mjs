// Build step, after the hover guard has removed comments.
// 1. Browsers without small-viewport units (Safari below 15.4, Chrome below 108, Firefox below 101) drop any
//    declaration that uses svh. Each one is preceded by the same declaration in vh.
// 2. Insignificant whitespace is removed. Strings are left untouched.
export function viewportFallback(css){
 return css.replace(/([{;]\s*)([a-z-]+)(\s*:\s*)([^;{}]*\dsvh[^;{}]*)/g,(match,lead,property,colon,value)=>
  property.startsWith('--')?match:`${lead}${property}${colon}${value.replace(/(\d)svh/g,'$1vh')};${property}${colon}${value}`);
}
export function compact(css){
 return css.split(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')/).map((part,i)=>i%2?part:
  part.replace(/\s+/g,' ').replace(/ ?([{};,]) ?/g,'$1').replace(/;}/g,'}')).join('').trim();
}
