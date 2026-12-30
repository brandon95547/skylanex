// shotmatrix-previews.js — the small previews under each result, read out of the zip the
// visitor already has in their browser.
//
// The service deletes a run the moment its zip has been sent, and it keeps nothing for a
// preview to point at, so the previews are made on this side: the above-the-fold JPEGs
// are already in the zip (the service writes one per captured cell), and this finds them
// by their entry names and hands back a Blob.slice of each. The image bytes are never
// copied, decoded or sent anywhere — a slice is a window onto the zip already in memory.
// Nothing new is stored on the server, and nothing about a run is shown before its zip
// arrives.
//
// The service's zips (lib/zip.mjs in the shotmatrix repo) are STORED, never deflated, so
// reaching an entry is reading its two headers and slicing. A compressed entry is skipped
// rather than guessed at.
(function (root) {
  "use strict";

  var EOCD = 0x06054b50;
  var CENTRAL = 0x02014b50;
  var LOCAL = 0x04034b50;
  var MAX_COMMENT = 65535;

  function u16(view, at) { return view.getUint16(at, true); }
  function u32(view, at) { return view.getUint32(at, true); }

  // Every entry's name, compression method, size and where its local header starts, from
  // the archive's central directory at the end.
  async function directory(blob) {
    var tailLen = Math.min(blob.size, 22 + MAX_COMMENT);
    if (tailLen < 22) throw new Error("Too short to be a zip.");
    var tail = new DataView(await blob.slice(blob.size - tailLen).arrayBuffer());
    var eocd = -1;
    // The record of the end of the directory, whose trailing comment is usually empty;
    // walking back from the end finds it even when one is not.
    for (var i = tail.byteLength - 22; i >= 0; i -= 1) {
      if (u32(tail, i) === EOCD && i + 22 + u16(tail, i + 20) === tail.byteLength) { eocd = i; break; }
    }
    if (eocd < 0) throw new Error("Not a zip.");
    var count = u16(tail, eocd + 10);
    var cdSize = u32(tail, eocd + 12);
    var cdOffset = u32(tail, eocd + 16);
    if (cdOffset === 0xffffffff || cdSize === 0xffffffff) throw new Error("Zip64 is not supported.");
    var cd = new DataView(await blob.slice(cdOffset, cdOffset + cdSize).arrayBuffer());
    var entries = [];
    var at = 0;
    for (var n = 0; n < count; n += 1) {
      if (at + 46 > cd.byteLength || u32(cd, at) !== CENTRAL) throw new Error("Bad zip directory.");
      var nameLen = u16(cd, at + 28);
      var extraLen = u16(cd, at + 30);
      var commentLen = u16(cd, at + 32);
      var name = "";
      for (var k = 0; k < nameLen; k += 1) name += String.fromCharCode(cd.getUint8(at + 46 + k));
      entries.push({ name: name, method: u16(cd, at + 10), size: u32(cd, at + 20), local: u32(cd, at + 42) });
      at += 46 + nameLen + extraLen + commentLen;
    }
    return entries;
  }

  // The fold shots in a zip, keyed "viewport|engine" as the results page names its cells.
  // Each value is a JPEG Blob that is a view of `blob` itself, ready for an <img>.
  async function foldShots(blob) {
    var entries = await directory(blob);
    var shots = {};
    for (var i = 0; i < entries.length; i += 1) {
      var e = entries[i];
      var slash = e.name.lastIndexOf("/");
      var file = slash >= 0 ? e.name.slice(slash + 1) : e.name;
      // The service names them <viewport>__<engine>__fold.jpg.
      var match = /^(.+)__fold\.jpg$/.exec(file);
      if (!match || e.method !== 0) continue;
      var cut = match[1].lastIndexOf("__");
      if (cut <= 0) continue;
      var viewport = match[1].slice(0, cut);
      var engine = match[1].slice(cut + 2);
      var head = new DataView(await blob.slice(e.local, e.local + 30).arrayBuffer());
      if (head.byteLength < 30 || u32(head, 0) !== LOCAL) continue;
      var start = e.local + 30 + u16(head, 26) + u16(head, 28);
      if (start + e.size > blob.size) continue;
      shots[viewport + "|" + engine] = blob.slice(start, start + e.size, { type: "image/jpeg" });
    }
    return shots;
  }

  root.ShotMatrixPreviews = { foldShots: foldShots };
})(typeof window !== "undefined" ? window : globalThis);
