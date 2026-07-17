import { FileBlob, PresentationFile } from "@oai/artifact-tool";

const [input, slideNumber = "1"] = process.argv.slice(2);
if (!input) throw new Error("Pass a PPTX path.");

const deck = await PresentationFile.importPptx(await FileBlob.load(input));
const slide = deck.toProto().slides[Number(slideNumber) - 1];
if (!slide) throw new Error("Slide is missing.");

console.log(JSON.stringify({
  slide: slide.index + 1,
  elementCount: slide.elements?.length ?? 0,
  firstElement: slide.elements?.[0],
}, null, 2));
