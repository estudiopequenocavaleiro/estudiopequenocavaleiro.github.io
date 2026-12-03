// Move the MP4 index before the media so browser previews can start promptly.
import fs from 'node:fs';

const [input, output] = process.argv.slice(2);
if (!input || !output || input === output) throw new Error('Usage: node faststart-mp4.mjs input.mp4 output.mp4');

const source = fs.readFileSync(input);
const containers = new Set(['moov', 'trak', 'mdia', 'minf', 'stbl', 'edts', 'dinf', 'mvex']);

function boxes(buffer, start, end) {
    const found = [];
    for (let offset = start; offset < end;) {
        const size = buffer.readUInt32BE(offset);
        const type = buffer.toString('ascii', offset + 4, offset + 8);
        if (size < 8 || offset + size > end) throw new Error(`Invalid ${type} box at ${offset}`);
        found.push({ offset, size, type });
        offset += size;
    }
    return found;
}

const top = boxes(source, 0, source.length);
const moov = top.find(box => box.type === 'moov');
const mdat = top.find(box => box.type === 'mdat');
if (!moov || !mdat) throw new Error('Expected moov and mdat boxes');
if (moov.offset < mdat.offset) {
    fs.copyFileSync(input, output);
    console.log('Already optimized:', output);
    process.exit(0);
}
if (top.at(-1) !== moov) throw new Error('Expected moov as the final box');

const index = Buffer.from(source.subarray(moov.offset, moov.offset + moov.size));
let offsetsUpdated = 0;
function patchOffsets(start, end) {
    for (const box of boxes(index, start, end)) {
        if (containers.has(box.type)) {
            patchOffsets(box.offset + 8, box.offset + box.size);
        } else if (box.type === 'stco' || box.type === 'co64') {
            const count = index.readUInt32BE(box.offset + 12);
            const width = box.type === 'stco' ? 4 : 8;
            if (box.offset + 16 + count * width > box.offset + box.size) throw new Error('Invalid chunk offsets');
            for (let n = 0; n < count; n++) {
                const position = box.offset + 16 + n * width;
                if (width === 4) {
                    const value = index.readUInt32BE(position) + moov.size;
                    if (value > 0xffffffff) throw new Error('32-bit chunk offset overflow');
                    index.writeUInt32BE(value, position);
                } else {
                    index.writeBigUInt64BE(index.readBigUInt64BE(position) + BigInt(moov.size), position);
                }
                offsetsUpdated++;
            }
        }
    }
}
patchOffsets(8, index.length);
if (!offsetsUpdated) throw new Error('No chunk offsets found');

fs.writeFileSync(output, Buffer.concat([
    source.subarray(0, mdat.offset),
    index,
    source.subarray(mdat.offset, moov.offset)
]));
console.log(`Moved moov to ${mdat.offset}; updated ${offsetsUpdated} offsets: ${output}`);
