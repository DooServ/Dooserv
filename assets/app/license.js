'use strict';
/* DooServ — teste grátis de 14 dias + ativação mensal por código assinado.
 *
 * Desenho (sem servidor):
 * - O código de ativação carrega: versão, data de validade e o código do
 *   aparelho, assinados com ECDSA P-256. A chave PRIVADA fica só na
 *   ferramenta geradora do Thiago; o app distribuído tem só a chave PÚBLICA
 *   e verifica a assinatura. Sem a chave privada não dá para forjar código.
 * - Verificação em JS puro (SHA-256 + curva P-256 com BigInt), sem depender
 *   de WebCrypto, para funcionar no WebView (file://), Electron e PWA.
 * - Proteção honesta: é uma trava LOCAL e dissuasiva, não inquebrável.
 *   Quem limpar os dados do app/aparelho reinicia o teste; quem modificar o
 *   app pode remover a trava. Contra o cliente comum (e contra compartilhar
 *   um código com outras pessoas, pois ele é vinculado ao aparelho), funciona.
 */
(function (global) {

// ---------- utilidades de bytes / base32 (Crockford) ----------
var B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
function bytesToB32(bytes) {
  var bits = 0, val = 0, out = '';
  for (var i = 0; i < bytes.length; i++) {
    val = (val << 8) | bytes[i]; bits += 8;
    while (bits >= 5) { out += B32[(val >>> (bits - 5)) & 31]; bits -= 5; }
  }
  if (bits > 0) out += B32[(val << (5 - bits)) & 31];
  return out;
}
function b32ToBytes(str) {
  var s = String(str || '').toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1')
    .replace(/[^0-9A-HJKMNP-TV-Z]/g, '');
  var bits = 0, val = 0, out = [];
  for (var i = 0; i < s.length; i++) {
    var idx = B32.indexOf(s[i]); if (idx < 0) return null;
    val = (val << 5) | idx; bits += 5;
    if (bits >= 8) { out.push((val >>> (bits - 8)) & 255); bits -= 8; }
  }
  return out;
}
function groupCode(s) { return s.replace(/(.{4})/g, '$1-').replace(/-$/, ''); }
function hexToBytes(hex) {
  var out = [];
  for (var i = 0; i < hex.length; i += 2) out.push(parseInt(hex.substr(i, 2), 16));
  return out;
}
function bytesToBigInt(bytes) {
  var n = 0n;
  for (var i = 0; i < bytes.length; i++) n = (n << 8n) | BigInt(bytes[i]);
  return n;
}
function bigIntToBytes(n, len) {
  var out = new Array(len).fill(0);
  for (var i = len - 1; i >= 0 && n > 0n; i--) { out[i] = Number(n & 255n); n >>= 8n; }
  return out;
}
function strBytes(s) { var o = []; for (var i = 0; i < s.length; i++) o.push(s.charCodeAt(i) & 255); return o; }

// ---------- SHA-256 (JS puro) ----------
var K256 = [
  0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
  0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
  0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
  0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
  0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
  0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
  0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
  0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
function sha256(bytes) {
  var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  var msg = bytes.slice();
  var bitLen = bytes.length * 8;
  msg.push(0x80);
  while (msg.length % 64 !== 56) msg.push(0);
  for (var i = 7; i >= 0; i--) msg.push(Math.floor(bitLen / Math.pow(2, i * 8)) & 255);
  function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
  var w = new Array(64);
  for (var off = 0; off < msg.length; off += 64) {
    for (var t = 0; t < 16; t++)
      w[t] = (msg[off + t * 4] << 24) | (msg[off + t * 4 + 1] << 16) | (msg[off + t * 4 + 2] << 8) | msg[off + t * 4 + 3];
    for (t = 16; t < 64; t++) {
      var s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
      var s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) | 0;
    }
    var a=H[0],b=H[1],c=H[2],d=H[3],e=H[4],f=H[5],g=H[6],h=H[7];
    for (t = 0; t < 64; t++) {
      var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      var ch = (e & f) ^ (~e & g);
      var t1 = (h + S1 + ch + K256[t] + w[t]) | 0;
      var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      var maj = (a & b) ^ (a & c) ^ (b & c);
      var t2 = (S0 + maj) | 0;
      h=g; g=f; f=e; e=(d+t1)|0; d=c; c=b; b=a; a=(t1+t2)|0;
    }
    H[0]=(H[0]+a)|0; H[1]=(H[1]+b)|0; H[2]=(H[2]+c)|0; H[3]=(H[3]+d)|0;
    H[4]=(H[4]+e)|0; H[5]=(H[5]+f)|0; H[6]=(H[6]+g)|0; H[7]=(H[7]+h)|0;
  }
  var out = [];
  H.forEach(function (x) { out.push((x >>> 24) & 255, (x >>> 16) & 255, (x >>> 8) & 255, x & 255); });
  return out;
}

// ---------- curva P-256 (coordenadas jacobianas, BigInt) ----------
var P  = BigInt('0xFFFFFFFF00000001000000000000000000000000FFFFFFFFFFFFFFFFFFFFFFFF');
var B  = BigInt('0x5AC635D8AA3A93E7B3EBBD55769886BC651D06B0CC53B0F63BCE3C3E27D2604B');
var GX = BigInt('0x6B17D1F2E12C4247F8BCE6E563A440F277037D812DEB33A0F4A13945D898C296');
var GY = BigInt('0x4FE342E2FE1A7F9B8EE7EB4A7C0F9E162BCE33576B315ECECBB6406837BF51F5');
var N  = BigInt('0xFFFFFFFF00000000FFFFFFFFFFFFFFFFBCE6FAADA7179E84F3B9CAC2FC632551');
function mod(a, m) { var r = a % m; return r < 0n ? r + m : r; }
function modInv(a, m) {
  var lm = 1n, hm = 0n, low = mod(a, m), high = m;
  while (low > 1n) {
    var r = high / low;
    var nm = hm - lm * r, nw = high - low * r;
    hm = lm; high = low; lm = nm; low = nw;
  }
  return mod(lm, m);
}
var INF = { x: 0n, y: 1n, z: 0n };
function pDouble(pt) {
  if (pt.z === 0n || pt.y === 0n) return INF;
  var y2 = mod(pt.y * pt.y, P);
  var S = mod(4n * pt.x * y2, P);
  var z2 = mod(pt.z * pt.z, P);
  var M = mod(3n * (pt.x - z2) * (pt.x + z2), P); // a = -3
  var x = mod(M * M - 2n * S, P);
  var y = mod(M * (S - x) - 8n * y2 * y2, P);
  var z = mod(2n * pt.y * pt.z, P);
  return { x: x, y: y, z: z };
}
function pAdd(p1, p2) {
  if (p1.z === 0n) return p2;
  if (p2.z === 0n) return p1;
  var z1z1 = mod(p1.z * p1.z, P), z2z2 = mod(p2.z * p2.z, P);
  var u1 = mod(p1.x * z2z2, P), u2 = mod(p2.x * z1z1, P);
  var s1 = mod(p1.y * p2.z * z2z2, P), s2 = mod(p2.y * p1.z * z1z1, P);
  if (u1 === u2) return s1 === s2 ? pDouble(p1) : INF;
  var h = mod(u2 - u1, P), r = mod(s2 - s1, P);
  var h2 = mod(h * h, P), h3 = mod(h * h2, P);
  var x = mod(r * r - h3 - 2n * u1 * h2, P);
  var y = mod(r * (u1 * h2 - x) - s1 * h3, P);
  var z = mod(h * p1.z * p2.z, P);
  return { x: x, y: y, z: z };
}
function pMul(k, affine) {
  var result = INF, addend = { x: affine.x, y: affine.y, z: 1n };
  k = mod(k, N);
  while (k > 0n) {
    if (k & 1n) result = pAdd(result, addend);
    addend = pDouble(addend);
    k >>= 1n;
  }
  return result;
}
function toAffine(pt) {
  if (pt.z === 0n) return null;
  var zi = modInv(pt.z, P), zi2 = mod(zi * zi, P);
  return { x: mod(pt.x * zi2, P), y: mod(pt.y * zi2 * zi, P) };
}
function onCurve(x, y) {
  return mod(y * y, P) === mod(x * x * x - 3n * x + B, P);
}
function ecdsaVerify(pubX, pubY, msgBytes, r, s) {
  if (r <= 0n || r >= N || s <= 0n || s >= N) return false;
  if (!onCurve(pubX, pubY)) return false;
  var e = bytesToBigInt(sha256(msgBytes));
  var w = modInv(s, N);
  var u1 = mod(e * w, N), u2 = mod(r * w, N);
  var pt = pAdd(pMul(u1, { x: GX, y: GY }), pMul(u2, { x: pubX, y: pubY }));
  var aff = toAffine(pt);
  return !!aff && mod(aff.x, N) === r;
}

// ---------- datas civis (sem fuso) ----------
function daysFromCivil(y, m, d) {
  y -= m <= 2 ? 1 : 0;
  var era = Math.floor((y >= 0 ? y : y - 399) / 400);
  var yoe = y - era * 400;
  var mp = (m + 9) % 12;
  var doy = Math.floor((153 * mp + 2) / 5) + d - 1;
  var doe = yoe * 365 + Math.floor(yoe / 4) - Math.floor(yoe / 100) + doy;
  return era * 146097 + doe - 719468; // dias desde 1970-01-01
}
function civilFromDays(z) {
  z += 719468;
  var era = Math.floor((z >= 0 ? z : z - 146096) / 146097);
  var doe = z - era * 146097;
  var yoe = Math.floor((doe - Math.floor(doe / 1460) + Math.floor(doe / 36524) - Math.floor(doe / 146096)) / 365);
  var y = yoe + era * 400;
  var doy = doe - (365 * yoe + Math.floor(yoe / 4) - Math.floor(yoe / 100));
  var mp = Math.floor((5 * doy + 2) / 153);
  var d = doy - Math.floor((153 * mp + 2) / 5) + 1;
  var m = mp + (mp < 10 ? 3 : -9);
  return { y: y + (m <= 2 ? 1 : 0), m: m, d: d };
}
function parseDate(s) {
  var p = String(s || '').split('-');
  if (p.length !== 3) return null;
  return daysFromCivil(+p[0], +p[1], +p[2]);
}
function fmtDateStr(days) {
  var c = civilFromDays(days);
  return c.y + '-' + String(c.m).padStart(2, '0') + '-' + String(c.d).padStart(2, '0');
}
function addDaysStr(dateStr, n) { return fmtDateStr(parseDate(dateStr) + n); }
function diffDays(aStr, bStr) { return parseDate(aStr) - parseDate(bStr); } // a - b

// ---------- código de ativação ----------
// Payload (8 bytes): [versão=1][validade: dias desde 2020-01-01, uint16 BE]
//                    [código do aparelho: 5 bytes]
// Assinatura ECDSA P-256 (64 bytes) sobre "DooServ-ativacao-v1" + payload.
// Total 72 bytes -> 116 caracteres base32, agrupados de 4 em 4.
var EPOCH2020 = daysFromCivil(2020, 1, 1);
var PUB_X = BigInt('0x59F07356084B11C2D170B4840C501C825FA2BBC0723C0BEA5C06E42A1268BE87');
var PUB_Y = BigInt('0xF004CB34E7806B4FA7190E4BD772B3F921AAB4EFD5721BC1B3E73CBE64A82629');
var TRIAL_DAYS = 14;

function normalizeDeviceCode(s) {
  return String(s || '').toUpperCase().replace(/O/g, '0').replace(/[IL]/g, '1')
    .replace(/[^0-9A-HJKMNP-TV-Z]/g, '');
}
function deviceCodeFromBytes(bytes) { return bytesToB32(bytes.slice(0, 5)); } // 8 chars
function parseCode(codeStr) {
  var bytes = b32ToBytes(codeStr);
  if (!bytes || bytes.length !== 72) return null;
  var payload = bytes.slice(0, 8);
  if (payload[0] !== 1) return null;
  var expiryDays = EPOCH2020 + ((payload[1] << 8) | payload[2]);
  return {
    payload: payload,
    expiry: fmtDateStr(expiryDays),
    deviceCode: deviceCodeFromBytes(payload.slice(3, 8)),
    r: bytesToBigInt(bytes.slice(8, 40)),
    s: bytesToBigInt(bytes.slice(40, 72))
  };
}
function verifyCodeSignature(parsed) {
  var msg = strBytes('DooServ-ativacao-v1').concat(parsed.payload);
  return ecdsaVerify(PUB_X, PUB_Y, msg, parsed.r, parsed.s);
}

// ---------- estado da licença ----------
function randomBytes(n) {
  var out = new Array(n);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    var buf = new Uint8Array(n); crypto.getRandomValues(buf);
    for (var i = 0; i < n; i++) out[i] = buf[i];
  } else {
    for (var j = 0; j < n; j++) out[j] = Math.floor(Math.random() * 256);
  }
  return out;
}
function createState(todayStr) {
  return {
    v: 1,
    installId: deviceCodeFromBytes(randomBytes(5)),
    firstUse: todayStr,
    lastSeen: todayStr,
    activatedUntil: null,
    lastCodeExpiry: null
  };
}
function trialUntil(state) { return addDaysStr(state.firstUse, TRIAL_DAYS - 1); }
// Atualiza lastSeen (relógio para trás não estende o teste) e devolve o status.
function status(state, todayReal) {
  var eff = todayReal > state.lastSeen ? todayReal : state.lastSeen;
  state.lastSeen = eff;
  var tUntil = trialUntil(state);
  if (state.activatedUntil && state.activatedUntil >= eff)
    return { mode: 'active', effectiveToday: eff, trialUntil: tUntil,
             activatedUntil: state.activatedUntil,
             daysLeft: diffDays(state.activatedUntil, eff) + 1 };
  if (eff <= tUntil)
    return { mode: 'trial', effectiveToday: eff, trialUntil: tUntil,
             activatedUntil: state.activatedUntil,
             daysLeft: diffDays(tUntil, eff) + 1 };
  return { mode: 'blocked', effectiveToday: eff, trialUntil: tUntil,
           activatedUntil: state.activatedUntil, daysLeft: 0 };
}
// Tenta ativar. Devolve {ok, reason, expiry}. Muta o estado só em caso de sucesso.
function applyCode(state, codeStr, todayReal) {
  var parsed = parseCode(codeStr);
  if (!parsed) return { ok: false, reason: 'invalid' };
  if (normalizeDeviceCode(parsed.deviceCode) !== normalizeDeviceCode(state.installId))
    return { ok: false, reason: 'wrongDevice', expiry: parsed.expiry };
  if (!verifyCodeSignature(parsed)) return { ok: false, reason: 'invalid' };
  var st = status(state, todayReal);
  var eff = st.effectiveToday;
  var isFresh = !state.lastCodeExpiry || parsed.expiry > state.lastCodeExpiry;
  if (parsed.expiry < todayReal) return { ok: false, reason: 'expiredCode', expiry: parsed.expiry };
  if (!isFresh && parsed.expiry < eff) return { ok: false, reason: 'expiredCode', expiry: parsed.expiry };
  if (state.activatedUntil && parsed.expiry <= state.activatedUntil && state.activatedUntil >= eff)
    return { ok: false, reason: 'already', expiry: state.activatedUntil };
  // Código novo e válido: aceita. Se o relógio tinha sido adiantado (lastSeen
  // no futuro) e o código é fresco, corrige lastSeen para hoje.
  if (isFresh && state.lastSeen > todayReal && parsed.expiry < state.lastSeen)
    state.lastSeen = todayReal;
  if (!state.activatedUntil || parsed.expiry > state.activatedUntil)
    state.activatedUntil = parsed.expiry;
  if (isFresh) state.lastCodeExpiry = parsed.expiry;
  return { ok: true, reason: 'ok', expiry: state.activatedUntil };
}

var api = {
  TRIAL_DAYS: TRIAL_DAYS,
  createState: createState, status: status, applyCode: applyCode,
  trialUntil: trialUntil, parseCode: parseCode, verifyCodeSignature: verifyCodeSignature,
  normalizeDeviceCode: normalizeDeviceCode, groupCode: groupCode,
  addDaysStr: addDaysStr, diffDays: diffDays, parseDate: parseDate, fmtDateStr: fmtDateStr,
  // expostos para a ferramenta geradora e testes
  _internals: {
    sha256: sha256, ecdsaVerify: ecdsaVerify, pMul: pMul, toAffine: toAffine,
    modInv: modInv, mod: mod, N: N, GX: GX, GY: GY, P: P,
    bytesToB32: bytesToB32, b32ToBytes: b32ToBytes, hexToBytes: hexToBytes,
    bytesToBigInt: bytesToBigInt, bigIntToBytes: bigIntToBytes, strBytes: strBytes,
    daysFromCivil: daysFromCivil, EPOCH2020: EPOCH2020, randomBytes: randomBytes
  }
};
if (typeof module !== 'undefined' && module.exports) module.exports = api;
global.DSLicense = api;
})(typeof window !== 'undefined' ? window : globalThis);
