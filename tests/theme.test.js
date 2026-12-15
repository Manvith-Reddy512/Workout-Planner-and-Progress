import test from 'node:test';import assert from 'node:assert/strict';
import {normalizeTheme,rankPalettes} from '../src/theme.js';import {profileError} from '../src/validation.js';
const luminance=hex=>hex.match(/[a-f\d]{2}/gi).map(v=>parseInt(v,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((n,v,i)=>n+v*[.2126,.7152,.0722][i],0);
const contrast=(a,b)=>{const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
test('theme defaults to light and validates through backup settings',()=>{assert.equal(normalizeTheme(), 'light');assert.equal(normalizeTheme('dark'),'dark');assert.equal(normalizeTheme('bogus'),'light');assert.equal(profileError({days:['Mon'],theme:'dark'}),null);assert.match(profileError({days:['Mon'],theme:'bogus'}),/theme/)});
test('dark theme text, action and all rank colours have readable contrast',()=>{assert.ok(contrast('#EDF2E8','#243129')>=4.5);assert.ok(contrast('#ADBCAA','#243129')>=4.5);assert.ok(contrast('#18231D','#D5EF86')>=4.5);assert.equal(rankPalettes.dark.length,20);for(const colour of rankPalettes.dark)assert.ok(contrast(colour,'#243129')>=4.5,colour)});
