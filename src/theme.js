export const rankPalettes={
 light:['#565b60','#858b92','#d58b35','#6babc5','#e6b748','#78d6ce','#59c9f1','#57bf89','#727bf1','#d56372','#9179a5','#b687e7','#dd87d4','#e6bd77','#ab89f6','#bc8eff','#d0aa71','#dce4ee','#9cdde9','#e4c9ff'],
 dark:['#ADBCAA','#C1CFC0','#E8BD70','#B5C8D1','#EAD27A','#87D5A2','#83CDE4','#72CFA2','#A1B4F7','#FFACB4','#C2AED6','#C6A3EF','#EAA8DE','#E8BD70','#C5ACFF','#DAC0FF','#D5C099','#DCE4EE','#9CDDE9','#E4C9FF']
};
export function normalizeTheme(value){return value==='dark'?'dark':'light'}
export function applyTheme(value){const theme=normalizeTheme(value);document.documentElement.dataset.theme=theme;document.documentElement.style.colorScheme=theme;document.dispatchEvent(new CustomEvent('form-theme-changed',{detail:theme}));return theme}
