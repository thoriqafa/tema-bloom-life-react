/** Bloom Enterprise Design Assets — Tailwind CSS preset.
 *  Usage (tailwind.config.js):
 *    import bloomPreset from './tokens/tailwind.preset.js'
 *    export default { presets: [bloomPreset], content: [...] }
 *  Dark mode uses the `data-theme="dark"` attribute via CSS variables in tokens.css.
 */
export default {
  theme: {
    extend: {
      colors: {
        brand: {50:'#faf5fb',100:'#f3e8f5',200:'#e5cdea',300:'#d0a3d9',400:'#b471c2',500:'#9649a6',600:'#7c3489',700:'#652a6f',800:'#54245c',900:'#471f4e',950:'#2c0f33'},
        neutral: {50:'#f8f9fb',100:'#eef0f4',200:'#dde1e9',300:'#c3cad6',400:'#98a2b5',500:'#6f7a8f',600:'#556075',700:'#434c5e',800:'#2c3342',900:'#1b202c',950:'#11151f'},
        success: {50:'#ecfdf3',500:'#12a150',600:'#0c7f3f',700:'#0a6533'},
        warning: {50:'#fffaeb',500:'#dc8a03',600:'#b96e02',700:'#945702'},
        danger: {50:'#fef3f2',500:'#d92d20',600:'#b42318',700:'#912018'},
        info: {50:'#eff6ff',500:'#2470d8',600:'#175cb3',700:'#144a8f'},
        surface: 'var(--bloom-surface)', background: 'var(--bloom-bg)',
        primary: 'var(--bloom-primary)',
      },
      fontFamily: {
        sans: ['Inter','system-ui','-apple-system','Segoe UI','Roboto','sans-serif'],
        mono: ['JetBrains Mono','ui-monospace','SFMono-Regular','Menlo','monospace'],
      },
      fontSize: { xs:'12px', sm:'13px', base:'14px', md:'16px', lg:'18px', xl:'20px', '2xl':'24px', '3xl':'30px', '4xl':'36px' },
      borderRadius: { sm:'6px', md:'8px', lg:'12px', xl:'16px' },
      boxShadow: {
        sm:'0 1px 2px rgb(17 21 31 / .06)',
        md:'0 4px 12px rgb(17 21 31 / .08), 0 1px 3px rgb(17 21 31 / .06)',
        lg:'0 16px 40px rgb(17 21 31 / .14), 0 4px 12px rgb(17 21 31 / .08)',
      },
      transitionDuration: { fast:'120ms', base:'200ms', slow:'320ms' },
      transitionTimingFunction: { bloom:'cubic-bezier(.2,0,0,1)' },
    },
  },
}
