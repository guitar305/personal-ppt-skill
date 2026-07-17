import { FileBlob, PresentationFile } from "@oai/artifact-tool";

for (const input of process.argv.slice(2)) {
  const deck = await PresentationFile.importPptx(await FileBlob.load(input));
  const proto = deck.toProto();
  const issues = [];

  for (const slide of proto.slides ?? []) {
    const visit = (value, trail) => {
      if (!value || typeof value !== "object") return;
      if (value.bbox && typeof value.bbox === "object") {
        const { xEmu, yEmu, widthEmu, heightEmu } = value.bbox;
        if ([xEmu, yEmu, widthEmu, heightEmu].some((item) => typeof item === "number" && item < 0)) {
          issues.push({ slide: slide.index + 1, trail, bbox: value.bbox, id: value.id, name: value.name, type: value.type });
        }
      }
      for (const [key, child] of Object.entries(value)) {
        if (key !== "bbox") visit(child, `${trail}.${key}`);
      }
    };
    visit(slide.elements, "elements");
  }
  console.log(JSON.stringify({ input, slideCount: proto.slides?.length ?? 0, issues }, null, 2));
}
