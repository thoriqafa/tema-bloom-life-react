/** Bloom Nocturne v3 — Tailwind CSS preset.
 *  Usage (tailwind.config.js):
 *    import bloomPreset from './tokens/tailwind.preset.js'
 *    export default { presets: [bloomPreset], content: [...] }
 *  Dark mode "Nocturne" uses data-theme="dark" via CSS variables in tokens.css;
 *  light mode is "Bone". Radius values are the asymmetric petal geometry.
 */
export default {
  theme: {
    extend: {
      colors: {
        nocturne: { ink:'#070b0a', bone:'#eef2ea', chlorophyll:'#b8e62e', aurora:'#2ee6a8', ultraviolet:'#8b7bff', amber:'#ffb224' },
        brand: {50:'#e9fdf4',100:'#d2fae8',200:'#a7f3d5',300:'#6ee9bc',400:'#2ee6a8',500:'#14c98d',600:'#0c9a6c',700:'#0a7a56',800:'#0a5c42',900:'#083d2d',950:'#052219'},
        neutral: {50:'#f1f0e8',100:'#e9e7db',200:'#d8dcd0',300:'#b9c4b6',400:'#84968b',500:'#5f7268',600:'#4c5f55',700:'#33453b',800:'#1c2a23',900:'#101814',950:'#070b0a'},
        success: {50:'#e9fdf4',500:'#14c98d',600:'#0c9a6c',700:'#0a7a56'},
        warning: {50:'#fff6e0',500:'#ffb224',600:'#c77f02',700:'#945f02'},
        danger: {50:'#fef3f2',500:'#e5484d',600:'#c62f35',700:'#9c2329'},
        info: {50:'#efedff',500:'#8b7bff',600:'#6f5df0',700:'#5443c4'},
        surface: 'var(--bloom-surface)', background: 'var(--bloom-bg)',
        primary: 'var(--bloom-primary)',
      },
      fontFamily: {
        serif: ['Georgia','Times New Roman','serif'],
        sans: ['Inter','system-ui','-apple-system','Segoe UI','Roboto','sans-serif'],
        mono: ['JetBrains Mono','ui-monospace','SFMono-Regular','Menlo','monospace'],
      },
      fontSize: { xs:'12px', sm:'13px', base:'14px', md:'16px', lg:'18px', xl:'20px', '2xl':'24px', '3xl':'30px', '4xl':'36px' },
      borderRadius: { petal:'30px 6px 30px 6px', 'petal-sm':'18px 5px 18px 5px', sm:'12px 4px 12px 4px', md:'18px 5px 18px 5px', lg:'26px 6px 26px 6px', xl:'34px 8px 34px 8px' },
      boxShadow: {
        sm:'0 6px 18px -10px rgb(20 40 30 / .28)',
        md:'0 18px 38px -20px rgb(20 40 30 / .38)',
        lg:'0 28px 60px -28px rgb(20 40 30 / .45)',
      },
      transitionDuration: { fast:'160ms', base:'280ms', slow:'480ms' },
      transitionTimingFunction: { bloom:'cubic-bezier(.22,1,.36,1)' },
    },
  },
}
