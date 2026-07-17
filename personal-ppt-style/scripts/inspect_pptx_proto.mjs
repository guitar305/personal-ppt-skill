import { FileBlob, PresentationFile } from "@oai/artifact-tool";

const input = process.argv[2];
if (!input) throw new Error("Pass a PPTX path.");

const deck = await PresentationFile.importPptx(await FileBlob.load(input));
const proto = deck.toProto();
console.log(JSON.stringify({
  protoKeys: Object.keys(proto),
  slideCount: deck.slides.items.length,
  firstSlideKeys: Object.keys(proto.slides?.[0] ?? {}),
  collectionTypes: Object.fromEntries(Object.entries(proto).map(([key, value]) => [key, Array.isArray(value) ? `array:${value.length}` : typeof value])),
}, null, 2));
